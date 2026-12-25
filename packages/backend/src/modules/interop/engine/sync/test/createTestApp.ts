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
import { mockObject } from 'earl'
import type { IndexerService } from '../../../../../tools/uif/IndexerService'
import { _TEST_ONLY_resetUniqueIds } from '../../../../../tools/uif/ids'
import { BlockIndexer } from '../../../../block-sync/BlockIndexer'
import { EMPTY_LOGS_BLOOM } from '../../../../block-sync/logsBloom'
import {
  createInteropEventType,
  type InteropPluginResyncable,
} from '../../../plugins/types'
import { InteropEventStore } from '../../capture/InteropEventStore'
import { InteropDataCleaner } from '../InteropDataCleaner'
import type { InteropEventSyncer } from '../InteropEventSyncer'
import { InteropSyncersManager } from '../InteropSyncersManager'

export const CHAIN: LongChainName = 'ethereum'
export const GENESIS = 1_700_000_000
const ADDRESS = `0x${'1'.repeat(40)}`
const TestEvent = createInteropEventType<object>('test.Event')

/** The blocks with an event, by cluster. */
export type EventBlocks = Record<string, number[]>

/**
 * The real indexer, manager, syncers and event store of one chain with one
 * plugin per cluster. Creating a second one over the same database is a restart.
 */
export function createTestApp(
  db: Database,
  eventBlocks: EventBlocks,
  beforeBlock: (block: number) => void = () => {},
) {
  const clusters = Object.keys(eventBlocks)
  _TEST_ONLY_resetUniqueIds()
  const plugins = clusters.map(makePlugin)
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
  for (const name of clusters) {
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
            processBlock: async (block, logs) => {
              beforeBlock(block.number)
              await processBlock(block, logs)
            },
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
    // Together, as their timers fire in production.
    runSyncers: async () => {
      await Promise.all(clusters.map((name) => syncer(name).run()))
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
        logIndex: 0,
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

export function timestampOf(block: number | bigint) {
  return UnixTime(GENESIS + Number(block))
}
