import type {
  ActivityRecord,
  Database,
  HourlyActivityRecord,
} from '@l2beat/database'
import { hashJson, type IRpcClient } from '@l2beat/shared'
import { assert, type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { toActivityBlock } from '../../../providers/ActivityBlockProviders'
import { withCoreFeatureRpcMetricsContext } from '../../../tools/coreFeatureRpcMetrics'
import type { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import { RpcUopsAnalyzer } from '../services/uops/RpcUopsAnalyzer'
import type { RpcShare } from './RpcShare'

/** A restart repeats at most this many blocks of the day it interrupted. */
const CHECKPOINT_BLOCKS = 100

interface Dependencies {
  db: Database
  projectId: ProjectId
  rpc: IRpcClient
  counter: BlockTxsCountService
  share: RpcShare
  /** Changes with the counting rules and the project's count adjustment */
  rulesHash: string
}

interface Tally {
  count: number
  uopsCount: number
}

/** The counts of the blocks read so far and what the next one must link to */
interface Progress extends Tally {
  previous: string | undefined
  hours: [timestamp: number, tally: Tally][]
}

export class UopsRecount {
  // Historical blocks must not feed the live coverage observer.
  private readonly analyzer = new RpcUopsAnalyzer()

  constructor(private readonly $: Dependencies) {}

  /**
   * The day's recounted UOPS with every hour of it, or the reason nothing can
   * be published for it. The hours still stored are checked by `checkHours`.
   */
  async run(
    row: ActivityRecord,
    rows: ActivityRecord[],
    allowDecrease: boolean,
  ) {
    const { db, projectId, rpc, counter, share } = this.$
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

    // Progress counts only for the same blocks, published row and rules.
    const key = hashJson([
      this.$.rulesHash,
      day,
      row.start,
      row.end,
      row.count,
      row.uopsCount,
    ])
    const checkpoint =
      await db.uopsBackfillCheckpoint.findByProjectId(projectId)
    const resumed = checkpoint?.key === key
    const first = resumed ? checkpoint.nextBlock : row.start
    const progress: Progress = resumed
      ? JSON.parse(checkpoint.state)
      : { previous: undefined, count: 0, uopsCount: 0, hours: [] }
    let { previous, count, uopsCount } = progress
    const hours = new Map(progress.hours)

    // One block per request, the unit the rate limit counts. The client
    // sends full blocks one by one whether or not they are asked for together.
    for (let n = first; n <= row.end; n++) {
      await share.take()
      const block = await withCoreFeatureRpcMetricsContext(
        'activity.backfill',
        { chain: rpc.chain, mode: 'block' },
        () => rpc.getBlockWithTransactions(n),
      )
      if (block.number !== n) return 'Unexpected block number'
      if (UnixTime.toStartOf(block.timestamp, 'day') !== day)
        return 'Block outside UTC day'
      if (previous !== undefined && previous !== block.parentHash) {
        if (resumed && n === first) {
          // The chain changed under the checkpoint. Skipping the day for
          // that would be final, so the next attempt starts it over.
          await db.uopsBackfillCheckpoint.deleteUpTo(projectId, row.end)
          throw new Error('Checkpoint does not link to the chain')
        }
        return 'Broken parent hash'
      }
      previous = block.hash
      const counted = counter.adjust(toActivityBlock(block, this.analyzer))
      assert(counted.uopsCount !== null, 'Missing UOPS')
      count += counted.txsCount
      uopsCount += counted.uopsCount
      const timestamp = UnixTime.toStartOf(block.timestamp, 'hour')
      const hour = hours.get(timestamp) ?? { count: 0, uopsCount: 0 }
      hour.count += counted.txsCount
      hour.uopsCount += counted.uopsCount
      hours.set(timestamp, hour)

      // Never after the last block: going on from a checkpoint always reads
      // a block that has to link to it.
      if ((n - row.start + 1) % CHECKPOINT_BLOCKS === 0 && n < row.end) {
        const state: Progress = {
          previous,
          count,
          uopsCount,
          hours: [...hours],
        }
        await db.uopsBackfillCheckpoint.upsert({
          projectId,
          key,
          nextBlock: n + 1,
          state: JSON.stringify(state),
        })
      }
    }

    if (count !== row.count) return 'Daily transaction count differs'
    // No transaction counts for less than one operation, see RpcUopsAnalyzer.
    if (uopsCount < count) return 'Below transaction count'
    if (!allowDecrease && uopsCount < row.uopsCount)
      return 'Unexpected decrease in UOPS'
    return { uopsCount, hours }
  }
}

/**
 * A recounted day cut down to the hours still stored, or the reason nothing
 * can be published for it. Hours are pruned over time, so the caller passes
 * the rows it holds locked: a reason found in an hour that is gone by then
 * would skip the day for nothing.
 */
export function checkHours(
  recounted: { uopsCount: number; hours: Map<number, Tally> },
  retained: HourlyActivityRecord[],
  allowDecrease: boolean,
) {
  const hours = new Map<number, Tally>()
  for (const original of retained) {
    const hour = recounted.hours.get(original.timestamp) ?? {
      count: 0,
      uopsCount: 0,
    }
    if (hour.count !== original.count) return 'Hourly transaction count differs'
    if (hour.uopsCount < hour.count) return 'Below hourly transaction count'
    if (!allowDecrease && hour.uopsCount < (original.uopsCount ?? 0))
      return 'Unexpected hourly decrease in UOPS'
    hours.set(original.timestamp, hour)
  }
  return { uopsCount: recounted.uopsCount, hours }
}
