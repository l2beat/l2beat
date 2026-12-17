import { setTimeout as delay } from 'node:timers/promises'
import type {
  ActivityRecord,
  Database,
  HourlyActivityRecord,
} from '@l2beat/database'
import type { IRpcClient } from '@l2beat/shared'
import { assert, type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { toActivityBlock } from '../../../providers/ActivityBlockProviders'
import { withCoreFeatureRpcMetricsContext } from '../../../tools/coreFeatureRpcMetrics'
import type { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import { RpcUopsAnalyzer } from '../services/uops/RpcUopsAnalyzer'

const RATE_SHARE = 0.25
export class UopsRecount {
  // Historical blocks must not feed the live coverage observer.
  private readonly analyzer = new RpcUopsAnalyzer()
  private nextCall = 0
  private previousRate = 0
  constructor(
    private readonly db: Database,
    private readonly projectId: ProjectId,
    private readonly rpc: IRpcClient,
    private readonly counter: BlockTxsCountService,
  ) {}

  async run(
    row: ActivityRecord,
    rows: ActivityRecord[],
    retained: HourlyActivityRecord[],
    allowDecrease: boolean,
  ) {
    const day = row.timestamp
    const before = rows.find((r) => r.timestamp === day - UnixTime.DAY)
    const after = rows.find((r) => r.timestamp === day + UnixTime.DAY)
    if (row.uopsCount === null) return 'No stored UOPS count'
    if (
      row.end < row.start ||
      (before && before.end + 1 !== row.start) ||
      (after && after.start !== row.end + 1)
    )
      return 'Non-contiguous block range'
    const hours = new Map(
      retained.map((h) => [h.timestamp, { count: 0, uopsCount: 0 }]),
    )
    let count = 0
    let uopsCount = 0
    let previous: string | undefined
    for (let n = row.start; n <= row.end; n++) {
      await this.waitForCapacity()
      const block = await withCoreFeatureRpcMetricsContext(
        'activity.backfill',
        { chain: this.rpc.chain, mode: 'block' },
        () => this.rpc.getBlockWithTransactions(n),
      )
      if (block.number !== n) return 'Unexpected block number'
      if (UnixTime.toStartOf(block.timestamp, 'day') !== day)
        return 'Block outside UTC day'
      if (previous !== undefined && previous !== block.parentHash)
        return 'Broken parent hash'
      previous = block.hash
      const counted = this.counter.adjust(toActivityBlock(block, this.analyzer))
      assert(counted.uopsCount !== null, 'Missing UOPS')
      count += counted.txsCount
      uopsCount += counted.uopsCount
      const hour = hours.get(UnixTime.toStartOf(block.timestamp, 'hour'))
      if (hour) {
        hour.count += counted.txsCount
        hour.uopsCount += counted.uopsCount
      }
    }
    if (count !== row.count) return 'Daily transaction count differs'
    if (uopsCount < count) return 'Below transaction count'
    if (!allowDecrease && uopsCount < row.uopsCount)
      return 'Unexpected decrease in UOPS'
    for (const original of retained) {
      const hour = hours.get(original.timestamp)
      if (!hour || hour.count !== original.count)
        return 'Hourly transaction count differs'
      if (hour.uopsCount < hour.count) return 'Below hourly transaction count'
      if (!allowDecrease && hour.uopsCount < (original.uopsCount ?? 0))
        return 'Unexpected hourly decrease in UOPS'
    }
    return { uopsCount, hours }
  }

  private async waitForCapacity() {
    while (true) {
      if (this.nextCall > Date.now()) await delay(this.nextCall - Date.now())
      const sync = await this.db.syncMetadata.getByFeatureAndId(
        'activity',
        this.projectId,
      )
      const limit = this.rpc.getRateLimit()
      assert(
        limit && limit.effectiveCallsPerMinute > 0,
        'RPC rate limit unavailable',
      )
      const rate = limit.effectiveCallsPerMinute
      if (rate < this.previousRate) {
        this.previousRate = rate
        await delay(5 * 60_000)
        continue
      }
      if (
        limit.queueLength > 0 ||
        sync?.blockTarget == null ||
        sync.blockSyncedUntil === null ||
        sync.blockSyncedUntil < sync.blockTarget
      ) {
        await delay(1000)
        continue
      }
      this.previousRate = rate
      this.nextCall = Date.now() + Math.ceil(60000 / (rate * RATE_SHARE))
      return
    }
  }
}
