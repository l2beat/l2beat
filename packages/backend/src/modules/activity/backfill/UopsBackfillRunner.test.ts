import { Logger } from '@l2beat/backend-tools'
import type { IRpcClient } from '@l2beat/shared'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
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
  supportsBackfill,
} from './planUopsBackfill'
import { UopsBackfillRunner } from './UopsBackfillRunner'

const projectId = ProjectId('base')
const indexerId = activityIndexerId(projectId)
const lastDay = UnixTime.toStartOf(UnixTime.now(), 'day') - UnixTime.DAY
const firstDay = lastDay - UnixTime.DAY
const range = { projectId, firstDay, lastDay }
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
  const projects = new Map<string, BackfillProject>()
  const api = createActivityTrpcRouter({
    projects: [],
    backfills: projects,
    commitSha: 'sha',
    signatures: new SignatureDatabase(),
  }).createCaller({ db, session: { email }, headers: new Headers() })
  const limit = { queueLength: 0, effectiveCallsPerMinute: 1000000 }
  let onBlock: (n: number) => Promise<void>
  let calls: number[]
  let project: BackfillProject
  let parent: (n: number) => string
  let timestamp: (n: number) => number
  let coverage: UopsCoverageBuffer
  function runner(config = project) {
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
    return new UopsBackfillRunner(db, config, counter, Logger.SILENT)
  }
  beforeEach(async () => {
    coverage = new UopsCoverageBuffer()
    calls = []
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
          transactions: [tx, tx],
          gasUsed: 1,
          logsBloom: '0x',
        }
      },
    })
    project = { id: projectId, rpc, adjustCountHash: 'adjust' }
    projects.set(projectId, project)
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
  })
  async function compute() {
    const { id } = await api.startUopsBackfill(range)
    const worker = runner()
    await worker.run()
    await worker.run()
    return { id }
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
    await expect(
      api.startUopsBackfill({ ...range, projectId: 'starknet' }),
    ).toBeRejectedWith(/EVM RPC/)
    await expect(
      api.startUopsBackfill({ ...range, lastDay: lastDay + UnixTime.DAY }),
    ).toBeRejectedWith(/closed/)
    await expect(
      api.startUopsBackfill({
        ...range,
        firstDay: lastDay - 30 * UnixTime.DAY,
      }),
    ).toBeRejectedWith(/30 days/)
    await db.indexerState.updateSafeHeight(indexerId, 13)
    await expect(api.startUopsBackfill(range)).toBeRejectedWith(/safely/)
  })
  it('serializes competing starts and rejects overlaps with computed days', async () => {
    const results = await Promise.allSettled([
      api.startUopsBackfill(range),
      api.startUopsBackfill(range),
    ])
    expect(results.filter((r) => r.status === 'fulfilled').length).toEqual(1)
    await runner().run()
    await runner().run()
    await expect(
      api.startUopsBackfill({ ...range, firstDay: lastDay }),
    ).toBeRejectedWith(/overlap/)
  })
  it('checks neighbours beyond the range and skips null UOPS', async () => {
    await db.activity.upsertMany([{ ...activities[1], start: 13 }])
    const { id } = await api.startUopsBackfill({ ...range, lastDay: firstDay })
    expect((await api.uopsBackfill({ id })).days[0].note ?? '').toMatchRegex(
      /contiguous/,
    )
    await api.cancelUopsBackfill({ id })
    await db.activity.upsertMany([{ ...activities[1], uopsCount: null }])
    expect((await api.previewUopsBackfill(range)).skipped).toEqual(1)
  })
  it('resumes saved sums and parent hash on another worker after yielding', async () => {
    const { id } = await api.startUopsBackfill(range)
    onBlock = async (n) => {
      if (n === 10) limit.queueLength = 1
    }
    await runner().run()
    const saved = await api.uopsBackfill({ id })
    expect(saved.days[0].nextBlock).toEqual(11)
    expect(saved.days[0].hours[0].uopsCount).toEqual(1)
    expect(saved.job.waitingSince).not.toEqual(null)
    await runner().run()
    expect((await api.uopsBackfill({ id })).job.waitingSince).toEqual(
      saved.job.waitingSince,
    )
    limit.queueLength = 0
    await runner().run()
    expect(calls).toEqual([10, 11])
    expect((await api.uopsBackfill({ id })).days[0].uopsCount).toEqual(2)
  })
  it('replays a chunk lost before commit without double counting', async () => {
    const { id } = await api.startUopsBackfill(range)
    await expect(
      db.transaction(async () => {
        await runner().run()
        throw new Error('crash')
      }),
    ).toBeRejectedWith('crash')
    await runner().run()
    expect(calls).toEqual([10, 11, 10, 11])
    expect((await api.uopsBackfill({ id })).days[0].count).toEqual(2)
  })
  it('yields to the next tick when a quarter of the effective rate permits only one call per minute', async () => {
    limit.effectiveCallsPerMinute = 4
    const { id } = await api.startUopsBackfill(range)
    const worker = runner()
    await worker.run()
    await worker.run()
    expect(calls).toEqual([10])
    expect((await api.uopsBackfill({ id })).job.waitingReason).toEqual(
      'Pacing RPC requests',
    )
  })
  it('sends nothing behind the live indexer or a queued caller', async () => {
    const { id } = await api.startUopsBackfill(range)
    await db.syncMetadata.updateSyncedUntil(
      'activity',
      [projectId],
      lastDay,
      13,
    )
    await runner().run()
    expect(
      (await api.uopsBackfill({ id })).job.waitingReason ?? '',
    ).toMatchRegex(/indexer/)
    await db.syncMetadata.updateSyncedUntil(
      'activity',
      [projectId],
      lastDay,
      14,
    )
    limit.queueLength = 1
    await runner().run()
    expect(
      (await api.uopsBackfill({ id })).job.waitingReason ?? '',
    ).toMatchRegex(/queue/)
    expect(calls).toEqual([])
  })
  it('accepts just one checkpoint from two workers that fetched the same block', async () => {
    const { id } = await api.startUopsBackfill(range)
    onBlock = async () => {
      if (calls.length === 1) await runner().run()
      limit.queueLength = 1
    }
    await runner().run()
    expect(calls).toEqual([10, 10])
    expect((await api.uopsBackfill({ id })).days[0].count).toEqual(1)
  })
  for (const restart of [false, true]) {
    it(`discards in-flight sums after ${restart ? 'Restart' : 'Cancel'}`, async () => {
      const { id } = await api.startUopsBackfill(range)
      onBlock = async (n) => {
        if (n !== 10) return
        if (restart) {
          projects.set(projectId, { ...project, adjustCountHash: 'new' })
          const fresh = await api.restartUopsBackfill({ id })
          expect(fresh.id).not.toEqual(id)
          expect((await api.uopsBackfill({ id: fresh.id })).job.status).toEqual(
            'queued',
          )
        } else await api.cancelUopsBackfill({ id })
      }
      await runner().run()
      const old = await api.uopsBackfill({ id })
      expect(old.job.status).toEqual('cancelled')
      expect(old.days[0].nextBlock).toEqual(10)
    })
  }
  it('makes a rules mismatch visible without a runner writing anything', async () => {
    const { id } = await api.startUopsBackfill(range)
    const old = await db.uopsBackfill.getById(id)
    projects.set(projectId, { ...project, adjustCountHash: 'new' })
    await runner(projects.get(projectId)).run()
    expect(await db.uopsBackfill.getById(id)).toEqual(old)
    expect(
      (await api.uopsBackfills()).jobs[0].waitingReason ?? '',
    ).toMatchRegex(/rules/)
    expect(calls).toEqual([])
  })
  it('pauses on a step down and waits for explicit resume', async () => {
    const { id } = await api.startUopsBackfill(range)
    onBlock = async () => {
      limit.effectiveCallsPerMinute = 500000
    }
    const worker = runner()
    await worker.run()
    expect((await api.uopsBackfill({ id })).job.status).toEqual('paused')
    await runner().run()
    expect(calls).toEqual([10])
    await api.resumeUopsBackfill({ id })
    await worker.run()
    expect(calls).toEqual([10, 11])
  })
  it('fails with the RPC error and restarts in a new row', async () => {
    const { id } = await api.startUopsBackfill(range)
    onBlock = async () => {
      throw new Error('Archive unavailable')
    }
    await runner().run()
    expect((await api.uopsBackfill({ id })).job.error ?? '').toMatchRegex(
      /Archive unavailable/,
    )
    await api.restartUopsBackfill({ id })
    expect((await api.uopsBackfill({ id })).job.status).toEqual('failed')
  })
  it('skips broken parents across checkpoints and timestamps outside the day', async () => {
    const { id } = await api.startUopsBackfill(range)
    onBlock = async (n) => {
      if (n === 10) limit.queueLength = 1
    }
    await runner().run()
    limit.queueLength = 0
    parent = () => 'wrong'
    await runner().run()
    timestamp = () => firstDay
    await runner().run()
    const { days } = await api.uopsBackfill({ id })
    expect(days.map((d) => d.status)).toEqual(['skipped', 'skipped'])
    expect(days[0].note ?? '').toMatchRegex(/parent/)
    expect(days[1].note ?? '').toMatchRegex(/UTC/)
  })
  it('only publishes days with matching daily and hourly transactions', async () => {
    await db.hourlyActivity.addMany([{ ...hours[0], count: 1, uopsCount: 0 }])
    const job = await compute()
    expect((await api.uopsBackfill(job)).days[0].note ?? '').toMatchRegex(
      /Hourly/,
    )
    await api.applyUopsBackfill(job)
    expect((await published()).days.map((d) => d.uopsCount)).toEqual([3, 2])
  })
  it('skips a day with a changed transaction count', async () => {
    await db.activity.upsertMany([{ ...activities[0], count: 9 }])
    expect(
      (await api.uopsBackfill(await compute())).days[0].note ?? '',
    ).toMatchRegex(/Daily/)
  })
  it('stages and flags decreases until review, applies and restores only UOPS', async () => {
    const before = await published()
    const job = await compute()
    expect(await published()).toEqual(before)
    const detail = await api.uopsBackfill(job)
    expect(detail.days[0].note ?? '').toMatchRegex(/Below previous/)
    expect(detail.job.createdBy).toEqual(email)
    expect(detail.job.commitSha).toEqual('sha')
    expect(coverage.take()).toEqual({ counted: [], unread: [] })
    await api.applyUopsBackfill(job)
    expect((await api.uopsBackfill(job)).job.appliedBy).toEqual(email)
    expect(await published()).toEqual({
      days: activities.map((d) => ({ ...d, uopsCount: 2 })),
      hours: hours.map((h) => ({ ...h, uopsCount: 1 })),
    })
    await api.revertUopsBackfill(job)
    expect(await published()).toEqual(before)
    expect((await api.uopsBackfill(job)).job.status).toEqual('reverted')
  })
  for (const change of [
    'day',
    'hour',
    'missing',
    'height',
    'rules',
    'adjustment',
  ]) {
    it(`rolls back Apply and marks stale on changed ${change}`, async () => {
      const job = await compute()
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
        case 'rules': {
          // Model a previously deployed ruleset by creating a job with its hash.
          const old = await db.uopsBackfill.getById(job.id)
          const days = await db.uopsBackfillDay.getByBackfillId(job.id)
          await db.uopsBackfill.deleteAll()
          const { id, createdBy, commitSha, note, adjustCountHash } = old
          await db.uopsBackfill.insert({
            ...range,
            id,
            createdBy,
            commitSha,
            note,
            adjustCountHash,
            rulesHash: 'old',
          })
          await db.uopsBackfillDay.insertMany(days)
          await db.uopsBackfill.update(id, 'queued', { status: 'computed' })
          break
        }
        case 'adjustment':
          projects.set(projectId, { ...project, adjustCountHash: 'new' })
          break
      }
      const before = await published()
      await expect(api.applyUopsBackfill(job)).toBeRejectedWith(
        /changed|removed|safe/,
      )
      expect(await published()).toEqual(before)
      expect((await api.uopsBackfill(job)).job.status).toEqual('stale')
    })
  }
  it('skips pruned hours in both directions', async () => {
    const job = await compute()
    await db.hourlyActivity.deleteByProjectIdUntil(projectId, lastDay)
    await api.applyUopsBackfill(job)
    expect((await published()).hours.length).toEqual(2)
    await db.hourlyActivity.deleteAll()
    await api.revertUopsBackfill(job)
    expect(await published()).toEqual({ days: activities, hours: [] })
  })
  it('refuses to revert over an intervening edit', async () => {
    const job = await compute()
    await api.applyUopsBackfill(job)
    await db.hourlyActivity.updateUopsCount(projectId, lastDay, 8)
    const before = await published()
    await expect(api.revertUopsBackfill(job)).toBeRejectedWith(/changed/)
    expect(await published()).toEqual(before)
    expect((await api.uopsBackfill(job)).job.status).toEqual('stale')
  })
})
