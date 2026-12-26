import type { Database } from '@l2beat/database'
import { install } from '@sinonjs/fake-timers'
import { expect, mockFn } from 'earl'
import { describeDatabase } from '../../../../test/database'
import {
  CHAIN,
  createTestApp,
  type EventBlocks,
  GENESIS,
  timestampOf,
} from './test/createTestApp'

const BUSY = 'busy'
const QUIET = 'quiet'

/**
 * Why: a stored range that claims a block whose events are missing hides the
 * loss forever, because nothing reads that block again.
 * How: the real indexer, manager, syncers and event store run against a real
 * database. A "restart" is a second set of them over the same rows. Each test
 * breaks a different step and then compares events with the claimed ranges.
 */
describeDatabase('synced ranges saved once per batch', (db) => {
  beforeEach(clearTables)
  afterEach(clearTables)

  async function clearTables() {
    await db.interopEvent.deleteAll()
    await db.interopPluginSyncedRange.deleteAll()
    await db.interopPluginSyncState.deleteAll()
  }

  it('writes empty blocks of all clusters in one statement per batch', async () => {
    const app = createApp(db, {})
    await app.processBatch(1, 2)
    const extendMany = spyOnExtendMany(db)
    const upsert = mockFn(db.interopPluginSyncedRange.upsert)
    const originalUpsert = replaceUpsert(db, upsert)
    try {
      await app.processBatch(3, 52)
    } finally {
      extendMany.restore()
      replaceUpsert(db, originalUpsert)
    }

    expect(extendMany.calls()).toEqual(1)
    expect(upsert).not.toHaveBeenCalled()
    expect(await storedToBlocks(db)).toEqual({ busy: 52, quiet: 52 })
  })

  it('does not wait for the end of a slow batch', async () => {
    const clock = install({ now: 1_000_000, toFake: ['Date'] })
    const stored: Record<number, Record<string, number>> = {}
    try {
      const app = createApp(db, {}, () => clock.tick(400))
      await app.processBatch(1, 2)
      const extendMany = spyOnExtendMany(db, async (run) => {
        const extended = await run()
        stored[extendMany.calls()] = await storedToBlocks(db)
        return extended
      })
      await app.processBatch(3, 14)
      extendMany.restore()
    } finally {
      clock.uninstall()
    }

    // 2 s after the first unsaved block, twice
    expect(stored).toEqual({
      1: { busy: 8, quiet: 8 },
      2: { busy: 14, quiet: 14 },
    })
  })

  it('stores an event together with the empty blocks before it', async () => {
    const app = createApp(db, { [BUSY]: [5] })
    await app.processBatch(1, 2)
    await app.processBlocksWithoutFinishingBatch(3, 5)

    // the batch did not finish, so only the cluster with an event moved
    expect(await storedToBlocks(db)).toEqual({ busy: 5, quiet: 2 })
    await expectClaimedEventsStoredOnce(db, { [BUSY]: [5] })
  })

  it('reads blocks again after a crash in the middle of a batch', async () => {
    const events = { [BUSY]: [4, 9], [QUIET]: [8] }
    const app = createApp(db, events)
    await app.processBatch(1, 2)
    // event at 4 is followed by empty blocks that were never flushed
    await app.processBlocksWithoutFinishingBatch(3, 7)
    expect(await storedToBlocks(db)).toEqual({ busy: 4, quiet: 2 })

    const restarted = createApp(db, events)
    await restarted.processBatch(3, 10)

    expect(await storedToBlocks(db)).toEqual({ busy: 10, quiet: 10 })
    await expectClaimedEventsStoredOnce(db, events)
  })

  it('keeps following when a flush fails and saves the range with the next batch', async () => {
    const app = createApp(db, {})
    await app.processBatch(1, 2)
    const extendMany = spyOnExtendMany(db, () => {
      throw new Error('db down')
    })
    // the batch is not retried: other processors already handled its blocks
    expect(await app.processBatch(3, 10)).toEqual(10)
    extendMany.restore()
    expect(await storedToBlocks(db)).toEqual({ busy: 2, quiet: 2 })

    await app.processBatch(11, 12)

    expect(await storedToBlocks(db)).toEqual({ busy: 12, quiet: 12 })
    expect(app.syncer(QUIET).state.name).toEqual('following')
  })

  it('catches up after a restart when the last flush had failed', async () => {
    const events = { [BUSY]: [4, 11], [QUIET]: [11] }
    const app = createApp(db, events)
    await app.processBatch(1, 2)
    const extendMany = spyOnExtendMany(db, () => {
      throw new Error('db down')
    })
    await app.processBatch(3, 10)
    extendMany.restore()

    // the block indexer is at 10, the ranges are at 4 and 2
    const restarted = createApp(db, events)
    await restarted.processBatch(11, 12)
    expect(restarted.syncer(QUIET).state.name).toEqual('catchingUp')
    await restarted.runSyncers()
    await restarted.processBatch(13, 14)

    expect(await storedToBlocks(db)).toEqual({ busy: 14, quiet: 14 })
    await expectClaimedEventsStoredOnce(db, events)
  })

  it('recovers when the flush commits but its reply is lost', async () => {
    const app = createApp(db, {})
    await app.processBatch(1, 2)
    const extendMany = spyOnExtendMany(db, async (run) => {
      await run()
      throw new Error('Connection terminated unexpectedly')
    })
    await app.processBatch(3, 10)
    extendMany.restore()
    expect(await storedToBlocks(db)).toEqual({ busy: 10, quiet: 10 })

    await app.processBatch(11, 12)

    expect(await storedToBlocks(db)).toEqual({ busy: 12, quiet: 12 })
  })

  // Why: a resync may capture events that following missed, for example after
  // a config refresh, so a late flush must not mark its blocks as synced.
  // How: a resync is attempted during the flush and stops after the first
  // 10,000 blocks, just before the block whose event following had missed.
  it('does not let a flush skip blocks of a resync', async () => {
    const quietBlocks: number[] = []
    const app = createApp(db, { [QUIET]: quietBlocks })
    const quiet = app.syncer(QUIET)
    const { getLogs } = quiet
    const wipeAndResync = async () => {
      await app.runSyncers() // notices the request
      await app.runSyncers() // waits for the wipe
      await app.cleaner(QUIET).run()
      await app.runSyncers()
    }

    await app.processBatch(9_997, 9_998)
    const extendMany = spyOnExtendMany(db, async (run) => {
      quietBlocks.push(10_001)
      await db.interopPluginSyncState.setResyncRequestedFrom(
        QUIET,
        CHAIN,
        timestampOf(1),
      )
      quiet.getLogs = async (filter) => {
        if (filter.fromBlock > 10_000n) throw new Error('rpc down')
        return await getLogs(filter)
      }
      await wipeAndResync()
      quiet.getLogs = getLogs
      return await run()
    })
    await app.processBatch(9_999, 10_002)
    extendMany.restore()
    await wipeAndResync()

    expect(await storedToBlocks(db)).toEqual({ busy: 10_002, quiet: 10_002 })
    await expectClaimedEventsStoredOnce(db, { [QUIET]: [10_001] })
  })

  it('does not move a range that was rewound outside the syncer', async () => {
    const events = { [QUIET]: [6] }
    const app = createApp(db, events)
    await app.processBatch(1, 2)
    await app.processBatch(3, 10)
    const rewound = {
      pluginName: QUIET,
      chain: CHAIN,
      fromBlock: 3n,
      fromTimestamp: timestampOf(3),
      toBlock: 5n,
      toTimestamp: timestampOf(5),
    }
    const extendMany = spyOnExtendMany(db, async (run) => {
      await db.interopEvent.deleteAll()
      await db.interopPluginSyncedRange.upsert(rewound)
      return await run()
    })
    await app.processBatch(11, 12)
    extendMany.restore()
    expect(await storedToBlocks(db)).toEqual({ busy: 12, quiet: 5 })

    // the stale range in memory is dropped, so the gap is found and filled
    await app.processBatch(13, 13)
    expect(app.syncer(QUIET).state.name).toEqual('catchingUp')
    await app.runSyncers()

    expect(await storedToBlocks(db)).toEqual({ busy: 13, quiet: 13 })
    await expectClaimedEventsStoredOnce(db, events)
  })

  it('leaves a syncer that is catching up out of the flush', async () => {
    const events = { [QUIET]: [5] }
    const app = createApp(db, events)
    await app.processBatch(1, 2)
    await db.interopPluginSyncState.setResyncRequestedFrom(
      QUIET,
      CHAIN,
      timestampOf(1),
    )
    await app.runSyncers()
    expect(app.syncer(QUIET).state.name).toEqual('catchingUp')

    await app.processBatch(3, 10)
    expect(await storedToBlocks(db)).toEqual({ busy: 10, quiet: 2 })

    await app.runSyncers()
    await app.cleaner(QUIET).run()
    await app.runSyncers()
    expect(await storedToBlocks(db)).toEqual({ busy: 10, quiet: 10 })
    await expectClaimedEventsStoredOnce(db, events)
  })
})

function createApp(
  db: Database,
  eventBlocks: EventBlocks,
  beforeBlock?: () => void,
) {
  const all = { [BUSY]: [], [QUIET]: [], ...eventBlocks }
  return createTestApp(db, all, beforeBlock)
}

/** Lets a test act right before, after or instead of the flush statement. */
function spyOnExtendMany(
  db: Database,
  around: (
    run: () => ReturnType<Database['interopPluginSyncedRange']['extendMany']>,
  ) => ReturnType<Database['interopPluginSyncedRange']['extendMany']> = (run) =>
    run(),
) {
  const repository = db.interopPluginSyncedRange
  const original = repository.extendMany
  let calls = 0
  repository.extendMany = async (extensions) => {
    calls++
    return await around(() => original.call(repository, extensions))
  }
  return {
    calls: () => calls,
    restore: () => {
      repository.extendMany = original
    },
  }
}

function replaceUpsert(
  db: Database,
  upsert: Database['interopPluginSyncedRange']['upsert'],
) {
  const original = db.interopPluginSyncedRange.upsert
  db.interopPluginSyncedRange.upsert = upsert
  return original
}

async function storedToBlocks(db: Database) {
  const ranges = await db.interopPluginSyncedRange.getAll()
  return Object.fromEntries(
    ranges.map((range) => [range.pluginName, Number(range.toBlock)]),
  )
}

async function expectClaimedEventsStoredOnce(
  db: Database,
  eventBlocks: EventBlocks,
) {
  const events = await db.interopEvent.getAll()
  for (const [cluster, blocks] of Object.entries(eventBlocks)) {
    const range = await db.interopPluginSyncedRange.findByPluginNameAndChain(
      cluster,
      CHAIN,
    )
    const claimed = blocks.filter((block) => block <= Number(range?.toBlock))
    const stored = events
      .filter((event) => event.plugin === cluster)
      .map((event) => event.timestamp - GENESIS)
      .sort((a, b) => a - b)
    expect(stored).toEqual(claimed)
  }
}
