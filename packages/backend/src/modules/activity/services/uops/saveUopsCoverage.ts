import type {
  CountedUopsRecord,
  Database,
  UnreadUopsRecord,
  UopsGapRecord,
} from '@l2beat/database'
import { type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { UOPS_COVERAGE_DAYS } from '../../trpc/uopsCoverage'
import type { ActivityBlock } from '../txs/types'

/**
 * Only the last complete days are ever read, so a backfill from genesis does
 * not fill the tables with years nobody looks at
 */
const SAVED_DAYS = UOPS_COVERAGE_DAYS + 1

/**
 * Saves what the UOPS counter counted and could not read in the blocks.
 * BlockActivityIndexer calls it in the transaction that saves the blocks'
 * activity, so a block is in both or in neither, however often it was
 * fetched and counted on the way
 */
export async function saveUopsCoverage(
  db: Database,
  projectId: ProjectId,
  blocks: ActivityBlock[],
  now: UnixTime = UnixTime.now(),
): Promise<void> {
  const since = now - SAVED_DAYS * UnixTime.DAY
  const counted = new Map<UnixTime, CountedUopsRecord>()
  const unread = new Map<string, UnreadUopsRecord>()
  const gaps = new Map<string, UopsGapRecord>()

  for (const block of blocks) {
    // A block not searched for unread calls would only dilute the shares
    if (
      block.unreadUops === undefined ||
      block.uopsCount === null ||
      block.timestamp < since
    ) {
      continue
    }
    const timestamp = UnixTime.toStartOf(block.timestamp, 'day')
    const day = counted.get(timestamp) ?? { projectId, timestamp, count: 0 }
    day.count += block.uopsCount
    counted.set(timestamp, day)

    for (const call of block.unreadUops) {
      const gap = {
        projectId,
        kind: call.kind,
        contract: call.contract,
        selector: call.selector,
      }
      const key = `${call.kind}:${call.contract}:${call.selector}`
      const sum = unread.get(`${timestamp}:${key}`) ?? {
        ...gap,
        timestamp,
        count: 0,
        missed: 0,
      }
      sum.count += call.count
      sum.missed += call.missed
      unread.set(`${timestamp}:${key}`, sum)

      // Blocks ascend, so the last example with calldata is the newest
      const stored = gaps.get(key)
      const example =
        stored && call.exampleCalldata === null
          ? stored
          : {
              ...gap,
              exampleTxHash: call.exampleTxHash,
              exampleBlockNumber: block.number,
              exampleAccount: call.exampleAccount,
              exampleCalldata: call.exampleCalldata,
            }
      gaps.set(key, {
        ...example,
        firstSeen: stored?.firstSeen ?? timestamp,
        lastSeen: timestamp,
      })
    }
  }

  if (counted.size === 0) return
  await db.countedUops.addMany([...counted.values()])
  await db.unreadUops.addMany([...unread.values()])
  await db.uopsGaps.upsertMany([...gaps.values()])
}
