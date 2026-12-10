import type { LivePrivacyFlows, PrivacyFlowEventRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import {
  BN254_RECENT_ROWS,
  getRecentChartFrom,
} from '~/pages/privacy/bn254-flows/bn254Advisory'

export interface RecentBn254Flow {
  protocolId: string
  direction: 'deposit' | 'withdrawal'
  timestamp: number
  txHash: string
  logIndex: number
  symbol: string
  /** In whole tokens. */
  amount: number
  valueUsd: number
}

/**
 * The given protocols' newest deposits and newest withdrawals, newest first:
 * enough of each for the table, and all there are in the minutes of the chart.
 * Each direction has its own limit, so a list of either is never short because
 * of the other. Undefined when the backend does not keep them yet.
 */
export function getRecentFlows(
  snapshot: LivePrivacyFlows,
  protocolIds: string[],
  tokenByBucketId: Record<string, { symbol: string }>,
): RecentBn254Flow[] | undefined {
  const chartFrom = getRecentChartFrom(snapshot.head.timestamp)
  const left = { deposit: BN254_RECENT_ROWS, withdrawal: BN254_RECENT_ROWS }
  return getListedFlows(snapshot, protocolIds, tokenByBucketId)?.filter(
    (flow) => left[flow.direction]-- > 0 || flow.timestamp >= chartFrom,
  )
}

/** An indexed flow, or none for a bucket the website does not know. */
export function toFlows(
  row: PrivacyFlowEventRecord,
  tokenByBucketId: Record<string, { symbol: string; decimals: number }>,
): RecentBn254Flow[] {
  const token = tokenByBucketId[row.bucketId]
  if (!token) return []
  return [
    {
      protocolId: row.projectId,
      direction: row.direction,
      timestamp: row.timestamp,
      txHash: row.txHash,
      logIndex: row.logIndex,
      symbol: token.symbol,
      amount: Number(row.amount) / 10 ** token.decimals,
      valueUsd: row.valueUsd,
    },
  ]
}

/** Every flow of the given protocols in the snapshot, newest first. */
export function getListedFlows(
  { recent }: LivePrivacyFlows,
  protocolIds: string[],
  tokenByBucketId: Record<string, { symbol: string }>,
): RecentBn254Flow[] | undefined {
  return recent?.flatMap(({ projectId, bucketId, ...flow }) => {
    const token = tokenByBucketId[bucketId]
    // The backend can know a bucket before the website does.
    if (!protocolIds.includes(projectId) || !token) return []
    return { ...flow, protocolId: projectId, symbol: token.symbol }
  })
}

/**
 * The first minute from which the snapshot lists every flow of the given
 * protocols. It lists only so many of each protocol and direction, and before
 * the oldest of a cut list, quiet and unknown would look the same, except
 * where the backend says it has cut nothing.
 */
export function getRecentFlowsFrom(
  { from, hours, recent = [], recentFrom }: LivePrivacyFlows,
  protocolIds: string[],
): number {
  const starts = protocolIds.flatMap((id) =>
    (['deposit', 'withdrawal'] as const).map((direction) => {
      const listed = recent.filter(
        (f) => f.projectId === id && f.direction === direction,
      )
      const oldest = listed.at(-1)
      const listedUsd = listed.reduce((sum, f) => sum + f.valueUsd, 0)
      const totalUsd = hours
        .filter((h) => h.projectId === id)
        .reduce(
          (sum, h) =>
            sum + (direction === 'deposit' ? h.depositsUsd : h.withdrawalsUsd),
          0,
        )
      // By value, as one listed flow can count as several. A cent for rounding.
      const isWhole = totalUsd - listedUsd < 0.01
      return isWhole || !oldest
        ? from
        : UnixTime.toNext(oldest.timestamp, 'minute')
    }),
  )
  return Math.min(
    Math.max(from, ...starts),
    recentFrom ?? Number.POSITIVE_INFINITY,
  )
}
