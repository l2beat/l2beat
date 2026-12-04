import type { ProjectAuditCoverage } from '@l2beat/config'
import type {
  AuditNotCountedReason,
  AuditStatusCounts,
  AuditUnitStatus,
} from '../types'

// Pure derivations from one project's `auditCoverage`, the output of
// `l2b audit-coverage`. Field meanings are documented in
// packages/l2b/src/implementations/audit-coverage/README.md.

export type CoverageUnit = ProjectAuditCoverage['units'][string]
export type CoverageContract = ProjectAuditCoverage['contracts'][string]

/** A `source` is a flat hash, 'unverified' or 'non-solidity'. */
export function isFlatHash(source: string): boolean {
  return /^[0-9a-f]{64}$/.test(source)
}

/**
 * The contracts the dashboard shows: the current critical perimeter when the
 * project has one (critical is true or its window has not ended), the same
 * rule as ossification, else every contract discovery found. ZK verifiers
 * are left out either way: zk program audits are not tracked yet, so their
 * generated Solidity would only count as unaudited code. `verifiers` counts
 * the ones left out of the selection.
 */
export function selectContracts(coverage: ProjectAuditCoverage): {
  selection: 'critical' | 'all'
  addresses: string[]
  verifiers: number
} {
  const isCritical = (address: string) => {
    const value = coverage.contracts[address]?.critical
    return value === true || (value !== undefined && !value.untilTimestamp)
  }
  const all = Object.keys(coverage.contracts)
  const selection = all.some(isCritical) ? 'critical' : 'all'
  const selected = selection === 'critical' ? all.filter(isCritical) : all
  const addresses = selected.filter((a) => !coverage.contracts[a]?.verifier)
  return { selection, addresses, verifiers: selected.length - addresses.length }
}

/**
 * Status shown for a unit. Identical code is shown as an audited standard
 * library when every report that audited it is a library audit for the
 * project; an audit by the project itself, or by another project only, shows
 * it as identical.
 */
export function unitStatus(
  unit: CoverageUnit,
  coverage: ProjectAuditCoverage,
  projectId: string,
): AuditUnitStatus {
  switch (unit.status) {
    case 'none':
      return 'unaudited'
    case 'differs':
      return 'differs'
    case 'identical':
      return auditedByLibrariesOnly(unit, coverage, projectId)
        ? 'library'
        : 'identical'
  }
}

/**
 * Every report that audited the unit is a library audit for the project: it
 * belongs to a library collection and not to the project's own. A report in
 * both a project and a library collection (Safe's audits are in `safe` and
 * `_libs/safe`) is a library audit for every other project.
 */
export function auditedByLibrariesOnly(
  unit: CoverageUnit,
  coverage: ProjectAuditCoverage,
  projectId: string,
): boolean {
  const reports = unit.reports ?? []
  return (
    reports.length > 0 &&
    reports.every((id) => isLibraryAudit(id, coverage, projectId))
  )
}

function isLibraryAudit(
  reportId: string,
  coverage: ProjectAuditCoverage,
  projectId: string,
): boolean {
  const collections = coverage.reports[reportId]?.collections ?? []
  return (
    !collections.includes(projectId) &&
    collections.some((id) => coverage.collections[id]?.kind === 'library')
  )
}

/**
 * Why a unit is listed and diffed but left out of every count, or undefined
 * when it counts. Interfaces declare no logic and OP-style reviews rarely
 * scope them. Library code is counted here; the numbers on the project's
 * code only leave it out, see `unitLibrary`.
 */
export function notCountedReason(
  unit: CoverageUnit,
): AuditNotCountedReason | undefined {
  return unit.kind === 'interface' ? 'interface' : undefined
}

/**
 * The well-known external library a deployed unit belongs to, going by the
 * paths of the files that declare it. `l2b audit-coverage` decides this, see
 * libraries.ts there; the code is not compared with the library's releases.
 */
export function unitLibrary(
  unitId: string,
  coverage: ProjectAuditCoverage,
): { name: string; paths: string[] } | undefined {
  const name = coverage.libraryUnits?.[unitId]
  if (name === undefined) return undefined
  return { name, paths: coverage.unitPaths?.[unitId] ?? [] }
}

export function unitCoveredLines(
  unit: CoverageUnit,
  status: AuditUnitStatus,
): number {
  switch (status) {
    case 'identical':
    case 'library':
      return unit.lines
    case 'differs':
      return unit.covered ?? 0
    case 'unaudited':
      return 0
  }
}

export interface ContractSource {
  /** Chain specific address of the verified source. */
  address: string
  role: 'proxy' | 'implementation'
  /** sha256 of the flat source; undefined without verified Solidity. */
  flat: string | undefined
}

/**
 * The verified sources of a contract in display order: the contract's own
 * source, which is the proxy when implementations exist, then each
 * implementation as discovery lists them.
 */
export function contractSources(
  address: string,
  contract: CoverageContract,
): ContractSource[] {
  const implementations = Object.entries(contract.implementations ?? {})
  const flatOf = (source: string) => (isFlatHash(source) ? source : undefined)
  return [
    {
      address,
      role: implementations.length > 0 ? 'proxy' : 'implementation',
      flat: flatOf(contract.source),
    },
    ...implementations.map(
      ([implementation, source]): ContractSource => ({
        address: implementation,
        role: 'implementation',
        flat: flatOf(source),
      }),
    ),
  ]
}

export interface UnitSummaryInput {
  unitId: string
  status: AuditUnitStatus
  lines: number
  coveredLines: number
  /** Set when the unit is left out of every count, see notCountedReason. */
  notCounted?: AuditNotCountedReason
  /** Set for library code, see unitLibrary. */
  library?: unknown
}

export interface UnitsSummary {
  /** Deployed unit instances per status, uncounted units excluded. */
  units: AuditStatusCounts
  /** Same, deduplicated by unit id. */
  uniqueUnits: AuditStatusCounts
  /** Lines of the counted units. */
  lines: { total: number; covered: number; uncovered: number }
}

export function summarizeUnits(units: UnitSummaryInput[]): UnitsSummary {
  const counts = emptyCounts()
  const unique = emptyCounts()
  const seen = new Set<string>()
  let total = 0
  let covered = 0
  for (const unit of units) {
    if (unit.notCounted) continue
    counts[unit.status]++
    if (!seen.has(unit.unitId)) {
      seen.add(unit.unitId)
      unique[unit.status]++
    }
    total += unit.lines
    covered += Math.min(unit.lines, unit.coveredLines)
  }
  return {
    units: counts,
    uniqueUnits: unique,
    lines: { total, covered, uncovered: total - covered },
  }
}

/** The same numbers for the project's own code: library units left out. */
export function summarizeProjectCode(units: UnitSummaryInput[]): UnitsSummary {
  return summarizeUnits(units.filter((unit) => unit.library === undefined))
}

export function emptyCounts(): AuditStatusCounts {
  return { identical: 0, library: 0, differs: 0, unaudited: 0 }
}
