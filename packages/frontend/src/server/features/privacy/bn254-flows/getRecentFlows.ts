import type { LivePrivacyFlows } from '@l2beat/database'

/** Each poll carries the list, so it stays short. */
const MAX_PER_DIRECTION = 50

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
 * The given protocols' newest deposits and newest withdrawals, newest first.
 * Each direction has its own limit, so a list of either is never short because
 * of the other. Undefined when the backend does not keep them yet.
 */
export function getRecentFlows(
  snapshot: LivePrivacyFlows,
  protocolIds: string[],
  symbolByBucketId: Record<string, string>,
): RecentBn254Flow[] | undefined {
  const left = { deposit: MAX_PER_DIRECTION, withdrawal: MAX_PER_DIRECTION }
  return snapshot.recent?.flatMap(({ projectId, bucketId, ...flow }) => {
    const symbol = symbolByBucketId[bucketId]
    // The backend can know a bucket before the website does.
    if (!protocolIds.includes(projectId) || symbol === undefined) return []
    if (left[flow.direction]-- <= 0) return []
    return { ...flow, protocolId: projectId, symbol }
  })
}
