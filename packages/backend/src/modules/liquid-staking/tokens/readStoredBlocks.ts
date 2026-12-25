import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import type { BlockProvider } from '@l2beat/shared'
import type { ProjectId, UnixTime } from '@l2beat/shared-pure'

/**
 * The blocks past snapshots were read at, per hour, so a backfill need not
 * search for them again. Only those the chain confirms as the last block at or
 * before the hour, as a stored one may come from a node that lagged. Never
 * rejects: an hour left out is searched for.
 */
export async function readStoredBlocks(
  db: Database,
  blockProvider: Pick<BlockProvider, 'getBlockTimestamps'>,
  logger: Logger,
  projectIds: ProjectId[],
  from: UnixTime,
  to: UnixTime,
): Promise<Map<UnixTime, number>> {
  try {
    const stored = await db.liquidStakingSnapshot.getBlockNumbersInRange(
      projectIds,
      from,
      to,
    )
    if (stored.length === 0) return new Map()

    const blockTimestamps = await blockProvider.getBlockTimestamps([
      ...new Set(
        stored.flatMap(({ blockNumber }) => [blockNumber, blockNumber + 1]),
      ),
    ])
    const isLastAtOrBefore = (blockNumber: number, timestamp: UnixTime) => {
      const own = blockTimestamps.get(blockNumber)
      const next = blockTimestamps.get(blockNumber + 1)
      return (
        own !== undefined &&
        next !== undefined &&
        own <= timestamp &&
        timestamp < next
      )
    }
    return new Map(
      stored
        .filter((s) => isLastAtOrBefore(s.blockNumber, s.timestamp))
        .map((s) => [s.timestamp, s.blockNumber]),
    )
  } catch (error) {
    logger.warn('Cannot reuse stored blocks, searching for them', {
      from,
      to,
      error,
    })
    return new Map()
  }
}
