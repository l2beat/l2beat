import type { Logger } from '@l2beat/backend-tools'
import { type LivePrivacyEventRecord, LivePrivacyFlows } from '@l2beat/database'
import { assert, UnixTime, unique } from '@l2beat/shared-pure'
import { TimeLoop } from '../../../tools/TimeLoop'
import type { Configuration } from '../../../tools/uif/multi/types'
import type { PrivacyFlowIndexerConfig } from '../types'
import {
  getPrivacyFlowTokenAmount,
  getPrivacyFlowValueUsd,
} from '../utils/extractPrivacyFlows'
import { checkHourlyFlows, HourlyFlowMismatch } from './checkHourlyFlows'
import {
  HOURS_READ,
  type LivePrivacyIndexer,
  PrivacyCheckpointChanged,
} from './LivePrivacyIndexer'

type Flow = LivePrivacyEventRecord & {
  configuration: Configuration<PrivacyFlowIndexerConfig>
}
type GetPrice = (priceId: string, hour: UnixTime) => number

// Keep every flow in the hourly overlap, then at least 50 per project and direction.
const RECENT_LIMIT = 50
const RECENT_WHOLE_HOURS = 2

/** Page projection. Pricing can change on an unchanged block, and a missing
 * price must never hold back the event indexer. Keep the existing alert name. */
export class LivePrivacyFlowsLoop extends TimeLoop {
  constructor(
    private readonly indexer: LivePrivacyIndexer,
    protected logger: Logger,
  ) {
    super({ intervalMs: 12_000 })
    this.logger = logger.for(this)
  }

  async run() {
    try {
      await this.project()
    } catch (error) {
      if (!(error instanceof PrivacyCheckpointChanged)) throw error
      // An append can fill gaps in earlier blocks. Retry once with fresh rows.
      await this.project()
    }
  }

  private async project() {
    if (!this.indexer.safeHeight) return
    const { db, configurations } = this.indexer
    const head = this.indexer.current()
    // Capture the publication before reading any facts it might disagree with.
    const published = await db.appState.findByKey('livePrivacyFlows')
    const checkpoint = await this.indexer.checkpoint()
    if (!checkpoint || checkpoint.number > this.indexer.safeHeight) return
    const hour = UnixTime.toStartOf(UnixTime.now(), 'hour')
    const from = hour - HOURS_READ * UnixTime.HOUR
    if (checkpoint.timestamp < from || checkpoint.windowFrom > from) return
    const recentFrom = hour - RECENT_WHOLE_HOURS * UnixTime.HOUR
    const rows = await db.livePrivacy.events(from, checkpoint.number)
    const byId = new Map(configurations.map((c) => [c.id, c]))
    const flows = rows.map((row) => {
      const configuration = byId.get(row.configurationId)
      assert(configuration, 'Unknown privacy flow configuration')
      return { ...row, configuration }
    })

    try {
      await checkHourlyFlows(
        db,
        configurations,
        rows,
        from,
        Math.min(hour, checkpoint.timestamp + 1),
      )
    } catch (error) {
      if (error instanceof HourlyFlowMismatch && published) {
        // A same-branch append can advance the cursor during validation.
        // Remove only the publication we saw before the comparison.
        try {
          const previous = LivePrivacyFlows.parse(JSON.parse(published.value))
          if (error.firstBlock <= previous.head.number) {
            await this.indexer.removeDisputedSnapshot(head, published.value)
          }
        } catch (cleanupError) {
          this.logger.error(
            'Failed to remove disputed live flows',
            cleanupError,
          )
        }
      }
      throw error
    }
    const getPrice = await this.getPriceLookup(flows)
    const snapshot: LivePrivacyFlows = {
      from,
      head: { number: checkpoint.number, timestamp: checkpoint.timestamp },
      projectIds: unique(configurations.map((c) => c.properties.projectId)),
      hours: sumPerHour(flows, getPrice),
      recent: getRecent(flows, getPrice, recentFrom),
      recentFrom,
    }
    const value = JSON.stringify(snapshot)
    await this.indexer.commit(head, checkpoint, async () => {
      const previous = await db.appState.findByKey('livePrivacyFlows')
      if (previous?.value === value) return
      await db.appState.insert({
        key: 'livePrivacyFlows',
        value,
        updatedBy: LivePrivacyFlowsLoop.name,
      })
      this.logger.info('Stored live flows', {
        head: checkpoint.number,
        delaySeconds: UnixTime.now() - checkpoint.timestamp,
      })
    })
  }

  /**
   * The hourly indexer values a flow at the price of the hour it happened in.
   * The newest hours have no price yet, so they take the last one there is.
   */
  private async getPriceLookup(flows: Flow[]): Promise<GetPrice> {
    const now = UnixTime.now()
    const prices =
      await this.indexer.db.privacyPrice.getPricesByPriceIdsInRange(
        unique(flows.map((flow) => flow.configuration.properties.priceId)),
        now - (HOURS_READ + 1) * UnixTime.HOUR,
        now,
      )
    return (priceId, hour) => {
      const price = prices
        .filter((p) => p.priceId === priceId && p.timestamp <= hour)
        .at(-1)
      assert(price, `Missing price for ${priceId} at ${hour}`)
      return price.priceUsd
    }
  }
}

function sumPerHour(
  flows: Flow[],
  getPrice: GetPrice,
): LivePrivacyFlows['hours'] {
  const sums = new Map<string, LivePrivacyFlows['hours'][number]>()
  for (const flow of flows) {
    const { projectId, priceId, direction } = flow.configuration.properties
    const hour = UnixTime.toStartOf(flow.timestamp, 'hour')
    const key = `${projectId}:${priceId}:${hour}`
    const sum = sums.get(key) ?? {
      projectId,
      priceId,
      hour,
      depositsUsd: 0,
      depositsCount: 0,
      withdrawalsUsd: 0,
      withdrawalsCount: 0,
    }
    const valueUsd = getPrivacyFlowValueUsd(flow, getPrice(priceId, hour))
    if (direction === 'deposit') {
      sum.depositsUsd += valueUsd
      sum.depositsCount += flow.count
    } else {
      sum.withdrawalsUsd += valueUsd
      sum.withdrawalsCount += flow.count
    }
    sums.set(key, sum)
  }
  return [...sums.values()]
}

function getRecent(
  flows: Flow[],
  getPrice: GetPrice,
  /** Keeps every flow from here on */
  wholeFrom: UnixTime,
): LivePrivacyFlows['recent'] {
  const kept = new Map<string, number>()
  return [...flows]
    .sort((a, b) => b.blockNumber - a.blockNumber || b.logIndex - a.logIndex)
    .filter((flow) => {
      const { projectId, direction } = flow.configuration.properties
      const key = `${projectId}:${direction}`
      const count = (kept.get(key) ?? 0) + 1
      kept.set(key, count)
      return count <= RECENT_LIMIT || flow.timestamp >= wholeFrom
    })
    .map((flow) => {
      const { projectId, bucketId, direction, priceId } =
        flow.configuration.properties
      const hour = UnixTime.toStartOf(flow.timestamp, 'hour')
      return {
        projectId,
        bucketId,
        direction,
        timestamp: flow.timestamp,
        txHash: flow.txHash,
        logIndex: flow.logIndex,
        amount: getPrivacyFlowTokenAmount(flow),
        valueUsd: getPrivacyFlowValueUsd(flow, getPrice(priceId, hour)),
      }
    })
}
