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

/**
 * The values at the last timestamp every project in `rows` has one for, so a
 * total never mixes hours. A project that lags holds the others back; one
 * without any row is left out.
 */
export function getLatestCommonValues(
  rows: { project: string; timestamp: number; value: number }[],
): { timestamp: number; values: Map<string, number> } | undefined {
  const projects = new Set(rows.map((row) => row.project))
  const byTimestamp = new Map<number, Map<string, number>>()
  for (const { project, timestamp, value } of rows) {
    const values = byTimestamp.get(timestamp) ?? new Map<string, number>()
    values.set(project, value)
    byTimestamp.set(timestamp, values)
  }

  let latest: { timestamp: number; values: Map<string, number> } | undefined
  for (const [timestamp, values] of byTimestamp) {
    if (values.size < projects.size) continue
    if (latest && latest.timestamp > timestamp) continue
    latest = { timestamp, values }
  }
  return latest
}

export interface Bn254Flows {
  depositsUsd: number
  depositsCount: number
  withdrawalsUsd: number
  withdrawalsCount: number
}

export const NO_FLOWS: Bn254Flows = {
  depositsUsd: 0,
  depositsCount: 0,
  withdrawalsUsd: 0,
  withdrawalsCount: 0,
}

export interface Bn254ProtocolFigures {
  /** What it holds now, in USD. */
  valueSecured: number | undefined
  /** `awaiting`: we index its flows, but have not reached past the advisory. */
  flows: Bn254Flows | 'awaiting' | 'notIndexed'
}

export interface Bn254Totals {
  /** What all the protocols hold now. */
  valueSecured: number | undefined
  /** Over the protocols with flows. */
  flows: Bn254Flows | undefined
}

export function getBn254Totals(protocols: Bn254ProtocolFigures[]): Bn254Totals {
  let valueSecured: number | undefined
  let flows: Bn254Flows | undefined

  for (const protocol of protocols) {
    if (protocol.valueSecured !== undefined) {
      valueSecured = (valueSecured ?? 0) + protocol.valueSecured
    }
    if (typeof protocol.flows === 'object') {
      flows = addFlows(flows, protocol.flows)
    }
  }

  return { valueSecured, flows }
}

export function addFlows(a: Bn254Flows | undefined, b: Bn254Flows): Bn254Flows {
  return {
    depositsUsd: (a?.depositsUsd ?? 0) + b.depositsUsd,
    depositsCount: (a?.depositsCount ?? 0) + b.depositsCount,
    withdrawalsUsd: (a?.withdrawalsUsd ?? 0) + b.withdrawalsUsd,
    withdrawalsCount: (a?.withdrawalsCount ?? 0) + b.withdrawalsCount,
  }
}
