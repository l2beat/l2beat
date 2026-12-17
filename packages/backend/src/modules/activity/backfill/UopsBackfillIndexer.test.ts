import { Logger } from '@l2beat/backend-tools'
import type { IRpcClient } from '@l2beat/shared'
import { MULTICALL_V3 } from '@l2beat/shared/uops'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { encodeFunctionData, parseAbi, zeroAddress } from 'viem'
import { describeDatabase } from '../../../test/database'
import { IndexerService } from '../../../tools/uif/IndexerService'
import { _TEST_ONLY_resetUniqueIds } from '../../../tools/uif/ids'
import { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import type { ActivityBlockProvider } from '../services/txs/types'
import { RpcUopsAnalyzer } from '../services/uops/RpcUopsAnalyzer'
import { UopsCoverageBuffer } from '../services/uops/UopsCoverageBuffer'
import { UopsBackfillIndexer } from './UopsBackfillIndexer'
import { UopsBackfillNotifier } from './UopsBackfillNotifier'
import {
  UOPS_BACKFILLS,
  type UopsBackfillRequest,
  validateBackfill,
} from './uopsBackfills'

const projectId = ProjectId('base')
const indexerId = 'activity_block_indexer::base'
const lastDay = UnixTime.toStartOf(UnixTime.now(), 'day') - UnixTime.DAY
const firstDay = lastDay - UnixTime.DAY
const id = 'base-fix'
const range = { id, projectId, firstDay, lastDay, allowDecrease: true }
const first = UnixTime.toDays(firstDay) + 1
const activities = [firstDay, lastDay].map((timestamp, i) => ({
  projectId,
  timestamp,
  start: 10 + i * 2,
  end: 11 + i * 2,
  count: 2,
  uopsCount: 3,
}))
const hours = [firstDay, lastDay].flatMap((day) =>
  [day, day + UnixTime.HOUR].map((timestamp, i) => ({
    projectId,
    timestamp,
    count: 1,
    uopsCount: i + 1,
  })),
)

describeDatabase(UopsBackfillIndexer.name, (db) => {
  let messages: string[]
  const limit = { queueLength: 0, effectiveCallsPerMinute: 1000000 }
  let onBlock: (n: number) => Promise<void>
  let calls: number[]
  let project: { rpc: IRpcClient; adjustCountHash: string }
  let parent: (n: number) => string
  let timestamp: (n: number) => number
  let coverage: UopsCoverageBuffer
  let batch: string | undefined
  function runner(config = project, requests: UopsBackfillRequest[] = [range]) {
    const liveAnalyzer = new RpcUopsAnalyzer(coverage.observer(projectId))
    const counter = new BlockTxsCountService(
      {
        projectId,
        provider: mockObject<ActivityBlockProvider>({
          getBlocks: async (from) => {
            const block = await config.rpc.getBlockWithTransactions(from)
            liveAnalyzer.calculateUops(block)
            return []
          },
        }),
        assessCount: (n) => n - 1,
      },
      Logger.SILENT,
    )
    _TEST_ONLY_resetUniqueIds()
    return new UopsBackfillIndexer(
      {
        db,
        projectId,
        ...config,
        counter,
        requests,
        parents: [],
        indexerService: new IndexerService(db),
        notifier: new UopsBackfillNotifier(db, Logger.SILENT, {
          sendMessage: async (message) => {
            messages.push(message)
            return 'message-id'
          },
        }),
      },
      Logger.SILENT,
    )
  }
  beforeEach(async () => {
    coverage = new UopsCoverageBuffer()
    calls = []
    batch = undefined
    onBlock = async () => {}
    parent = (n) => String(n - 1)
    timestamp = (n) => (n < 12 ? firstDay : lastDay) + (n % 2) * UnixTime.HOUR
    limit.queueLength = 0
    limit.effectiveCallsPerMinute = 1000000
    const rpc = mockObject<IRpcClient>({
      chain: projectId,
      getRateLimit: () => ({ ...limit }),
      getBlockWithTransactions: async (number) => {
        const n = Number(number)
        calls.push(n)
        await onBlock(n)
        const tx = {
          hash: '0x1',
          value: 0n,
          from: '0xf',
          to: '0x2',
          data: '0x',
          blockNumber: n,
          type: '2',
          calls: undefined,
          blobVersionedHashes: undefined,
        }
        return {
          number: n,
          timestamp: timestamp(n),
          hash: String(n),
          parentHash: parent(n),
          transactions: [
            tx,
            batch ? { ...tx, to: MULTICALL_V3, data: batch } : tx,
          ],
          gasUsed: 1,
          logsBloom: '0x',
        }
      },
    })
    project = { rpc, adjustCountHash: 'adjust' }
    messages = []
    await db.activity.addMany(activities)
    await db.hourlyActivity.addMany(hours)
    await db.indexerState.upsert({ indexerId, safeHeight: 14 })
    await db.syncMetadata.setTargets('activity', [
      { id: projectId, target: lastDay, blockTarget: 14 },
    ])
    await db.syncMetadata.updateSyncedUntil(
      'activity',
      [projectId],
      lastDay,
      14,
    )
  })
  afterEach(async () => {
    await db.activity.deleteAll()
    await db.hourlyActivity.deleteAll()
    await db.indexerState.deleteAll()
    await db.syncMetadata.deleteAll()
    await db.indexerConfiguration.deleteAll()
    _TEST_ONLY_resetUniqueIds()
    await db.notifications.deleteAll()
  })
  const cursor = async () =>
    (await db.indexerConfiguration.getAll())[0].currentHeight
  async function start(requests: UopsBackfillRequest[] = [range]) {
    const worker = runner(project, requests)
    await worker.initialize()
    return worker
  }
  async function published() {
    return {
      days: await db.activity.getDailyCountsPerProject(projectId),
      hours: await db.hourlyActivity.getByProjectsAndTimeRange(
        [projectId],
        [firstDay, lastDay + UnixTime.DAY],
      ),
    }
  }
  it('automatically corrects a missed batch without changing transactions or coverage', async () => {
    const call = {
      target: zeroAddress,
      allowFailure: false,
      callData: '0x12345678',
    } as const
    batch = encodeFunctionData({
      abi: parseAbi([
        'function aggregate3((address target, bool allowFailure, bytes callData)[] calls)',
      ]),
      functionName: 'aggregate3',
      args: [[call, call, call]],
    })
    const worker = await start([{ id, projectId, firstDay, lastDay }])
    expect(await worker.update(first, first + 1)).toEqual(first)
    expect(await cursor()).toEqual(first)
    expect(calls).toEqual([10, 11])

    // Restart with the same declaration.
    const next = runner(project, [{ id, projectId, firstDay, lastDay }])
    expect((await next.initialize()).safeHeight).toEqual(first)
    await next.update(first + 1, first + 1)
    expect(
      (
        await runner(project, [
          { id, projectId, firstDay, lastDay },
        ]).initialize()
      ).safeHeight,
    ).toEqual(first + 1)
    expect(calls).toEqual([10, 11, 12, 13])
    expect(await published()).toEqual({
      days: activities.map((day) => ({ ...day, uopsCount: 6 })),
      hours: hours.map((hour) => ({ ...hour, uopsCount: 3 })),
    })
    expect(coverage.take()).toEqual({ counted: [], unread: [] })
    expect(messages).toEqual([])
  })

  it('leaves corrected activity intact when a configuration is removed', async () => {
    const worker = await start()
    await worker.update(first, first + 1)
    const saved = await published()
    await start([{ ...range, id: 'another', firstDay: lastDay }])
    expect(await published()).toEqual(saved)
    expect(await cursor()).toEqual(null)
  })
  it('replays an interrupted day without exposing partial data', async () => {
    const worker = await start()
    const before = await published()
    onBlock = async (n) => {
      if (n === 11) throw new Error('RPC failed')
    }
    await expect(worker.update(first, first)).toBeRejectedWith(/RPC failed/)
    expect(await published()).toEqual(before)
    expect(await cursor()).toEqual(null)
    onBlock = async () => {}
    await (await start()).update(first, first)
    expect(calls).toEqual([10, 11, 10, 11])
    expect(await cursor()).toEqual(first)
  })
  it('keeps the cursor and rolls back earlier hour writes if an hour changes', async () => {
    await db.hourlyActivity.updateUopsCount(projectId, firstDay, 5)
    const worker = await start()
    onBlock = async () => {
      await db.hourlyActivity.updateUopsCount(
        projectId,
        firstDay + UnixTime.HOUR,
        99,
      )
    }
    await expect(worker.update(first, first)).toBeRejectedWith(
      /Hourly activity changed/,
    )
    expect(await cursor()).toEqual(null)
    expect((await published()).days).toEqual(activities)
    expect((await published()).hours[0].uopsCount).toEqual(5)
    expect((await published()).hours[1].uopsCount).toEqual(99)
  })
  it('checks the live height before and after the recount', async () => {
    const worker = await start()
    await db.indexerState.updateSafeHeight(indexerId, 11)
    await expect(worker.update(first, first)).toBeRejectedWith(/Waiting/)
    expect(calls).toEqual([])
    await db.indexerState.updateSafeHeight(indexerId, 14)
    onBlock = async () => {
      await db.indexerState.updateSafeHeight(indexerId, 11)
    }
    await expect(worker.update(first, first)).toBeRejectedWith(/regressed/)
    expect(await cursor()).toEqual(null)
  })

  it('leaves a completed day alone when another replica catches up', async () => {
    const firstWorker = await start()
    const secondWorker = await start()
    await firstWorker.update(first, first)
    await db.activity.updateUopsCount(projectId, firstDay, 99)
    await secondWorker.update(first, first)
    expect((await published()).days[0].uopsCount).toEqual(99)
    expect(calls).toEqual([10, 11])
  })
  it('never advances a range added by a newer deployment', async () => {
    const worker = await start()
    onBlock = async (n) => {
      if (n === 11) await start([range, { ...range, id: 'additional' }])
    }
    await worker.update(first, first)
    const configs = await db.indexerConfiguration.getAll()
    expect(
      configs.find((c) => c.id === worker.options.configurations[0].id)
        ?.currentHeight,
    ).toEqual(first)
    expect(
      configs.find((c) => c.id !== worker.options.configurations[0].id)
        ?.currentHeight,
    ).toEqual(null)
  })
  it('discards an in-flight recount when its declaration is replaced', async () => {
    const worker = await start()
    const before = await published()
    onBlock = async (n) => {
      if (n === 11) await start([{ ...range, id: 'replacement' }])
    }
    await expect(worker.update(first, first)).toBeRejectedWith(
      /configuration changed/,
    )
    expect(await published()).toEqual(before)
    expect(await cursor()).toEqual(null)
  })
  it('rolls back the counts if the cursor cannot advance', async () => {
    const worker = await start()
    const before = await published()
    worker.updateConfigurationsCurrentHeight = async () => {
      throw new Error('cursor failed')
    }
    await expect(worker.update(first, first)).toBeRejectedWith(/cursor failed/)
    expect(await published()).toEqual(before)
    expect(await cursor()).toEqual(null)
  })
  it('rejects a stale daily snapshot', async () => {
    const worker = await start()
    onBlock = async () => {
      await db.activity.updateUopsCount(projectId, firstDay, 99)
    }
    await expect(worker.update(first, first)).toBeRejectedWith(
      /Daily activity changed/,
    )
    expect((await published()).days[0].uopsCount).toEqual(99)
    expect(await cursor()).toEqual(null)
  })
  it('skips changed hourly transaction totals and publishes the next day', async () => {
    await db.hourlyActivity.addMany([{ ...hours[0], count: 1, uopsCount: 0 }])
    const worker = await start()
    await worker.update(first, first + 1)
    await worker.update(first + 1, first + 1)
    expect((await published()).days.map((d) => d.uopsCount)).toEqual([3, 2])
    expect(messages[0]).toMatchRegex(/Hourly transaction/)
  })
  it('skips blocks outside the requested day', async () => {
    timestamp = () => lastDay
    await (await start()).update(first, first)
    expect(messages[0]).toMatchRegex(/UTC day/)
    expect((await published()).days).toEqual(activities)
  })
  it('refuses to mix rules across a restart', async () => {
    await (await start()).update(first, first)
    project.adjustCountHash = 'changed'
    await expect((await start()).update(first + 1, first + 1)).toBeRejectedWith(
      /rules or scope changed/,
    )
    expect(await cursor()).toEqual(first)
  })
  it('does not recreate hours pruned during the recount', async () => {
    const worker = await start()
    onBlock = async () => {
      await db.hourlyActivity.deleteAll()
    }
    await worker.update(first, first)
    expect((await published()).hours).toEqual([])
    expect((await published()).days[0].uopsCount).toEqual(2)
  })
  it('recounts overlaps once and requires all requests to allow a decrease', async () => {
    const worker = await start([
      range,
      { ...range, id: 'another', allowDecrease: false },
    ])
    const before = await published()
    await worker.update(first, first)
    expect(await published()).toEqual(before)
    expect(messages[0]).toMatchRegex(/decrease/)
    expect(calls).toEqual([10, 11])
    expect(
      (await db.indexerConfiguration.getAll()).map((c) => c.currentHeight),
    ).toEqual([first, first])
  })
  it('skips broken ancestry and continues with the next day', async () => {
    const worker = await start()
    parent = () => 'wrong'
    await worker.update(first, first + 1)
    expect(messages[0]).toMatchRegex(/parent hash/)
    expect(await cursor()).toEqual(first)
    expect((await published()).days).toEqual(activities)
  })
})
describe('UOPS_BACKFILLS', () => {
  it('has unique IDs and bounded UTC ranges', () => {
    for (const request of UOPS_BACKFILLS) validateBackfill(request)
    expect(new Set(UOPS_BACKFILLS.map((r) => r.id)).size).toEqual(
      UOPS_BACKFILLS.length,
    )
  })
})
