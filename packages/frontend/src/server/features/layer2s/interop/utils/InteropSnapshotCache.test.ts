import { Logger } from '@l2beat/backend-tools'
import { UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect } from 'earl'
import type { AggregatedInteropTransferWithTokens } from '../types'
import { InteropSnapshotCache } from './InteropSnapshotCache'

const OLD = UnixTime(1_000 * UnixTime.HOUR)
const LATEST = UnixTime(OLD + UnixTime.HOUR)

// How: a fake database holds a version per snapshot. Each read returns new
// records, so getting the same array twice means the second came from memory.
describe(InteropSnapshotCache.name, () => {
  let clock: InstalledClock
  beforeEach(() => {
    clock = install({ now: UnixTime.toDate(LATEST) })
  })
  afterEach(() => {
    clock.uninstall()
  })

  // Why: reading the snapshot for every page is the work this cache removes.
  it('reads an unchanged snapshot once', async () => {
    const { cache, reads } = setup()

    const first = await cache.get(LATEST)
    const second = await cache.get(LATEST)

    expect(first).not.toEqual(undefined)
    expect(second === first).toEqual(true)
    expect(reads).toEqual([LATEST])
  })

  // Why: a re-run replaces the rows under the same timestamp, and the old
  // numbers must not be shown after that.
  it('reads again after the snapshot is written again', async () => {
    const { cache, versions, reads } = setup()

    await cache.get(LATEST)
    versions.set(LATEST, 'rewritten')
    await cache.get(LATEST)

    expect(reads).toEqual([LATEST, LATEST])
  })

  // Why: rows edited by hand don't always change the version.
  it('reads again after 10 minutes', async () => {
    const { cache, reads } = setup()

    await cache.get(LATEST)
    clock.tick(10 * 60 * 1000)
    await cache.get(LATEST)

    expect(reads).toEqual([LATEST, LATEST])
  })

  // Why: many pages ask at once after a restart and at every new snapshot.
  it('shares a load between requests', async () => {
    const { cache, reads } = setup()

    const results = await Promise.all([1, 2, 3].map(() => cache.get(LATEST)))

    expect(results.every((r) => r && r === results[0])).toEqual(true)
    expect(reads).toEqual([LATEST])
  })

  // Why: lanes and tokens are read separately, so a write in between would mix
  // old lanes with new tokens.
  it('drops a load that the snapshot changed under', async () => {
    const { cache, versions, reads } = setup({
      onRead: () => versions.set(LATEST, `write ${reads.length}`),
    })

    expect(await cache.get(LATEST)).toEqual(undefined)
    await cache.get(LATEST)
    expect(reads).toEqual([LATEST, LATEST])
  })

  // Why: browsers keep asking for the snapshot their page shows. Those requests
  // must not push the newest one out, or load many old ones.
  it('leaves older snapshots to the database', async () => {
    const { cache, reads } = setup()

    await cache.get(LATEST)

    expect(await cache.get(OLD)).toEqual(undefined)
    expect(await cache.get(LATEST)).not.toEqual(undefined)
    expect(reads).toEqual([LATEST])
  })

  it('moves on to a newer snapshot', async () => {
    const { cache, reads } = setup()

    await cache.get(OLD)
    await cache.get(LATEST)
    await cache.get(LATEST)

    expect(reads).toEqual([OLD, LATEST])
  })

  it('does not load a snapshot without rows', async () => {
    const { cache, versions, reads } = setup()
    versions.delete(LATEST)

    expect(await cache.get(LATEST)).toEqual(undefined)
    expect(reads).toEqual([])
  })

  // Why: one failed read must not fail every page until the next snapshot.
  it('does not keep a failure', async () => {
    let isDown = true
    const { cache } = setup({
      onRead: () => {
        if (isDown) throw new Error('Database is down')
      },
    })

    expect(await cache.get(LATEST)).toEqual(undefined)
    isDown = false
    expect(await cache.get(LATEST)).not.toEqual(undefined)
  })

  // Why: a read on a dead connection can hang for good, and so would every page
  // that waits for it.
  it('stops waiting for a load that hangs', async () => {
    let isHanging = true
    const { cache, reads } = setup({
      onRead: () => (isHanging ? new Promise<void>(() => {}) : undefined),
    })

    void cache.get(LATEST)
    await clock.tickAsync(30_000)
    isHanging = false

    expect(await cache.get(LATEST)).not.toEqual(undefined)
    expect(reads).toEqual([LATEST, LATEST])
  })

  // Why: otherwise the next request would read the newest snapshot again.
  it('keeps the newest snapshot when an older load ends late', async () => {
    let finishOld = () => {}
    const oldRead = new Promise<void>((resolve) => {
      finishOld = resolve
    })
    const { cache, reads } = setup({
      onRead: () => (reads.length === 1 ? oldRead : undefined),
    })

    const old = cache.get(OLD)
    await clock.tickAsync(30_000)
    await cache.get(LATEST)
    finishOld()
    await old
    await cache.get(LATEST)

    expect(reads).toEqual([OLD, LATEST])
  })
})

function setup({ onRead }: { onRead?: () => unknown } = {}) {
  const versions = new Map([OLD, LATEST].map((t) => [t, 'first write']))
  const reads: UnixTime[] = []
  const cache = new InteropSnapshotCache({
    getVersion: async (timestamp) => versions.get(timestamp),
    read: async (timestamp): Promise<AggregatedInteropTransferWithTokens[]> => {
      reads.push(timestamp)
      await onRead?.()
      return []
    },
    logger: Logger.SILENT,
  })
  return { cache, versions, reads }
}
