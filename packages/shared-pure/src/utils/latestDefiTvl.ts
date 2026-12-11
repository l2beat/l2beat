import { UnixTime } from '../types/UnixTime.js'
import { getSyncedRange } from './syncedRange.js'

/**
 * Which TVL a DeFi project shows as its latest. It lives here so the website
 * and the public API show the same value, or both show none.
 */

/** A DeFiLlama value older than this shows as no data. */
const DEFI_TVL_MAX_AGE_DAYS = 3

/** The hours to read ETHBEAT's own TVS sums from: the last three days. */
export function getLatestDefiTvlRange(
  now: number = UnixTime.now(),
): [UnixTime, UnixTime] {
  return getSyncedRange(DEFI_TVL_MAX_AGE_DAYS, now)
}

/** ETHBEAT's own TVS sums count every token, associated and RWA ones too. */
export const DEFI_TVL_TOKEN_FILTERS = {
  excludeAssociatedTokens: false,
  excludeRwaRestrictedTokens: false,
}

/** Where each project's TVL comes from, as its `defiInfo.tvl` says. */
export interface DefiTvlSources {
  /** From ETHBEAT's own TVS. */
  l2beatIds: string[]
  /** From DeFiLlama. */
  externalIds: string[]
  /** The chains we researched, which a DeFiLlama value must sum. */
  externalChainCountByProject: Map<string, number>
}

export function getDefiTvlSources(
  projects: {
    id: string
    defiInfo: {
      tvl?: { source: 'l2beat' } | { source: 'defillama'; chains: unknown[] }
    }
  }[],
): DefiTvlSources {
  const sources: DefiTvlSources = {
    l2beatIds: [],
    externalIds: [],
    externalChainCountByProject: new Map(),
  }
  for (const project of projects) {
    const tvl = project.defiInfo.tvl
    if (tvl?.source === 'l2beat') sources.l2beatIds.push(project.id)
    if (tvl?.source === 'defillama') {
      sources.externalIds.push(project.id)
      sources.externalChainCountByProject.set(project.id, tvl.chains.length)
    }
  }
  return sources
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
  const freshnessCutoff = now - DEFI_TVL_MAX_AGE_DAYS * UnixTime.DAY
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
