import { UnixTime } from '../types/UnixTime.js'

/**
 * Which TVL a DeFi project shows as its latest. It lives here so the website
 * and the public API show the same value, or both show none.
 */

/** A DeFiLlama value older than this shows as no data. */
export const DEFI_TVL_MAX_AGE = 3 * UnixTime.DAY
/** The backend targets the previous full hour and gets 15 minutes to sync. */
const BACKEND_DELAY = UnixTime.HOUR + 15 * UnixTime.MINUTE

/** The hours to read ETHBEAT's own TVS sums from: the last three days. */
export function getLatestDefiTvlRange(
  now: number = UnixTime.now(),
): [UnixTime, UnixTime] {
  const end = UnixTime.toStartOf(UnixTime(now - BACKEND_DELAY), 'hour')
  return [UnixTime(UnixTime.toStartOf(end, 'day') - DEFI_TVL_MAX_AGE), end]
}

export interface LatestDefiTvl {
  valueUsd: number
  timestamp: number
}

/**
 * The latest TVL of each project. `l2beatRows` are the TVS sums in the
 * range above, oldest first. A DeFiLlama value counts only while it is fresh
 * and sums every chain we researched, since one missing a chain is too low.
 */
export function pickLatestDefiTvl(
  l2beatRows: { project: string; value: number; timestamp: number }[],
  externalRows: {
    projectId: string
    valueUsd: number
    timestamp: number
    chainCount: number
  }[],
  externalChainCountByProject: Map<string, number>,
  now: number = UnixTime.now(),
): Map<string, LatestDefiTvl> {
  const tvlByProject = new Map<string, LatestDefiTvl>()
  // Oldest first, so each project ends on its latest value
  for (const row of l2beatRows) {
    tvlByProject.set(row.project, {
      valueUsd: row.value,
      timestamp: row.timestamp,
    })
  }
  const freshnessCutoff = now - DEFI_TVL_MAX_AGE
  for (const row of externalRows) {
    if (
      row.timestamp >= freshnessCutoff &&
      row.chainCount === externalChainCountByProject.get(row.projectId)
    ) {
      tvlByProject.set(row.projectId, {
        valueUsd: row.valueUsd,
        timestamp: row.timestamp,
      })
    }
  }
  return tvlByProject
}
