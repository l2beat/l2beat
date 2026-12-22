import { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import type { BlockProvider, IRpcClient } from '@l2beat/shared'
import { ENTRY_POINT_ADDRESS_0_7_0 } from '@l2beat/shared/uops'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { encodeFunctionData, type Hex, parseAbi } from 'viem'
import { StandardActivityBlockProvider } from '../../providers/ActivityBlockProviders'
import { describeDatabase } from '../../test/database'
import type { IndexerService } from '../../tools/uif/IndexerService'
import { _TEST_ONLY_resetUniqueIds } from '../../tools/uif/ids'
import { BlockActivityIndexer } from './indexers/BlockActivityIndexer'
import type { ActivityBlockSource } from './indexers/types'
import { HeadFollower } from './live/HeadFollower'
import { RpcBlockFetcher } from './live/RpcBlockFetcher'
import { StoredBlockSource } from './live/StoredBlockSource'
import { BlockTxsCountService } from './services/txs/BlockTxsCountService'
import { RpcUopsAnalyzer } from './services/uops/RpcUopsAnalyzer'

const PROJECT = ProjectId('base')
/** Recent enough for the head follower to pick up from its stored blocks */
const T0 = UnixTime.now() - UnixTime.HOUR
const ADDRESS: Hex = '0x0000000000000000000000000000000000000001'
/** Calls of account methods with no rule, and one of a method with a rule */
const UNREAD = '0xdeadbeef'
const OTHER_UNREAD = '0xaaaaaaaa'
const READ = encodeFunctionData({
  abi: parseAbi(['function execute(address,uint256,bytes)']),
  args: [ADDRESS, 0n, '0x'],
})

// Why: coverage was recorded whenever a block was analysed, and blocks are
// analysed more often than activity accepts them: by the head follower, whose
// batch can fail a check, and again by the indexer when it fetches a block
// itself or retries a batch. Shares then drifted from the published counts.
describeDatabase('recording UOPS coverage', (db) => {
  beforeEach(async () => {
    _TEST_ONLY_resetUniqueIds()
    await db.activity.deleteAll()
    await db.hourlyActivity.deleteAll()
    await db.syncMetadata.deleteAll()
    await db.liveActivityBlock.deleteAll()
    await db.unreadUops.deleteAll()
    await db.countedUops.deleteAll()
    await db.uopsGaps.deleteAll()
    await db.syncMetadata.setTargets('activity', [{ id: PROJECT, target: T0 }])
  })

  it('records the batch the head follower stored, not one that failed its check', async () => {
    const chain = new FakeChain()
    chain.add(100, [UNREAD])
    const { follower, storedBlocks } = pipeline(db, chain)
    await follower.follow()

    // Blocks of two forks: the second is not the child of the first
    chain.add(101, [UNREAD])
    chain.add(102, [UNREAD], { parentHash: '0xanother-fork' })
    chain.add(103, [UNREAD])
    expect(await follower.follow()).toEqual(0)

    chain.add(101, [READ])
    chain.add(102, [OTHER_UNREAD, OTHER_UNREAD])
    chain.add(103, [READ])
    expect(await follower.follow()).toEqual(3)
    await indexer(db, storedBlocks).update(101, 103)

    expect(await coverage(db)).toEqual({
      counted: 4,
      unread: [{ selector: OTHER_UNREAD, count: 2 }],
    })
  })

  it('counts a block once when the indexer fetches it after the head follower', async () => {
    const chain = new FakeChain()
    chain.add(100, [UNREAD])
    const { follower, storedBlocks } = pipeline(db, chain)
    await follower.follow()
    chain.add(101, [UNREAD])
    await follower.follow()
    // As the cleaner does once the indexer is hours behind
    await db.liveActivityBlock.deleteAll()

    await indexer(db, storedBlocks).update(100, 101)

    expect(await coverage(db)).toEqual({
      counted: 2,
      unread: [{ selector: UNREAD, count: 2 }],
    })
  })

  it('leaves both totals as they were when a restart counts a day again', async () => {
    const chain = new FakeChain()
    chain.add(100, [UNREAD, UNREAD])
    chain.add(101, [UNREAD])
    const { directBlocks } = pipeline(db, chain)
    await indexer(db, directBlocks).update(100, 101)
    const before = await coverage(db)

    // The safe height was not saved, so on restart the indexer is told to
    // go back to it, and counts the day from its first block
    _TEST_ONLY_resetUniqueIds()
    const restarted = indexer(db, directBlocks)
    const from = await restarted.invalidate(99)
    // Why: a gap passes for fixed when a rule reads its example, and the
    // example's block may not come back.
    const gap = {
      projectId: PROJECT,
      kind: 'account' as const,
      contract: '',
      selector: UNREAD,
    }
    expect((await db.uopsGaps.getExamples([gap]))[0]?.calldata).toEqual(null)
    await restarted.update(from + 1, 101)
    expect((await db.uopsGaps.getExamples([gap]))[0]?.calldata).not.toEqual(
      null,
    )

    expect(from).toEqual(99)
    expect(await coverage(db)).toEqual(before)
    expect(before).toEqual({
      counted: 3,
      unread: [{ selector: UNREAD, count: 3 }],
    })
  })

  it('records nothing for a batch whose activity could not be saved', async () => {
    const chain = new FakeChain()
    chain.add(100, [UNREAD])
    const { directBlocks } = pipeline(db, chain)
    const failing: Database = {
      ...db,
      syncMetadata: mockObject<Database['syncMetadata']>({
        updateSyncedUntil: async () => {
          throw new Error('connection lost')
        },
      }),
    }

    await expect(indexer(failing, directBlocks).update(100, 100)).toBeRejected()
    expect(await coverage(db)).toEqual({ counted: 0, unread: [] })

    _TEST_ONLY_resetUniqueIds()
    await indexer(db, directBlocks).update(100, 100)
    expect(await coverage(db)).toEqual({
      counted: 1,
      unread: [{ selector: UNREAD, count: 1 }],
    })
  })
})

async function coverage(db: Database) {
  const range = [T0 - UnixTime.DAY, T0 + UnixTime.DAY] as const
  const counted = await db.countedUops.getInRange(...range)
  const unread = await db.uopsGaps.getSeenInRange(...range)
  return {
    counted: counted.reduce((sum, record) => sum + record.count, 0),
    unread: unread.map(({ selector, count }) => ({ selector, count })),
  }
}

function indexer(db: Database, blockSource: ActivityBlockSource) {
  return new BlockActivityIndexer(
    {
      parents: [],
      blockSource,
      db,
      projectId: PROJECT,
      indexerService: mockObject<IndexerService>({}),
      minHeight: 0,
      batchSize: 100,
    },
    Logger.SILENT,
  )
}

/** The head follower and the two sources the indexer reads blocks from */
function pipeline(db: Database, chain: FakeChain) {
  const analyzer = new RpcUopsAnalyzer()
  const directBlocks = new BlockTxsCountService(
    {
      provider: new StandardActivityBlockProvider(
        mockObject<BlockProvider>({
          chain: 'base',
          getBlockWithTransactions: async (number) => chain.get(number),
        }),
        analyzer,
      ),
      projectId: PROJECT,
      assessCount: (count) => count,
    },
    Logger.SILENT,
  )
  const fetcher = new RpcBlockFetcher(
    mockObject<IRpcClient>({
      chain: 'base',
      getLatestBlockNumber: async () => chain.latest,
      getBlockWithTransactions: async (number) => chain.get(number),
      // getBlock is overloaded, and the mock takes only its last signature
      getBlock: (async (number: number | 'latest') =>
        chain.get(number)) as IRpcClient['getBlock'],
    }),
    analyzer,
    directBlocks,
  )
  const follower = new HeadFollower(
    { projectId: PROJECT, batchSize: 100, configHash: '', fetcher, db },
    Logger.SILENT,
  )
  const storedBlocks = new StoredBlockSource(
    { projectId: PROJECT, db, fallback: directBlocks, hashes: fetcher },
    Logger.SILENT,
  )
  return { follower, storedBlocks, directBlocks }
}

class FakeChain {
  private readonly blocks = new Map<number, ReturnType<typeof rpcBlock>>()
  latest = 0

  /** A block with one bundle of user operations, one for each calldata */
  add(number: number, callDatas: Hex[], fork?: { parentHash: string }) {
    this.blocks.set(number, rpcBlock(number, callDatas, fork?.parentHash))
    this.latest = Math.max(this.latest, number)
  }

  get(number: number | 'latest') {
    const block = this.blocks.get(number === 'latest' ? this.latest : number)
    if (!block) throw new Error('No such block', { cause: { number } })
    return block
  }
}

function rpcBlock(number: number, callDatas: Hex[], parentHash?: string) {
  return {
    number,
    hash: `0x${number}`,
    parentHash: parentHash ?? `0x${number - 1}`,
    timestamp: T0 + number,
    logsBloom: '0x',
    gasUsed: 1,
    transactions: [
      {
        hash: `0xtx${number}`,
        from: ADDRESS,
        to: ENTRY_POINT_ADDRESS_0_7_0,
        data: handleOps(callDatas),
        value: 0n,
        type: '2',
        calls: undefined,
        blobVersionedHashes: undefined,
        blockNumber: number,
      },
    ],
  }
}

function handleOps(callDatas: Hex[]): Hex {
  const zero: Hex = `0x${'0'.repeat(64)}`
  return encodeFunctionData({
    abi: parseAbi([
      'struct PackedUserOperation { address sender; uint256 nonce; bytes initCode; bytes callData; bytes32 accountGasLimits; uint256 preVerificationGas; bytes32 gasFees; bytes paymasterAndData; bytes signature; }',
      'function handleOps(PackedUserOperation[] ops, address beneficiary)',
    ]),
    args: [
      callDatas.map((callData) => ({
        sender: ADDRESS,
        nonce: 0n,
        initCode: '0x' as const,
        callData,
        accountGasLimits: zero,
        preVerificationGas: 0n,
        gasFees: zero,
        paymasterAndData: '0x' as const,
        signature: '0x' as const,
      })),
      ADDRESS,
    ],
  })
}
