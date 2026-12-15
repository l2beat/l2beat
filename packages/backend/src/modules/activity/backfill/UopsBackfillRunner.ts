import { setTimeout as delay } from 'node:timers/promises'
import type { Logger } from '@l2beat/backend-tools'
import type {
  Database,
  UopsBackfillDayRecord,
  UopsBackfillRecord,
} from '@l2beat/database'
import { assert, UnixTime } from '@l2beat/shared-pure'
import { toActivityBlock } from '../../../providers/ActivityBlockProviders'
import { withCoreFeatureRpcMetricsContext } from '../../../tools/coreFeatureRpcMetrics'
import { TimeLoop } from '../../../tools/TimeLoop'
import type { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import { RpcUopsAnalyzer } from '../services/uops/RpcUopsAnalyzer'
import { applyUopsBackfill } from './applyUopsBackfill'
import {
  type BackfillProject,
  RATE_SHARE,
  sameRules,
  startUopsBackfill,
} from './planUopsBackfill'
import type { UopsBackfillNotifier } from './UopsBackfillNotifier'
import type { UopsBackfillRequest } from './uopsBackfills'

const THROTTLED = 'Provider throttled. Retrying in five minutes.'
const CHUNK_SIZE = 25

export class UopsBackfillRunner extends TimeLoop {
  private readonly analyzer = new RpcUopsAnalyzer()
  private nextPoll = 0
  private index = 0
  private nextCall = 0
  private previousRate?: { id: string; rate: number }

  constructor(
    private readonly db: Database,
    private readonly project: BackfillProject,
    private readonly counter: BlockTxsCountService,
    protected logger: Logger,
    private readonly requests: readonly UopsBackfillRequest[],
    private readonly commitSha: string,
    private readonly notifier: UopsBackfillNotifier,
  ) {
    super({ intervalMs: 1000 })
    this.logger = logger.for(this).tag({
      feature: 'activity',
      module: 'uops-backfill',
      project: project.id,
    })
  }

  async run() {
    if (Date.now() < this.nextPoll) return
    const request = this.requests[this.index]
    if (!request) {
      this.pause()
      return
    }
    try {
      await this.processRequest(request)
    } catch (error) {
      this.nextPoll = Date.now() + 60000
      this.logger.error('Backfill failed', error, { id: request.id })
      await this.notifier.alert(
        request,
        'error',
        'Could not plan or publish. Check the backend logs.',
      )
    }
  }

  private async processRequest(request: UopsBackfillRequest) {
    const job =
      (await this.db.uopsBackfill.findById(request.id)) ??
      (await startUopsBackfill(this.db, this.project, request, this.commitSha))
    if (!job) {
      this.nextPoll = Date.now() + 60000
      if (UnixTime.now() > request.lastDay + UnixTime.DAY + UnixTime.HOUR) {
        await this.notifier.alert(
          request,
          'not-ready',
          'Waiting for closed activity data and a safe indexer height.',
        )
      }
      return
    }
    assert(
      job.projectId === this.project.id &&
        job.projectId === request.projectId &&
        job.firstDay === request.firstDay &&
        job.lastDay === request.lastDay &&
        job.allowDecrease === (request.allowDecrease ?? false),
      'Reused backfill ID with a different scope',
    )
    if (job.status !== 'running' && job.status !== 'computed') {
      if (job.status === 'failed' || job.status === 'stale') {
        await this.notifier.alert(
          request,
          job.status,
          job.status === 'stale'
            ? `Publication stopped. ${job.error}`
            : 'Job failed. Check the saved job and backend logs.',
        )
      } else if (job.status === 'applied') {
        const days = await this.db.uopsBackfillDay.getByBackfillId(job.id)
        const skipped = days.filter((d) => d.status === 'skipped')
        if (skipped.length)
          await this.notifier.alert(
            request,
            'skipped',
            skipped
              .map((d) => `${UnixTime.toYYYYMMDD(d.day)} skipped — ${d.note}`)
              .join('\n'),
          )
      }
      this.index++
      return
    }
    if (!sameRules(job, this.project)) {
      this.nextPoll = Date.now() + 60000
      await this.notifier.alert(
        request,
        'waiting',
        'Waiting for matching counting rules and project adjustment. Cancel and use a new ID to restart under changed rules.',
      )
      return
    }
    if (job.status === 'computed') {
      await applyUopsBackfill(this.db, job.id, this.project)
      return
    }
    if (
      job.waitingReason === THROTTLED &&
      job.waitingSince &&
      Date.now() - job.waitingSince.getTime() < 5 * 60_000
    )
      return
    if (
      job.waitingSince &&
      Date.now() - job.waitingSince.getTime() >= 60 * 60_000
    ) {
      await this.notifier.alert(
        request,
        'delayed',
        `Waiting for an hour. ${job.waitingReason}`,
      )
    }
    await this.advance(job)
  }

  private async advance(job: UopsBackfillRecord) {
    const days = await this.db.uopsBackfillDay.getByBackfillId(job.id)
    const index = days.findIndex((day) => day.status === 'pending')
    const day = days[index]
    if (!day) {
      // All days were skipped during planning, or the last block hit a rate limit.
      await this.db.uopsBackfill.update(job.id, 'running', {
        ...finish(days),
        waitingReason: null,
        waitingSince: null,
      })
      return
    }
    const previous = days[index - 1]
    const parent =
      previous &&
      previous.end + 1 === day.start &&
      previous.nextBlock === day.start
        ? previous.lastHash
        : null
    const expected = day.nextBlock
    const result = await this.recount(job, day, parent)
    // A saturated chain can stay busy for hours. Don't rewrite an unchanged
    // checkpoint (including its JSON snapshot) on every poll.
    if (
      result.wait &&
      result.wait !== THROTTLED &&
      result.wait === job.waitingReason &&
      day.nextBlock === expected
    )
      return
    const finished =
      day.status !== 'pending' && !days.some((d) => d.status === 'pending')
    await this.db.transaction(async () => {
      const current = await this.db.uopsBackfill.getById(job.id, true)
      if (current.status !== 'running') return
      if (!(await this.db.uopsBackfillDay.checkpoint(day, expected))) return
      const waitingReason = result.wait ?? null
      const waitingSince =
        waitingReason !== THROTTLED && waitingReason === current.waitingReason
          ? current.waitingSince
          : waitingReason
            ? new Date()
            : null
      const outcome = result.error
        ? { status: 'failed' as const, error: result.error }
        : finished && !result.wait
          ? finish(days)
          : { status: 'running' as const }
      await this.db.uopsBackfill.update(job.id, 'running', {
        ...outcome,
        waitingReason,
        waitingSince,
      })
      if (outcome.status !== 'running')
        this.logger.info('Recount stopped', {
          id: job.id,
          status: outcome.status,
          block: day.nextBlock,
        })
    })
  }

  private async recount(
    job: UopsBackfillRecord,
    day: UopsBackfillDayRecord,
    parent: string | null,
  ): Promise<{ wait?: string; error?: string }> {
    const { rpc, id } = this.project
    const pause = () => {
      this.previousRate = undefined
      return { wait: THROTTLED }
    }
    const deadline = Date.now() + 10000
    for (let i = 0; i < CHUNK_SIZE; i++) {
      // Yield long pacing gaps to the next tick. Short gaps between calls
      // in one chunk are the only waits inside the loop.
      if (this.nextCall > Date.now() + 1000)
        return { wait: 'Pacing RPC requests' }
      if (this.nextCall > deadline) break
      if (this.nextCall > Date.now()) await delay(this.nextCall - Date.now())
      const sync = await this.db.syncMetadata.getByFeatureAndId('activity', id)
      const limit = rpc.getRateLimit()
      if (!limit || limit.effectiveCallsPerMinute <= 0)
        return { wait: 'RPC rate limit unavailable' }
      const rate = limit.effectiveCallsPerMinute
      if (this.previousRate?.id === job.id && rate < this.previousRate.rate)
        return pause()
      this.previousRate = { id: job.id, rate }
      if (
        sync?.blockTarget == null ||
        sync.blockSyncedUntil === null ||
        sync.blockSyncedUntil < sync.blockTarget
      )
        return { wait: 'Activity indexer behind target' }
      if (limit.queueLength > 0) return { wait: 'RPC queue busy' }
      this.nextCall = Date.now() + Math.ceil(60000 / (rate * RATE_SHARE))
      try {
        const block = await withCoreFeatureRpcMetricsContext(
          'activity.backfill',
          { chain: rpc.chain, mode: 'block' },
          () => rpc.getBlockWithTransactions(day.nextBlock),
        )
        const previous = day.lastHash ?? parent
        if (block.number !== day.nextBlock)
          return skip(day, 'Unexpected block number')
        if (UnixTime.toStartOf(block.timestamp, 'day') !== day.day)
          return skip(day, 'Block outside UTC day')
        if (previous !== null && previous !== block.parentHash)
          return skip(day, 'Broken parent hash')
        const counted = this.counter.adjust(
          toActivityBlock(block, this.analyzer),
        )
        assert(counted.uopsCount !== null, 'Missing UOPS')
        day.count += counted.txsCount
        day.uopsCount += counted.uopsCount
        const hour = day.hours.find(
          (h) => h.timestamp === UnixTime.toStartOf(block.timestamp, 'hour'),
        )
        if (hour) {
          hour.count += counted.txsCount
          hour.uopsCount += counted.uopsCount
        }
        day.lastHash = block.hash
        day.nextBlock++
      } catch (error) {
        if ((rpc.getRateLimit()?.effectiveCallsPerMinute ?? rate) < rate)
          return pause()
        this.logger.error('Recount failed', error, {
          id: job.id,
          block: day.nextBlock,
        })
        return {
          error: `Block ${day.nextBlock}: ${error instanceof Error ? error.message : 'RPC request failed'}`,
        }
      }
      if (day.nextBlock > day.end) checkCounts(day, job.allowDecrease)
      if ((rpc.getRateLimit()?.effectiveCallsPerMinute ?? rate) < rate)
        return pause()
      if (day.status !== 'pending' || Date.now() >= deadline) break
    }
    return {}
  }
}

function skip(day: UopsBackfillDayRecord, reason: string) {
  day.status = 'skipped'
  day.note = reason
  return {}
}

function checkCounts(day: UopsBackfillDayRecord, allowDecrease: boolean) {
  if (day.count !== day.storedCount)
    return skip(day, 'Daily transaction count differs')
  if (day.hours.some((h) => h.count !== h.storedCount))
    return skip(day, 'Hourly transaction count differs')
  if (day.uopsCount < day.count || day.hours.some((h) => h.uopsCount < h.count))
    return skip(day, 'Below transaction count')
  if (
    !allowDecrease &&
    (day.uopsCount < (day.storedUopsCount ?? 0) ||
      day.hours.some((h) => h.uopsCount < (h.storedUopsCount ?? 0)))
  )
    return skip(day, 'Unexpected decrease in UOPS')
  day.status = 'passed'
}

function finish(days: UopsBackfillDayRecord[]) {
  return days.some((day) => day.status === 'passed')
    ? { status: 'computed' as const, computedAt: new Date() }
    : { status: 'failed' as const, error: 'No days passed validation' }
}
