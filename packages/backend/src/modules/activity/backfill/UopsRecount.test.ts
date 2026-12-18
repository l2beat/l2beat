import { Logger } from '@l2beat/backend-tools'
import type { Database, UopsBackfillCheckpointRecord } from '@l2beat/database'
import type { IRpcClient } from '@l2beat/shared'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { mockDatabase } from '../../../test/database'
import { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import type { ActivityBlockProvider } from '../services/txs/types'
import type { RpcShare } from './RpcShare'
import { UopsRecount } from './UopsRecount'

const projectId = ProjectId('base')
const day = UnixTime.toStartOf(UnixTime.now(), 'day') - 2 * UnixTime.DAY
// 250 blocks a minute apart, two transactions each
const row = {
  projectId,
  timestamp: day,
  start: 1000,
  end: 1249,
  count: 500,
  uopsCount: 500,
}
const retained = [0, 4].map((hour) => ({
  projectId,
  timestamp: day + hour * UnixTime.HOUR,
  count: hour === 4 ? 20 : 120,
  uopsCount: hour === 4 ? 20 : 120,
}))
const complete = {
  uopsCount: 500,
  hours: new Map(
    retained.map((h) => [h.timestamp, { count: h.count, uopsCount: h.count }]),
  ),
}

describe(UopsRecount.name, () => {
  let checkpoint: UopsBackfillCheckpointRecord | undefined
  let calls: number[]
  let onBlock: (n: number) => void
  let hash: (n: number) => string

  beforeEach(() => {
    checkpoint = undefined
    calls = []
    onBlock = () => {}
    hash = (n) => String(n)
  })

  function recount(rulesHash = 'rules') {
    const tx = {
      hash: '0x1',
      value: 0n,
      from: '0xf',
      to: '0x2',
      data: '0x',
      blockNumber: null,
      type: '2',
      calls: undefined,
      blobVersionedHashes: undefined,
    }
    return new UopsRecount({
      db: mockDatabase({
        uopsBackfillCheckpoint: mockObject<Database['uopsBackfillCheckpoint']>({
          findByProjectId: async () => checkpoint,
          upsert: async (record) => {
            checkpoint = record
          },
          deleteUpTo: async () => {
            checkpoint = undefined
            return 1
          },
        }),
      }),
      projectId,
      rpc: mockObject<IRpcClient>({
        chain: projectId,
        getBlockWithTransactions: async (number) => {
          const n = Number(number)
          calls.push(n)
          onBlock(n)
          return {
            number: n,
            timestamp: day + (n - row.start) * UnixTime.MINUTE,
            hash: hash(n),
            parentHash: hash(n - 1),
            transactions: [tx, tx],
            gasUsed: 1,
            logsBloom: '0x',
          }
        },
      }),
      counter: new BlockTxsCountService(
        {
          projectId,
          provider: mockObject<ActivityBlockProvider>(),
          assessCount: (n) => n,
        },
        Logger.SILENT,
      ),
      share: mockObject<RpcShare>({ take: async () => {} }),
      rulesHash,
    })
  }

  async function interrupt(at: number) {
    onBlock = (n) => {
      if (n === at) throw new Error('RPC failed')
    }
    await expect(recount().run(row, [row], retained, false)).toBeRejectedWith(
      'RPC failed',
    )
    onBlock = () => {}
    calls = []
  }

  // Why: a day of a fast chain takes longer than the backend stays up
  // between two deployments, so starting over would never finish it.
  it('goes on from its checkpoint after a restart', async () => {
    await interrupt(1230)
    expect(await recount().run(row, [row], retained, false)).toEqual(complete)
    expect(calls[0]).toEqual(1200)
    expect(calls.length).toEqual(50)
  })

  it('starts the day over when the rules or the published row changed', async () => {
    await interrupt(1230)
    expect(
      await recount('other rules').run(row, [row], retained, false),
    ).toEqual(complete)
    expect(calls.length).toEqual(250)

    await interrupt(1230)
    const changed = { ...row, uopsCount: 499 }
    await recount().run(changed, [changed], retained, false)
    expect(calls.length).toEqual(250)
  })

  // Why: a skip is final. A checkpoint the chain no longer links to says
  // nothing about the day, so the day gets a fresh attempt.
  // Why: a checkpoint after the last block would let a restart publish the
  // day without reading a block that has to link to it.
  it('saves no checkpoint after the last block of a day', async () => {
    const short = { ...row, end: 1199, count: 400, uopsCount: 400 }
    await recount().run(short, [short], [], false)
    expect(checkpoint?.nextBlock).toEqual(1100)
  })

  it('drops a checkpoint the chain no longer links to', async () => {
    await interrupt(1230)
    hash = (n) => `reorged-${n}`
    await expect(recount().run(row, [row], retained, false)).toBeRejectedWith(
      'Checkpoint does not link to the chain',
    )
    expect(checkpoint).toEqual(undefined)
    calls = []
    expect(await recount().run(row, [row], retained, false)).toEqual(complete)
    expect(calls.length).toEqual(250)
  })
})
