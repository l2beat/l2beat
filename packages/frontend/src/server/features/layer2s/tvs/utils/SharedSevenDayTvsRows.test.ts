import type { SummedByProjectRow } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect, mockFn } from 'earl'
import { SharedSevenDayTvsRows } from './SharedSevenDayTvsRows'

// How: the database is replaced by `version`, bumped where the real one would
// change, and `value`, the number every loaded row carries. Loaded rows are
// frozen, so changing shared data by accident throws.
describe(SharedSevenDayTvsRows.name, () => {
  const NOW = UnixTime(1_800_000_000)
  const RANGE: [UnixTime, UnixTime] = [NOW - 3 * UnixTime.DAY, NOW]
  let clock: InstalledClock
  let version: string | undefined
  let value: number

  beforeEach(() => {
    clock = install({ now: NOW * 1000 })
    version = 'v1'
    value = 1
  })

  afterEach(() => clock.uninstall())

  const loadRows = async (ids: string[]) => rowsOf(ids, value)

  function create(load: (ids: string[]) => Promise<readonly Row[]> = loadRows) {
    const loadMock = mockFn(load)
    const shared = new SharedSevenDayTvsRows({
      getVersion: async () => version,
      load: loadMock,
    })
    const loadedIds = () => loadMock.calls.map((call) => call.args[0])
    return { shared, loadedIds }
  }

  // Why: this is the point of sharing, without making the first visitor of
  // one project wait for all of them.
  it('loads only the projects that are missing', async () => {
    const { shared, loadedIds } = create()

    await shared.get(['a'], RANGE)
    const rows = await shared.get(['a', 'b', 'c'], RANGE)
    await shared.get(['b'], RANGE)

    expect(loadedIds()).toEqual([['a'], ['b', 'c']])
    expect(rows).toEqual([...rowsOf(['a', 'b', 'c'], 1)])
  })

  // Why: the total adds projects up in this order.
  it('returns rows sorted by timestamp, like the query', async () => {
    const { shared } = create(async (ids) =>
      [NOW - 7 * UnixTime.DAY, NOW].flatMap((t) => rowsOf(ids, 1, t)),
    )

    const rows = await shared.get(['a', 'b'], RANGE)

    expect(rows.map((r) => [r.project, r.timestamp])).toEqual([
      ['a', NOW - 7 * UnixTime.DAY],
      ['b', NOW - 7 * UnixTime.DAY],
      ['a', NOW],
      ['b', NOW],
    ])
  })

  // Why: a project without TVS rows would otherwise be queried on every call.
  it('remembers that a project has no rows', async () => {
    const { shared, loadedIds } = create(async () => [])

    expect(await shared.get(['a'], RANGE)).toEqual([])
    expect(await shared.get(['a'], RANGE)).toEqual([])
    expect(loadedIds()).toEqual([['a']])
  })

  it('loads again when the version or the range changes', async () => {
    const { shared } = create()
    await shared.get(['a'], RANGE)

    value = 2
    version = 'v2'
    expect(await shared.get(['a'], RANGE)).toEqual([...rowsOf(['a'], 2)])

    value = 3
    const nextHour: [UnixTime, UnixTime] = [
      RANGE[0] + UnixTime.HOUR,
      RANGE[1] + UnixTime.HOUR,
    ]
    expect(await shared.get(['a'], nextHour)).toEqual([...rowsOf(['a'], 3)])
  })

  // Why: corrections and the cleaner write without changing the version.
  it('loads again after 5 minutes even if the version is the same', async () => {
    const { shared } = create()
    await shared.get(['a'], RANGE)
    value = 2

    clock.tick(5 * 60_000 - 1000)
    expect(await shared.get(['a'], RANGE)).toEqual([...rowsOf(['a'], 1)])
    clock.tick(1000)
    expect(await shared.get(['a'], RANGE)).toEqual([...rowsOf(['a'], 2)])
  })

  // How: the data changes while the rows of the old version are loading.
  it('does not serve a load overtaken by new data to later callers', async () => {
    const first = deferred<readonly Row[]>()
    let calls = 0
    const { shared } = create((ids) =>
      ++calls === 1 ? first.promise : loadRows(ids),
    )
    const early = shared.get(['a'], RANGE)
    await flush()

    version = 'v2'
    value = 2
    const late = await shared.get(['a'], RANGE)
    first.resolve(rowsOf(['a'], 1))

    expect(await early).toEqual([...rowsOf(['a'], 1)])
    expect(late).toEqual([...rowsOf(['a'], 2)])
    expect(await shared.get(['a'], RANGE)).toEqual(late)
  })

  // Why: the total would add up projects from before and after a sync.
  // How: the data changes after the version read, before "b" is loaded.
  it('never mixes rows from before and after a change', async () => {
    let changesBeforeLoad = false
    const { shared, loadedIds } = create((ids) => {
      if (changesBeforeLoad) {
        version = 'v2'
        value = 2
      }
      return loadRows(ids)
    })
    await shared.get(['a'], RANGE)
    changesBeforeLoad = true

    const rows = await shared.get(['a', 'b'], RANGE)

    expect(rows).toEqual([...rowsOf(['a', 'b'], 2)])
    expect(loadedIds()).toEqual([['a'], ['b'], ['a', 'b']])
  })

  it('shares a load in flight', async () => {
    const { shared, loadedIds } = create()

    await Promise.all(
      Array.from({ length: 50 }, () => shared.get(['a', 'b'], RANGE)),
    )

    expect(loadedIds()).toEqual([['a', 'b']])
  })

  // Why: a kept failure would break pages after the database is back.
  it('fails everyone waiting, then loads again', async () => {
    let isDown = true
    const { shared } = create((ids) =>
      isDown ? Promise.reject(new Error('db down')) : loadRows(ids),
    )

    const waiting = [shared.get(['a'], RANGE), shared.get(['a'], RANGE)]
    for (const call of waiting) {
      await expect(call).toBeRejectedWith('db down')
    }

    isDown = false
    expect(await shared.get(['a'], RANGE)).toEqual([...rowsOf(['a'], 1)])
  })

  // Why: a lost connection can leave a query pending forever.
  it('stops waiting for a load after 30 seconds', async () => {
    let calls = 0
    const { shared } = create((ids) =>
      ++calls === 1 ? new Promise(() => {}) : loadRows(ids),
    )
    void shared.get(['a'], RANGE)
    await flush()
    clock.tick(30_000)

    expect(await shared.get(['a'], RANGE)).toEqual([...rowsOf(['a'], 1)])
  })

  it('keeps nothing when the version is not known', async () => {
    version = undefined
    const { shared, loadedIds } = create()

    await shared.get(['a'], RANGE)
    await shared.get(['a'], RANGE)

    expect(loadedIds()).toEqual([['a'], ['a']])
  })

  type Row = Readonly<SummedByProjectRow>

  function rowsOf(
    ids: string[],
    amount: number,
    timestamp = NOW,
  ): readonly Row[] {
    return Object.freeze(
      ids.map((project) =>
        Object.freeze({
          project,
          timestamp,
          value: amount,
          canonical: amount,
          customCanonical: 0,
          external: 0,
          native: 0,
          ether: amount,
          stablecoin: 0,
          btc: 0,
          rwaRestricted: 0,
          rwaPublic: 0,
          other: 0,
          associated: 0,
        }),
      ),
    )
  }
})

function deferred<T>() {
  let resolve: (value: T) => void = () => {}
  const promise = new Promise<T>((r) => {
    resolve = r
  })
  return { promise, resolve }
}

async function flush() {
  for (let i = 0; i < 10; i++) {
    await Promise.resolve()
  }
}
