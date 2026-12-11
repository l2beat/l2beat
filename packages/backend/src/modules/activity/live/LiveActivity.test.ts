import { Logger } from '@l2beat/backend-tools'
import { type Database, LIVE_BUFFER_SECONDS } from '@l2beat/database'
import type { EVMBlockWithTransactions, IRpcClient } from '@l2beat/shared'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import range from 'lodash/range'
import { describeDatabase } from '../../../test/database'
import { ChainHead } from '../../chain-head/ChainHead'
import { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import type { ActivityBlockProvider } from '../services/txs/types'
import { LiveActivity } from './LiveActivity'

const projectId = ProjectId('live-test')

describeDatabase(LiveActivity.name, (db) => {
  beforeEach(async () => {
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
      range(91, 100),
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

  it('retains the common prefix even beyond 64 blocks and bounds the search', async () => {
    const { read, rows, reorg, rpc } = await setup(db)
    await read(1)
    await read(150)
    reorg(5)
    await read(151)
    expect((await rows()).map((b) => b.number)).toEqual([1, 2, 3, 4])
    expect(rpc.getBlock.calls.length < 24).toEqual(true)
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

  it('does not backfill an expired buffer', async () => {
    const { reader, block, rpc, read, rows } = await setup(db)
    await reader.read(
      new ChainHead(
        { ...block(1), timestamp: UnixTime.now() - LIVE_BUFFER_SECONDS - 1 },
        rpc,
      ),
    )
    await read(99)
    expect((await rows()).at(-1)?.number).toEqual(99)
    expect(rpc.getBlockWithTransactions).not.toHaveBeenCalled()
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

  it('does not delete the tip on an inconsistent response', async () => {
    const { reader, read, rows, block, rpc } = await setup(db)
    await read(100)
    await reader.read(
      new ChainHead({ ...block(101), parentHash: 'other' }, rpc),
    )
    expect((await rows()).map((b) => b.hash)).toEqual(['h100'])
  })

  it('rejects a stale batch when another writer changed the tip during the fetch', async () => {
    const { reader, read, rows, rpc, block } = await setup(db)
    await read(100)
    const other = await setup(db)
    rpc.getBlockWithTransactions.executesOnce(async () => {
      await other.read(101)
      return block(101)
    })
    await expect(reader.read(new ChainHead(block(102), rpc))).toBeRejectedWith(
      'Activity tip changed',
    )
    expect((await rows()).map((b) => b.hash)).toEqual(['h100', 'h101'])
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
  const rpc = mockObject<IRpcClient>({
    getBlock: mockFn(async (n: number | 'latest') => block(Number(n))),
    getBlockWithTransactions: mockFn(async (n: number | 'latest') =>
      block(Number(n)),
    ),
  })
  const reader = new LiveActivity(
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
  await reader.initialize()
  return {
    reader,
    rpc,
    block,
    reorg: (number: number) => {
      fork = number
    },
    read: (number: number) => reader.read(new ChainHead(block(number), rpc)),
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
