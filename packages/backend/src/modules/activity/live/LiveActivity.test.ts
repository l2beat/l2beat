import { randomUUID } from 'node:crypto'
import { Logger } from '@l2beat/backend-tools'
import { type Database, LIVE_BUFFER_SECONDS } from '@l2beat/database'
import type { EVMBlockWithTransactions, IRpcClient } from '@l2beat/shared'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import range from 'lodash/range'
import { describeDatabase } from '../../../test/database'
import { ChainTargetIndexer } from '../../chain-head/ChainTargetIndexer'
import { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import type { ActivityBlockProvider } from '../services/txs/types'
import { LiveActivity } from './LiveActivity'

let chain: string
const projectId = ProjectId('live-test')

describeDatabase(LiveActivity.name, (db) => {
  beforeEach(async () => {
    chain = randomUUID()
    await db.liveActivityBlock.deleteByProject(projectId)
  })

  it('initializes and writes unrelated projects concurrently', async () => {
    await Promise.all(
      range(25).map(async (i) => {
        const id = ProjectId('live-concurrent-' + i)
        const first = await setup(db, 'before', id)
        await first.read(90)
        const next = await setup(db, 'after', id)
        await next.read(100)
        expect((await next.rows()).map((row) => row.number)).toEqual([100])
        await db.liveActivityBlock.deleteByProject(id)
      }),
    )
  })

  it('starts at the tip, counting transactions and user operations with the hourly adjustment', async () => {
    const { read, rows, block } = await setup(db)
    await read(100)
    expect(await rows()).toEqual([
      {
        projectId,
        number: 100,
        hash: 'h100',
        parentHash: 'h99',
        timestamp: block(100).timestamp,
        count: 2,
        uopsCount: 3,
        gasUsed: 30000000,
      },
    ])
  })

  it('resumes across restarts without re-fetching stored blocks', async () => {
    await (await setup(db)).read(90)
    const { read, rows, rpc } = await setup(db)
    await read(100)
    expect((await rows()).map((b) => b.number)).toEqual(range(90, 101))
    expect(rpc.getBlockWithTransactions.calls.map((c) => c.args[0])).toEqual(
      range(91, 101),
    )
  })

  it('drops old counts before a new configuration can read them and fences the old writer', async () => {
    const first = await setup(db)
    await first.read(90)
    const second = await setup(db, 'changed')
    expect(await second.rows()).toEqual([])
    await expect(first.read(91)).toBeRejectedWith(
      'Activity configuration changed',
    )
    await second.read(92)
    expect((await first.rows()).map((b) => b.number)).toEqual([92])
  })

  it('repairs a same-height reorg even if it happened while stopped', async () => {
    const first = await setup(db)
    await first.read(98)
    await first.read(100)
    const { read, rows, reorg } = await setup(db)
    reorg(99)
    await read(100)
    expect((await rows()).map((b) => b.hash)).toEqual(['h98'])
    await read(100)
    expect((await rows()).map((b) => b.hash)).toEqual([
      'h98',
      'fork99',
      'fork100',
    ])
  })

  it('ignores a lagging node but detects a shorter fork', async () => {
    const { read, rows, reorg } = await setup(db)
    await read(95)
    await read(100)
    await read(97)
    expect((await rows()).at(-1)?.number).toEqual(100)
    reorg(97)
    await read(98)
    expect((await rows()).map((b) => b.hash)).toEqual(['h95', 'h96'])
  })

  for (const observed of [100, 97]) {
    it(`repairs a re-enabled buffer from its own history at head ${observed}`, async () => {
      const current = await setup(db)
      await current.read(60)
      await current.read(100)
      const healthy = await current.rows()
      const before = current.target.current()

      // The second project was offline when the chain switched at block 50.
      const id = ProjectId('returning-' + chain)
      const returning = await setup(db, 'current', id)
      returning.reorg(50)
      await returning.read(45)
      await returning.read(100)
      current.target.register(returning.reader)

      current.rpc.getLatestBlockNumber.resolvesTo(observed)
      expect(await current.target.poll()).toEqual(49)
      expect((await db.liveChainHead.find(current.rpc.chain))?.hash).toEqual(
        'h100',
      )
      expect(await current.rows()).toEqual(healthy)
      await expect(
        current.target.commit(before, async () => {}),
      ).toBeRejectedWith('Chain revision changed')
      expect((await returning.rows()).map((row) => row.hash)).toEqual([
        'h45',
        'h46',
        'h47',
        'h48',
        'h49',
      ])
      expect(await current.target.poll()).toEqual(100)
    })
  }

  it('resets a divergent checkpoint with no history instead of borrowing another buffer’s rows', async () => {
    const current = await setup(db)
    await current.read(98)
    await current.read(100)
    const rewind = mockFn(async (_height: number) => {})
    current.target.register({
      retainedFrom: () => 0,
      checkpoint: async () => ({ ...current.block(100), hash: 'abandoned' }),
      rewind,
    })
    expect(await current.target.poll()).toEqual(0)
    expect(rewind).toHaveBeenOnlyCalledWith(0)
  })

  it('retains the common prefix even beyond 64 blocks and bounds the search', async () => {
    const { read, rows, reorg, rpc } = await setup(db)
    await read(1)
    await read(150)
    const before = rpc.getBlock.calls.length
    reorg(5)
    await read(151)
    expect((await rows()).map((b) => b.number)).toEqual([1, 2, 3, 4])
    expect(rpc.getBlock.calls.length - before < 24).toEqual(true)
    // Each observed branch needs one path, even with multiple batches
    // and a fork search. A verified link is never requested twice.
    const probes = rpc.getBlockHeaders.calls.flatMap((c) => c.args[0])
    expect(probes.length <= 2 * 150).toEqual(true)
    await read(151)
    expect((await rows()).at(-1)?.hash).toEqual('fork151')
  })

  it('restarts at the tip if no stored block survived', async () => {
    const { read, rows, reorg } = await setup(db)
    await read(88)
    await read(98)
    reorg(80)
    await read(99)
    expect(await rows()).toEqual([])
    await read(100)
    expect((await rows()).map((b) => b.number)).toEqual([100])
  })

  it('reuses verified links while a reader stalls, including across head advances', async () => {
    const { read, target, rpc, reorg, rows } = await setup(db)
    await read(100)
    rpc.getLatestBlockNumber.resolvesTo(3700)
    await target.poll()
    const count = () =>
      rpc.getBlockHeaders.calls.flatMap((c) => c.args[0]).length
    expect(count()).toEqual(3599)
    await target.poll()
    expect(count()).toEqual(3599)
    rpc.getLatestBlockNumber.resolvesTo(3703)
    await target.poll()
    expect(count()).toEqual(3601)
    // An extension on a different branch cannot use the old proof.
    reorg(100)
    rpc.getLatestBlockNumber.resolvesTo(3704)
    expect(await target.poll()).toEqual(0)
    expect(await rows()).toEqual([])
  })

  it('reuses the local proof after a peer advances the persisted root', async () => {
    const { read, target, rpc } = await setup(db)
    await read(100)
    rpc.getLatestBlockNumber.resolvesTo(3700)
    await target.poll()
    const peer = await setup(db)
    peer.rpc.getLatestBlockNumber.resolvesTo(3703)
    await peer.target.poll()
    const before = rpc.getBlockHeaders.calls.length
    rpc.getLatestBlockNumber.resolvesTo(3703)
    expect(await target.poll()).toEqual(3703)
    expect(
      rpc.getBlockHeaders.calls.slice(before).flatMap((c) => c.args[0]),
    ).toEqual([3701, 3702])
  })

  it('skips expired readers when the persisted parent proves RPC lag', async () => {
    await (await setup(db)).read(100005)
    const { target, rpc, block } = await setup(db)
    const rewind = mockFn(async (_height: number) => {})
    target.register({
      retainedFrom: () => UnixTime.now() - LIVE_BUFFER_SECONDS,
      checkpoint: async () => ({
        ...block(1000),
        timestamp: UnixTime.now() - UnixTime.DAY,
      }),
      rewind,
    })
    rpc.getLatestBlockNumber.resolvesTo(100004)
    rpc.getBlockHeaders.rejectsWith(new Error('unexpected history download'))
    await expect(target.poll()).toBeRejectedWith('RPC behind stored checkpoint')
    expect(rpc.getBlockHeaders).not.toHaveBeenCalled()
    expect(rewind).not.toHaveBeenCalled()
  })

  it('keeps the root and healthy data when a shorter tip cannot be linked to the root', async () => {
    await (await setup(db)).read(105)
    const { target, rpc, block, reorg, rows } = await setup(db)
    const checkpoint = block(100)
    const healthy = await rows()
    const root = await db.liveChainHead.find(rpc.chain)
    const rewind = mockFn(async (_height: number) => {})
    target.register({
      retainedFrom: () => UnixTime.now() - LIVE_BUFFER_SECONDS,
      checkpoint: async () => checkpoint,
      rewind,
    })
    reorg(100)
    rpc.getLatestBlockNumber.resolvesTo(103)
    await expect(target.poll()).toBeRejectedWith('RPC behind stored checkpoint')
    expect(await db.liveChainHead.find(rpc.chain)).toEqual(root)
    expect(await rows()).toEqual(healthy)
    expect(rewind).not.toHaveBeenCalled()
  })

  it('uses expired activity as fork evidence without retaining it', async () => {
    const { read, rows } = await setup(db)
    await read(95)
    await read(100)
    await db.liveActivityBlock.upsertMany(
      (await rows()).map((row) => ({
        ...row,
        timestamp: UnixTime.now() - UnixTime.DAY,
      })),
    )
    const restarted = await setup(db)
    restarted.reorg(98)
    restarted.rpc.getLatestBlockNumber.resolvesTo(98)
    expect(await restarted.target.poll()).toEqual(0)
    expect(await rows()).toEqual([])
  })

  it('fences expired roots on a cold poll without downloading discarded history', async () => {
    const first = await setup(db)
    const expired = {
      ...first.block(1),
      timestamp: UnixTime.now() - UnixTime.DAY,
    }
    first.rpc.getBlock.resolvesToOnce(expired)
    first.rpc.getBlockWithTransactions.resolvesToOnce(expired)
    await first.read(1)
    const old = first.target.current()
    await db.liveActivityBlock.deleteByProject(projectId)

    const { target, rpc, block } = await setup(db)
    rpc.getLatestBlockNumber.resolvesTo(345601)
    rpc.getBlock.resolvesTo({ ...block(345601), timestamp: UnixTime.now() })
    rpc.getBlockHeaders.rejectsWith(new Error('unexpected history download'))
    expect(await target.poll()).toEqual(345601)
    expect(rpc.getBlockHeaders).not.toHaveBeenCalled()
    await expect(first.target.commit(old, async () => {})).toBeRejectedWith(
      'Chain revision changed',
    )
  })

  it('does not backfill an expired buffer', async () => {
    const { block, rpc, read, rows } = await setup(db)
    const expired = {
      ...block(1),
      timestamp: UnixTime.now() - LIVE_BUFFER_SECONDS - 1,
    }
    rpc.getBlock.resolvesToOnce(expired)
    rpc.getBlockWithTransactions.resolvesToOnce(expired)
    await read(1)
    await read(99)
    expect(rpc.getBlockHeaders).not.toHaveBeenCalled()
    expect((await rows()).at(-1)?.number).toEqual(99)
    expect(rpc.getBlockWithTransactions.calls.map((c) => c.args[0])).toEqual([
      1, 99,
    ])
  })

  it('refuses a batch from different forks and retries from the last commit', async () => {
    const { read, rows, rpc, block } = await setup(db)
    await read(90)
    rpc.getBlockWithTransactions.resolvesToOnce({ ...block(91), hash: 'other' })
    await expect(read(95)).toBeRejectedWith('Blocks from different forks')
    expect((await rows()).map((b) => b.number)).toEqual([90])
    await read(95)
    expect((await rows()).map((b) => b.number)).toEqual(range(90, 96))
  })

  it('rejects a stale numbered root when the accepted tip has different ancestors', async () => {
    const { read, target, reorg, rpc, block } = await setup(db)
    await read(100)
    const old = target.current()
    const stale = block(100)
    reorg(100)
    rpc.getBlock.executes(async (n) => (n === 100 ? stale : block(Number(n))))
    rpc.getLatestBlockNumber.resolvesTo(103)
    await expect(target.poll()).toBeRejectedWith(
      'Inconsistent fork observation',
    )
    expect((await db.liveChainHead.find(rpc.chain))?.hash).toEqual(old.tip.hash)
  })

  it('rejects an internally linked batch and numbered response from the same abandoned fork', async () => {
    const { read, reader, target, reorg, rpc, block, rows } = await setup(db)
    await read(98)
    const stale = [block(99), block(100)]
    reorg(99)
    rpc.getLatestBlockNumber.resolvesTo(103)
    await target.poll()
    rpc.getBlockWithTransactions
      .resolvesToOnce(stale[0])
      .resolvesToOnce(stale[1])
    rpc.getBlock.resolvesToOnce(stale[1])
    await expect(reader.update(99, 100)).toBeRejectedWith(
      'Batch ends on a different fork',
    )
    expect((await rows()).map((b) => b.hash)).toEqual(['h98'])
  })

  it('keeps each verified reader when only the persisted head forked', async () => {
    const { read, target, reorg, rpc, block, rows } = await setup(db)
    await read(98)
    const rewind = mockFn(async (_height: number) => {})
    target.register({
      retainedFrom: () => 0,
      checkpoint: async () => block(97),
      rewind,
    })
    rpc.getLatestBlockNumber.resolvesTo(101)
    await target.poll()
    const old = target.current()
    reorg(101)
    expect(await target.poll()).toEqual(97)
    expect((await rows()).map((b) => b.hash)).toEqual(['h98'])
    expect(rewind).toHaveBeenOnlyCalledWith(97)
    await expect(target.commit(old, async () => {})).toBeRejectedWith(
      'Chain revision changed',
    )
  })

  it('does not delete the tip on an inconsistent response', async () => {
    const { read, rows, block, rpc } = await setup(db)
    await read(100)
    rpc.getBlock.resolvesToOnce({ ...block(101), parentHash: 'other' })
    await expect(read(101)).toBeRejectedWith('Inconsistent fork observation')
    expect((await rows()).map((b) => b.hash)).toEqual(['h100'])
  })

  it('rejects a stale batch when another writer changed the tip during the fetch', async () => {
    const { read, rows, rpc, block } = await setup(db)
    await read(100)
    const other = await setup(db)
    rpc.getBlockWithTransactions.executesOnce(async () => {
      await other.read(102)
      return block(101)
    })
    await expect(read(102)).toBeRejectedWith('Activity tip changed')
    expect((await rows()).map((b) => b.hash)).toEqual(['h100', 'h101', 'h102'])
  })
  it('drives a real UIF child through a gap, rewind and replacement', async () => {
    const { target, reader, rpc, rows, reorg } = await setup(db)
    rpc.getLatestBlockNumber.resolvesTo(99)
    await reader.start()
    await target.start()
    await settle()
    expect(reader.safeHeight).toEqual(99)
    rpc.getLatestBlockNumber.resolvesTo(112)
    target.next()
    await settle()
    expect(reader.safeHeight).toEqual(112)
    reorg(110)
    target.next()
    await settle()
    expect(reader.safeHeight).toEqual(109)
    expect((await rows()).at(-1)?.hash).toEqual('h109')
    target.next()
    await settle()
    expect(reader.safeHeight).toEqual(112)
    expect((await rows()).at(-1)?.hash).toEqual('fork112')

    async function settle() {
      while (
        target.getState().status !== 'idle' ||
        reader.getState().status !== 'idle'
      ) {
        await new Promise((resolve) => setImmediate(resolve))
      }
    }
  })

  it('rejects late writes even when a replacement has the same number', async () => {
    const { read, target, reorg, rows } = await setup(db)
    await read(99)
    await read(100)
    const old = target.current()
    reorg(100)
    await read(100)
    await expect(
      target.commit(old, async () => {
        await db.liveActivityBlock.deleteByProject(projectId)
      }),
    ).toBeRejectedWith('Chain revision changed')
    expect((await rows()).map((b) => b.hash)).toEqual(['h99'])
    await read(100)
    expect((await rows()).map((b) => b.hash)).toEqual(['h99', 'fork100'])
  })

  it('rolls back both branch selection and deletions if any buffer fails to rewind', async () => {
    const { read, target, reorg, rows } = await setup(db)
    await read(99)
    await read(100)
    const original = target.current()
    target.register({
      retainedFrom: () => 0,
      checkpoint: async () => undefined,
      rewind: async () => {
        throw new Error('failed cleanup')
      },
    })
    reorg(100)
    await expect(read(100)).toBeRejectedWith('failed cleanup')
    expect((await rows()).map((b) => b.hash)).toEqual(['h99', 'h100'])
    expect((await db.liveChainHead.find(target.rpc.chain))?.revision).toEqual(
      original.revision,
    )
  })
})

async function setup(
  db: Database,
  configHash = 'current',
  projectId = ProjectId('live-test'),
) {
  const genesis = UnixTime.now() - 1000
  let fork = Number.POSITIVE_INFINITY
  const hash = (n: number) => (n >= fork ? 'fork' : 'h') + n
  const block = (number: number): EVMBlockWithTransactions => ({
    number,
    timestamp: genesis + number,
    hash: hash(number),
    parentHash: hash(number - 1),
    logsBloom: '0x',
    gasUsed: 30000000,
    transactions: [tx(), tx(), tx()],
  })
  let latest = 0
  const rpc = mockObject<IRpcClient>({
    chain: chain + projectId,
    getLatestBlockNumber: mockFn(async () => latest),
    getBlock: mockFn(async (n: number | 'latest') => block(Number(n))),
    getBlockHeaders: mockFn(async (numbers: number[]) => numbers.map(block)),
    getBlockWithTransactions: mockFn(async (n: number | 'latest') =>
      block(Number(n)),
    ),
  })
  class ManualTarget extends ChainTargetIndexer {
    override async tick() {
      return await this.poll()
    }
    next() {
      this.requestTick()
    }
  }
  const target = new ManualTarget(rpc, db, Logger.SILENT)
  const reader = new LiveActivity(
    target,
    {
      projectId,
      configHash,
      batchSize: 10,
      db,
      counter: new BlockTxsCountService(
        {
          projectId,
          provider: mockObject<ActivityBlockProvider>(),
          assessCount: (n) => n - 1,
        },
        Logger.SILENT,
      ),
      uopsAnalyzer: { calculateUops: () => 4 },
    },
    Logger.SILENT,
  )
  await reader.prepare()
  return {
    reader,
    target,
    rpc,
    block,
    reorg: (number: number) => {
      fork = number
    },
    read: async (number: number) => {
      latest = number
      const to = await target.poll()
      if (to < number) return
      let height = 0
      while (height < to) height = await reader.update(height + 1, to)
    },
    rows: () => db.liveActivityBlock.getNewest(projectId, 1000),
  }
}

function tx() {
  return {
    hash: '0x1',
    value: 0n,
    from: '0xf',
    to: '0x2',
    data: '0x',
    blockNumber: 0,
    type: '2',
    calls: undefined,
    blobVersionedHashes: undefined,
  }
}
