import { Logger } from '@l2beat/backend-tools'
import type { IRpcClient } from '@l2beat/shared'
import { MULTICALL_V3 } from '@l2beat/shared/uops'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { encodeFunctionData, parseAbi, zeroAddress } from 'viem'
import type { ActivityConfigProject } from '../../../config/Config'
import { describeDatabase } from '../../../test/database'
import { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import type { ActivityBlockProvider } from '../services/txs/types'
import { RpcUopsAnalyzer } from '../services/uops/RpcUopsAnalyzer'
import { UopsCoverageBuffer } from '../services/uops/UopsCoverageBuffer'
import { createActivityTrpcRouter } from '../trpc/router'
import { SignatureDatabase } from '../trpc/SignatureDatabase'
import {
  activityIndexerId,
  type BackfillProject,
  startUopsBackfill,
  supportsBackfill,
} from './planUopsBackfill'
import { UopsBackfillNotifier } from './UopsBackfillNotifier'
import { UopsBackfillRunner } from './UopsBackfillRunner'
import {
  UOPS_BACKFILLS,
  type UopsBackfillRequest,
  validateBackfill,
} from './uopsBackfills'

const projectId = ProjectId('base')
const indexerId = activityIndexerId(projectId)
const lastDay = UnixTime.toStartOf(UnixTime.now(), 'day') - UnixTime.DAY
const firstDay = lastDay - UnixTime.DAY
const id = 'base-fix'
const range = { id, projectId, firstDay, lastDay, allowDecrease: true }
const email = 'dev@l2beat.com'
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

describeDatabase(UopsBackfillRunner.name, (db) => {
  let messages: string[]
  const api = createActivityTrpcRouter({
    projects: [],
    signatures: new SignatureDatabase(),
  }).createCaller({ db, session: { email }, headers: new Headers() })
  const limit = { queueLength: 0, effectiveCallsPerMinute: 1000000 }
  let onBlock: (n: number) => Promise<void>
  let calls: number[]
  let project: BackfillProject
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
    return new UopsBackfillRunner(
      db,
      config,
      counter,
      Logger.SILENT,
      requests,
      'sha',
      new UopsBackfillNotifier(db, Logger.SILENT, {
        sendMessage: async (message) => {
          messages.push(message)
          return 'message-id'
        },
      }),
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
    project = { id: projectId, rpc, adjustCountHash: 'adjust' }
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
    await db.uopsBackfill.deleteAll()
    await db.notifications.deleteAll()
  })
  const start = (request: UopsBackfillRequest = range) =>
    startUopsBackfill(db, project, request, 'sha')
  const days = () => db.uopsBackfillDay.getByBackfillId(id)
  const job = () => db.uopsBackfill.getById(id)
  async function compute() {
    const worker = runner()
    await worker.run()
    await worker.run()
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
  it('restricts starts to closed UTC days, a safe end, and an eligible RPC', async () => {
    const config = {
      id: projectId,
      chainName: projectId,
      activityConfig: { type: 'block' },
      followHead: false,
      explorerUrl: undefined,
    } as ActivityConfigProject
    expect(
      supportsBackfill(config, [
        {
          name: projectId,
          indexerApis: [],
          blockApis: [
            {
              type: 'starknet',
              url: '',
              callsPerMinute: 1,
              retryStrategy: 'TEST',
            },
          ],
        },
      ]),
    ).toEqual(false)
    expect(await start({ ...range, lastDay: lastDay + UnixTime.DAY })).toEqual(
      undefined,
    )
    await expect(
      start({ ...range, firstDay: lastDay - 30 * UnixTime.DAY }),
    ).toBeRejectedWith(/30 days/)
    await db.indexerState.updateSafeHeight(indexerId, 13)
    expect(await start()).toEqual(undefined)
    await db.indexerState.updateSafeHeight(indexerId, 14)
    await runner().run()
    expect(calls).toEqual([10, 11])
  })
  it('creates one job across replicas and rejects a different active job', async () => {
    const [a, b] = await Promise.all([start(), start()])
    expect(a).toEqual(b)
    await compute()
    await expect(start({ ...range, id: 'another' })).toBeRejectedWith(/active/)
  })
  it('checks neighbouring blocks and skips missing UOPS', async () => {
    await db.activity.upsertMany([
      { ...activities[1], start: 13, uopsCount: null },
    ])
    await start()
    const rows = await days()
    expect(rows[0].note ?? '').toMatchRegex(/contiguous/)
    expect(rows[1].note ?? '').toMatchRegex(/No stored UOPS/)
  })
  it('resumes saved sums and parent hash on another worker after yielding', async () => {
    await start()
    onBlock = async (n) => {
      if (n === 10) limit.queueLength = 1
    }
    await runner().run()
    const saved = { days: await days(), job: await job() }
    expect(saved.days[0].nextBlock).toEqual(11)
    expect(saved.days[0].hours[0].uopsCount).toEqual(1)
    expect(saved.job.waitingSince).not.toEqual(null)
    await runner().run()
    expect((await job()).waitingSince).toEqual(saved.job.waitingSince)
    limit.queueLength = 0
    await runner().run()
    expect(calls).toEqual([10, 11])
    expect((await days())[0].uopsCount).toEqual(2)
  })
  it('replays a chunk lost before commit without double counting', async () => {
    await start()
    await expect(
      db.transaction(async () => {
        await runner().run()
        throw new Error('crash')
      }),
    ).toBeRejectedWith('crash')
    await runner().run()
    expect(calls).toEqual([10, 11, 10, 11])
    expect((await days())[0].count).toEqual(2)
  })
  it('yields to the next tick when a quarter of the effective rate permits only one call per minute', async () => {
    limit.effectiveCallsPerMinute = 4
    await start()
    const worker = runner()
    await worker.run()
    await worker.run()
    expect(calls).toEqual([10])
    expect((await job()).waitingReason).toEqual('Pacing RPC requests')
  })
  it('sends nothing behind the live indexer or a queued caller', async () => {
    await start()
    await db.syncMetadata.updateSyncedUntil(
      'activity',
      [projectId],
      lastDay,
      13,
    )
    await runner().run()
    expect((await job()).waitingReason ?? '').toMatchRegex(/indexer/)
    await db.syncMetadata.updateSyncedUntil(
      'activity',
      [projectId],
      lastDay,
      14,
    )
    limit.queueLength = 1
    await runner().run()
    expect((await job()).waitingReason ?? '').toMatchRegex(/queue/)
    expect(calls).toEqual([])
  })
  it('accepts just one checkpoint from two workers that fetched the same block', async () => {
    await start()
    onBlock = async () => {
      if (calls.length === 1) await runner().run()
      limit.queueLength = 1
    }
    await runner().run()
    expect(calls).toEqual([10, 10])
    expect((await days())[0].count).toEqual(1)
  })
  it('discards an in-flight checkpoint after cancellation', async () => {
    onBlock = async (n) => {
      if (n === 10) await api.cancelUopsBackfill({ id })
    }
    await runner().run()
    expect((await job()).status).toEqual('cancelled')
    expect((await days())[0].nextBlock).toEqual(10)
  })
  for (const computed of [false, true]) {
    it(`leaves a ${computed ? 'computed' : 'running'} job waiting on an adjustment change`, async () => {
      await start()
      if (computed) await compute()
      const old = await job()
      const before = await published()
      await runner({ ...project, adjustCountHash: 'new' }).run()
      await runner({ ...project, adjustCountHash: 'new' }).run()
      expect(await job()).toEqual(old)
      expect(await published()).toEqual(before)
      expect(messages.length).toEqual(1)
      expect(messages[0]).toMatchRegex(/Waiting/)
    })
  }
  it('honors a durable cooldown on throttling and then resumes automatically', async () => {
    onBlock = async () => {
      limit.effectiveCallsPerMinute = 500000
    }
    await runner().run()
    await runner().run()
    expect(calls).toEqual([10])
    await db.uopsBackfill.update(id, 'running', {
      waitingSince: new Date(Date.now() - 301000),
    })
    await runner().run()
    expect(calls).toEqual([10, 11])
  })
  it('keeps failed work stopped, alerts once and allows a new declaration', async () => {
    onBlock = async () => {
      throw new Error('Archive unavailable')
    }
    await runner().run()
    expect((await job()).error ?? '').toMatchRegex(/Archive unavailable/)
    await runner().run()
    await runner().run()
    expect(calls).toEqual([10])
    expect(messages.length).toEqual(1)
    expect(messages[0]).toMatchRegex(/failed/)
    expect((await start({ ...range, id: 'retry' }))?.status).toEqual('running')
  })
  it('skips broken parents across checkpoints and timestamps outside the day', async () => {
    await start()
    onBlock = async (n) => {
      if (n === 10) limit.queueLength = 1
    }
    await runner().run()
    limit.queueLength = 0
    parent = () => 'wrong'
    await runner().run()
    timestamp = () => firstDay
    await runner().run()
    const rows = await days()
    expect(rows.map((d) => d.status)).toEqual(['skipped', 'skipped'])
    expect(rows[0].note ?? '').toMatchRegex(/parent/)
    expect(rows[1].note ?? '').toMatchRegex(/UTC/)
    expect((await job()).status).toEqual('failed')
  })
  it('publishes only matching days and alerts on a skipped hour', async () => {
    await db.hourlyActivity.addMany([{ ...hours[0], count: 1, uopsCount: 0 }])
    const worker = await compute()
    await worker.run()
    await worker.run()
    expect((await published()).days.map((d) => d.uopsCount)).toEqual([3, 2])
    expect(messages[0]).toMatchRegex(/Hourly/)
  })
  it('skips a day with a changed transaction count', async () => {
    await db.activity.upsertMany([{ ...activities[0], count: 9 }])
    await compute()
    expect((await days())[0].note ?? '').toMatchRegex(/Daily/)
  })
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
    const worker = runner(project, [{ id, projectId, firstDay, lastDay }])
    for (let i = 0; i < 4; i++) await worker.run()
    expect(await published()).toEqual({
      days: activities.map((day) => ({ ...day, uopsCount: 6 })),
      hours: hours.map((hour) => ({ ...hour, uopsCount: 3 })),
    })
    expect(coverage.take()).toEqual({ counted: [], unread: [] })
    expect(messages).toEqual([])
  })
  it('rejects unexpected decreases unless reviewed in the declaration', async () => {
    const worker = runner(project, [{ ...range, allowDecrease: false }])
    const before = await published()
    for (let i = 0; i < 3; i++) await worker.run()
    expect((await job()).status).toEqual('failed')
    expect((await days())[0].note ?? '').toMatchRegex(/decrease/)
    expect(await published()).toEqual(before)
  })
  it('publishes automatically after a process restart and never repeats a completed declaration', async () => {
    const before = await published()
    await compute()
    expect(await published()).toEqual(before)
    expect((await job()).status).toEqual('computed')
    expect((await job()).commitSha).toEqual('sha')
    expect(coverage.take()).toEqual({ counted: [], unread: [] })
    await Promise.all([runner().run(), runner().run()])
    expect((await job()).status).toEqual('applied')
    expect(await published()).toEqual({
      days: activities.map((d) => ({ ...d, uopsCount: 2 })),
      hours: hours.map((h) => ({ ...h, uopsCount: 1 })),
    })
    await runner().run()
    expect(calls).toEqual([10, 11, 12, 13])
    await api.revertUopsBackfill({ id })
    await runner().run()
    expect(await published()).toEqual(before)
    expect((await job()).status).toEqual('reverted')
  })
  it('processes multiple declarations for a project in order', async () => {
    const worker = runner(project, [
      { ...range, lastDay: firstDay },
      { ...range, id: 'second', firstDay: lastDay },
    ])
    for (let i = 0; i < 6; i++) await worker.run()
    expect((await job()).status).toEqual('applied')
    expect((await db.uopsBackfill.getById('second')).status).toEqual('applied')
    expect(calls).toEqual([10, 11, 12, 13])
  })
  it('leaves a computed job with an older rules hash untouched', async () => {
    await compute()
    const saved = await days()
    await db.uopsBackfill.deleteAll()
    await db.uopsBackfill.insert({
      ...range,
      commitSha: 'sha',
      adjustCountHash: 'adjust',
      rulesHash: 'old',
    })
    await db.uopsBackfillDay.insertMany(saved)
    await db.uopsBackfill.update(id, 'running', { status: 'computed' })
    const old = await job()
    await runner().run()
    expect(await job()).toEqual(old)
    expect(messages[0]).toMatchRegex(/Waiting/)
    expect((await published()).days).toEqual(activities)
  })
  it('refuses to publish a reused ID with different dates', async () => {
    await compute()
    await runner(project, [{ ...range, lastDay: firstDay }]).run()
    expect((await job()).status).toEqual('computed')
    expect(messages.length).toEqual(1)
  })
  for (const change of ['day', 'hour', 'missing', 'height']) {
    it(`rolls back publication and marks stale on changed ${change}`, async () => {
      const worker = await compute()
      switch (change) {
        case 'day':
          await db.activity.updateUopsCount(projectId, lastDay, 4)
          break
        case 'hour':
          await db.hourlyActivity.updateUopsCount(projectId, lastDay, 4)
          break
        case 'missing':
          await db.activity.deleteByProjectIdFrom(projectId, lastDay)
          break
        case 'height':
          await db.indexerState.updateSafeHeight(indexerId, 13)
          break
      }
      const before = await published()
      await worker.run()
      expect(await published()).toEqual(before)
      expect((await job()).status).toEqual('stale')
      await worker.run()
      expect(messages.length).toEqual(1)
    })
  }
  it('skips pruned hours in both directions', async () => {
    const worker = await compute()
    await db.hourlyActivity.deleteByProjectIdUntil(projectId, lastDay)
    await worker.run()
    expect((await published()).hours.length).toEqual(2)
    await db.hourlyActivity.deleteAll()
    await api.revertUopsBackfill({ id })
    expect(await published()).toEqual({ days: activities, hours: [] })
  })
  it('refuses to revert over an intervening edit', async () => {
    const worker = await compute()
    await worker.run()
    await db.hourlyActivity.updateUopsCount(projectId, lastDay, 8)
    const before = await published()
    await expect(api.revertUopsBackfill({ id })).toBeRejectedWith(/changed/)
    expect(await published()).toEqual(before)
    expect((await job()).status).toEqual('stale')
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
