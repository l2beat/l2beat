import type { ProjectZkCatalogInfo } from '@l2beat/config'

/** The id of the curve's tag in the ZK catalog (`ZK_CATALOG_TAGS.curve.BN254`). */
const BN254_TAG_ID = 'BN254'

export function usesBn254(
  techStack: ProjectZkCatalogInfo['techStack'] | undefined,
): boolean {
  if (!techStack) return false
  return Object.values(techStack).some((tags) =>
    tags?.some((tag) => tag.id === BN254_TAG_ID),
  )
}

export type TvsChart = [
  timestamp: number,
  valuesByProject: Record<string, number | null>,
][]

export interface TvsSinceAdvisory {
  byProject: Record<
    string,
    { atAdvisory: number | undefined; current: number | undefined }
  >
  /** The data point used as the baseline: the last one at or before the advisory. */
  baselineTimestamp: number | undefined
  /** The last data point with a value for any project. */
  latestTimestamp: number | undefined
}

/**
 * Each project's value at the advisory and now. The chart has no point at
 * the advisory's exact time, so the baseline is the last point before it.
 * Projects index at different times, so `current` is each project's own last
 * value, and a missing value (null) is never read as zero. `atAdvisory` stays
 * undefined until the project has a value from after the advisory, so a
 * baseline is never compared with itself and shown as "no change".
 */
export function getTvsSinceAdvisory(
  chart: TvsChart,
  projectIds: string[],
  advisoryTimestamp: number,
): TvsSinceAdvisory {
  const baseline = chart.findLast(
    ([timestamp]) => timestamp <= advisoryTimestamp,
  )
  const latest = chart.findLast(([, values]) =>
    projectIds.some((id) => values[id] != null),
  )

  const byProject: TvsSinceAdvisory['byProject'] = {}
  for (const id of projectIds) {
    const current = chart.findLast(([, values]) => values[id] != null)
    const isSinceAdvisory =
      current !== undefined && current[0] > advisoryTimestamp
    byProject[id] = {
      atAdvisory: isSinceAdvisory
        ? (baseline?.[1][id] ?? undefined)
        : undefined,
      current: current?.[1][id] ?? undefined,
    }
  }

  return {
    byProject,
    baselineTimestamp: baseline?.[0],
    latestTimestamp: latest?.[0],
  }
}

export interface Bn254ProtocolFlows {
  depositsUsd: number
  depositsCount: number
  withdrawalsUsd: number
  withdrawalsCount: number
  /** Flows are counted up to here, where every indexed bucket has reached. */
  indexedUntil: number
}

export interface Bn254EvacuationTotals {
  /** What all the protocols hold now. */
  valueSecured: number | undefined
  /** Over the protocols with a value both at the advisory and since. */
  tvs:
    | { current: number; atAdvisory: number; protocolsCounted: number }
    | undefined
  /** Over the protocols whose flows are indexed. */
  flows: Bn254ProtocolFlows | undefined
}

export function getBn254EvacuationTotals(
  protocols: {
    tvs: { atAdvisory: number | undefined; current: number | undefined }
    flows: Bn254ProtocolFlows | undefined
  }[],
): Bn254EvacuationTotals {
  let valueSecured: number | undefined
  for (const { tvs: protocol } of protocols) {
    if (protocol.current === undefined) continue
    valueSecured = (valueSecured ?? 0) + protocol.current
  }

  let tvs: Bn254EvacuationTotals['tvs']
  for (const { tvs: protocol } of protocols) {
    if (protocol.atAdvisory === undefined || protocol.current === undefined)
      continue
    tvs = {
      current: (tvs?.current ?? 0) + protocol.current,
      atAdvisory: (tvs?.atAdvisory ?? 0) + protocol.atAdvisory,
      protocolsCounted: (tvs?.protocolsCounted ?? 0) + 1,
    }
  }

  let flows: Bn254ProtocolFlows | undefined
  for (const { flows: protocol } of protocols) {
    if (!protocol) continue
    flows = {
      depositsUsd: (flows?.depositsUsd ?? 0) + protocol.depositsUsd,
      depositsCount: (flows?.depositsCount ?? 0) + protocol.depositsCount,
      withdrawalsUsd: (flows?.withdrawalsUsd ?? 0) + protocol.withdrawalsUsd,
      withdrawalsCount:
        (flows?.withdrawalsCount ?? 0) + protocol.withdrawalsCount,
      indexedUntil: Math.min(
        flows?.indexedUntil ?? Number.POSITIVE_INFINITY,
        protocol.indexedUntil,
      ),
    }
  }

  return { valueSecured, tvs, flows }
}
