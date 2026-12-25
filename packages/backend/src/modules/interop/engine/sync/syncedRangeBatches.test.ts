import { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import {
  type BlockProvider,
  type LogsProvider,
  type RpcBlock,
  type RpcLog,
  RpcMetricsAggregator,
} from '@l2beat/shared'
import {
  type Block,
  type Log,
  type LongChainName,
  UnixTime,
} from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { describeDatabase } from '../../../../test/database'
import type { IndexerService } from '../../../../tools/uif/IndexerService'
import { _TEST_ONLY_resetUniqueIds } from '../../../../tools/uif/ids'
import { BlockIndexer } from '../../../block-sync/BlockIndexer'
import { EMPTY_LOGS_BLOOM } from '../../../block-sync/logsBloom'
import {
  createInteropEventType,
  type InteropPluginResyncable,
} from '../../plugins/types'
import { InteropEventStore } from '../capture/InteropEventStore'
import { InteropDataCleaner } from './InteropDataCleaner'
import type { InteropEventSyncer } from './InteropEventSyncer'
import { InteropSyncersManager } from './InteropSyncersManager'

const CHAIN: LongChainName = 'ethereum'
const GENESIS = 1_700_000_000
const ADDRESS = `0x${'1'.repeat(40)}`
const BUSY = 'busy'
const QUIET = 'quiet'
const CLUSTERS = [BUSY, QUIET]
const TestEvent = createInteropEventType<object>('test.Event')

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

  it('does not recreate a range that a wipe deletes during the flush', async () => {
    const app = createApp(db, {})
    await app.processBatch(1, 2)
    const extendMany = spyOnExtendMany(db, async (run) => {
      await db.interopPluginSyncState.upsert({
        pluginName: QUIET,
        chain: CHAIN,
        lastError: null,
        resyncRequestedFrom: null,
        wipeRequired: true,
      })
      await app.runSyncers() // notices the request
      await app.runSyncers() // waits for the wipe
      await app.cleaner(QUIET).run()
      return await run()
    })
    await app.processBatch(3, 10)
    extendMany.restore()

    expect(await storedToBlocks(db)).toEqual({ busy: 10 })

    // restart from now: the range begins again at the first block after it
    await app.runSyncers()
    await app.processBatch(11, 12)
    const range = await db.interopPluginSyncedRange.findByPluginNameAndChain(
      QUIET,
      CHAIN,
    )
    expect(range?.fromBlock).toEqual(11n)
    expect(range?.toBlock).toEqual(12n)
  })

  it('does not move a range that a resync rewound during the flush', async () => {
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

type EventBlocks = Record<string, number[]>

function createApp(db: Database, eventBlocks: EventBlocks) {
  _TEST_ONLY_resetUniqueIds()
  const plugins = CLUSTERS.map(makePlugin)
  const store = new InteropEventStore(db, 1_000, plugins)
  const manager = new InteropSyncersManager(
    plugins.map((plugin) => ({ name: plugin.name, plugins: [plugin] })),
    [CHAIN],
    [CHAIN],
    [
      {
        name: CHAIN,
        indexerApis: [],
        blockApis: [
          {
            type: 'rpc',
            url: 'http://localhost',
            callsPerMinute: 1,
            retryStrategy: 'TEST',
          },
        ],
      },
    ],
    store,
    db,
    Logger.SILENT,
    new RpcMetricsAggregator({ logger: Logger.SILENT }),
    false,
  )
  const syncer = (name: string) =>
    manager.getSyncer(name, CHAIN) as InteropEventSyncer
  for (const name of CLUSTERS) {
    syncer(name).getBlockByNumber = async (number) =>
      ({ number, timestamp: BigInt(timestampOf(number)) }) as RpcBlock
    syncer(name).getLogs = async ({ fromBlock, toBlock }) =>
      makeLogs(eventBlocks, Number(fromBlock), Number(toBlock)).map(toRpcLog)
  }

  const createIndexer = (finishesBatch: boolean) => {
    _TEST_ONLY_resetUniqueIds()
    const { chain, processBlock, onBatchProcessed } =
      manager.getBlockProcessor(CHAIN)
    return new BlockIndexer(
      {
        source: CHAIN,
        minHeight: 0,
        parents: [],
        batchSize: 50,
        indexerService: mockObject<IndexerService>(),
        blockProvider: mockObject<BlockProvider>({
          getBlockWithTransactions: async (n) => makeBlock(Number(n)),
        }),
        logsProvider: mockObject<LogsProvider>({
          getLogs: async (from, to) => makeLogs(eventBlocks, from, to),
        }),
        blockProcessors: [
          {
            chain,
            processBlock,
            onBatchProcessed: finishesBatch ? onBatchProcessed : undefined,
          },
        ],
      },
      Logger.SILENT,
    )
  }
  const indexer = createIndexer(true)
  const crashingIndexer = createIndexer(false)

  return {
    syncer,
    processBatch: (from: number, to: number) => indexer.update(from, to),
    processBlocksWithoutFinishingBatch: (from: number, to: number) =>
      crashingIndexer.update(from, to),
    runSyncers: async () => {
      for (const name of CLUSTERS) await syncer(name).run()
    },
    cleaner: (name: string) =>
      new InteropDataCleaner(
        syncer(name).cluster,
        [syncer(name)],
        store,
        db,
        Logger.SILENT,
      ),
  }
}

/** Captures the logs whose topic is the plugin's name. */
function makePlugin(name: string): InteropPluginResyncable {
  return {
    name: name as InteropPluginResyncable['name'],
    getDataRequests: () => [
      { type: 'event', signature: 'event Test()', addresses: '*' },
    ],
    capture: (input) =>
      input.log.topics[0] === (name as string)
        ? [TestEvent.create(input, {})]
        : undefined,
  }
}

function makeBlock(number: number): Block {
  const tx = {
    type: '2',
    hash: `0xt${number}`,
    from: ADDRESS,
    to: ADDRESS,
    data: '0x',
    value: 0n,
  }
  return {
    number,
    hash: `0xb${number}`,
    logsBloom: EMPTY_LOGS_BLOOM,
    timestamp: timestampOf(number),
    transactions: [tx],
  }
}

function makeLogs(eventBlocks: EventBlocks, from: number, to: number): Log[] {
  return Object.entries(eventBlocks).flatMap(([cluster, blocks]) =>
    blocks
      .filter((block) => block >= from && block <= to)
      .map((block) => ({
        address: ADDRESS,
        topics: [cluster],
        data: '0x',
        blockNumber: block,
        blockHash: `0xb${block}`,
        transactionHash: `0xt${block}`,
        logIndex: CLUSTERS.indexOf(cluster),
      })),
  )
}

function toRpcLog(log: Log): RpcLog {
  return {
    ...log,
    blockNumber: BigInt(log.blockNumber),
    logIndex: BigInt(log.logIndex),
    blockTimestamp: BigInt(timestampOf(log.blockNumber)),
  } as unknown as RpcLog
}

function timestampOf(block: number | bigint) {
  return UnixTime(GENESIS + Number(block))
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
