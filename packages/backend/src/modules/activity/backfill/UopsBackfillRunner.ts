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
import { type BackfillProject, RATE_SHARE, sameRules } from './planUopsBackfill'

const THROTTLED =
  'Provider throttling reduced the RPC rate. Resume after checking RPC metrics.'
const CHUNK_SIZE = 25

export class UopsBackfillRunner extends TimeLoop {
  private readonly analyzer = new RpcUopsAnalyzer()
  private nextPoll = 0
  private nextCall = 0
  private previousRate?: { id: string; rate: number }

  constructor(
    private readonly db: Database,
    private readonly project: BackfillProject,
    private readonly counter: BlockTxsCountService,
    protected logger: Logger,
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
    const job = await this.db.uopsBackfill.findRunnable(this.project.id)
    if (!job || !sameRules(job, this.project)) {
      this.nextPoll = Date.now() + 15000
      return
    }
    if (job.status === 'queued') {
      if (
        !(await this.db.uopsBackfill.update(job.id, 'queued', {
          status: 'running',
          startedAt: new Date(),
        }))
      )
        return
      this.logger.info('Started recount', { id: job.id })
    }
    const days = await this.db.uopsBackfillDay.getByBackfillId(job.id)
    const index = days.findIndex((day) => day.status === 'pending')
    const day = days[index]
    if (!day) {
      // All days were skipped during planning, or the last block paused the job.
      await this.db.uopsBackfill.update(job.id, 'running', {
        status: 'computed',
        computedAt: new Date(),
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
      !result.pause &&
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
        waitingReason === current.waitingReason
          ? current.waitingSince
          : waitingReason
            ? new Date()
            : null
      const status = result.error
        ? 'failed'
        : result.pause
          ? 'paused'
          : finished
            ? 'computed'
            : 'running'
      await this.db.uopsBackfill.update(job.id, 'running', {
        status,
        waitingReason,
        waitingSince,
        error: result.error ?? null,
        computedAt: status === 'computed' ? new Date() : null,
      })
      if (status !== 'running')
        this.logger.info('Recount stopped', {
          id: job.id,
          status,
          block: day.nextBlock,
        })
    })
  }

  private async recount(
    job: UopsBackfillRecord,
    day: UopsBackfillDayRecord,
    parent: string | null,
  ): Promise<{ wait?: string; pause?: boolean; error?: string }> {
    const { rpc, id } = this.project
    const pause = () => {
      this.previousRate = undefined
      return { wait: THROTTLED, pause: true }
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
      if (day.nextBlock > day.end) checkCounts(day)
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

function checkCounts(day: UopsBackfillDayRecord) {
  if (day.count !== day.storedCount)
    return skip(day, 'Daily transaction count differs')
  if (day.hours.some((h) => h.count !== h.storedCount))
    return skip(day, 'Hourly transaction count differs')
  day.status = 'passed'
  const flags = []
  if (day.uopsCount < (day.storedUopsCount ?? 0))
    flags.push('Below previous UOPS')
  if (day.uopsCount < day.count) flags.push('Below transaction count')
  day.note = flags.join(', ') || null
}
