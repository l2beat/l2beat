import { hasUnresolvedMajorFinding } from '~/components/audits/auditStatus'
import type {
  AuditCoverageNumbers,
  AuditsContractEntry,
  AuditsUnitEntry,
} from '~/server/features/audits/types'

/** How a unit is shaded in the contract window. */
export type UnitTone = 'excluded' | 'ok' | 'differs' | 'unaudited'

/**
 * A unit that takes no part in the numbers: an interface, or library code
 * when the reading leaves libraries out.
 */
export function isNotCounted(
  unit: AuditsUnitEntry,
  leaveOutLibraries: boolean,
): boolean {
  return (
    unit.notCounted !== undefined ||
    (leaveOutLibraries && unit.library !== undefined)
  )
}

export function getUnitTone(
  unit: AuditsUnitEntry,
  leaveOutLibraries: boolean,
): UnitTone {
  if (isNotCounted(unit, leaveOutLibraries)) return 'excluded'
  if (unit.status === 'differs') return 'differs'
  if (unit.status === 'unaudited') return 'unaudited'
  return 'ok'
}

export function getUnitStatusLabel(
  unit: AuditsUnitEntry,
  leaveOutLibraries: boolean,
): string {
  if (isNotCounted(unit, leaveOutLibraries)) return 'Not counted'
  if (unit.status === 'differs') return 'Differs from audited'
  if (unit.status === 'unaudited') return 'Not audited'
  return 'Identical to audited'
}

/** The lines the contract is measured by under the chosen reading. */
export function getContractLines(
  contract: AuditsContractEntry,
  leaveOutLibraries: boolean,
): AuditCoverageNumbers['lines'] {
  return leaveOutLibraries
    ? contract.projectCodeCoverage.lines
    : contract.coverage.lines
}

/** A contract that has nothing to measure under the chosen reading. */
export function hasNoCountedCode(
  contract: AuditsContractEntry,
  leaveOutLibraries: boolean,
): boolean {
  return contract.noSource || (leaveOutLibraries && contract.libraryOnly)
}

/** Lines added to and removed from audited code, over the counted units. */
export function getContractDiff(
  contract: AuditsContractEntry,
  leaveOutLibraries: boolean,
): { added: number; removed: number } {
  let added = 0
  let removed = 0
  for (const source of contract.sources) {
    for (const unit of source.units) {
      if (isNotCounted(unit, leaveOutLibraries)) continue
      added += unit.changedLines?.added ?? 0
      removed += unit.changedLines?.removed ?? 0
    }
  }
  return { added, removed }
}

/** Counted units that have no audited source at all. */
export function countUnauditedUnits(
  contract: AuditsContractEntry,
  leaveOutLibraries: boolean,
): number {
  return contract.sources
    .flatMap((source) => source.units)
    .filter(
      (unit) =>
        !isNotCounted(unit, leaveOutLibraries) && unit.status === 'unaudited',
    ).length
}

export function countMajorFindingUnits(contract: AuditsContractEntry): number {
  return contract.sources
    .flatMap((source) => source.units)
    .filter(hasUnresolvedMajorFinding).length
}

/** The share as a node or row shows it: never 100% unless every line matches. */
export function formatCoverageShare(
  lines: AuditCoverageNumbers['lines'],
): string {
  if (lines.total === 0) return 'n/a'
  if (lines.covered === lines.total) return '100%'
  const percent = (100 * lines.covered) / lines.total
  if (percent > 99.9) return '99.9%'
  return `${Math.round(percent * 10) / 10}%`
}

export function chainName(chain: string) {
  const chains: Record<string, string> = {
    arb1: 'Arbitrum One',
    eth: 'Ethereum',
    oeth: 'OP Mainnet',
    zksync: 'ZKsync Era',
  }
  return chains[chain] ?? chain
}

export function contractSummary(
  contract: AuditsContractEntry,
  leaveOutLibraries: boolean,
) {
  const lines = getContractLines(contract, leaveOutLibraries)
  const diff = getContractDiff(contract, leaveOutLibraries)
  const unaudited = countUnauditedUnits(contract, leaveOutLibraries)
  const major = countMajorFindingUnits(contract)
  const excluded = hasNoCountedCode(contract, leaveOutLibraries) || !lines.total
  const differs = diff.added > 0 || diff.removed > 0
  return { contract, lines, diff, unaudited, major, excluded, differs }
}

export type ContractSummary = ReturnType<typeof contractSummary>

export function matchesContract(
  row: ContractSummary,
  search: string,
  status: string,
) {
  const { contract, major, excluded, differs, unaudited } = row
  if (
    search &&
    ![contract.name, contract.address].some((v) =>
      v.toLowerCase().includes(search),
    ) &&
    !contract.sources.some(
      (s) =>
        s.address.toLowerCase().includes(search) ||
        s.units.some((u) => u.name.toLowerCase().includes(search)),
    )
  )
    return false
  switch (status) {
    case 'Differences':
      return differs
    case 'Unaudited units':
      return unaudited > 0
    case 'No differences':
      return !excluded && !differs && !unaudited
    case 'Major findings':
      return major > 0
    case 'Not counted':
      return excluded && !contract.noSource
    case 'Unverified':
      return contract.noSource
    case 'ZK verifiers':
      return false
    default:
      return true
  }
}
