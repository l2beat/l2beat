import type { ProjectAuditCoverage, ProjectScalingStack } from '@l2beat/config'
import { coveredLinesOfAuditUnit } from '@l2beat/shared/frontend'
import { assert, ChainSpecificAddress } from '@l2beat/shared-pure'
import type {
  AuditsContractEntry,
  AuditsSourceEntry,
  AuditsUnitEntry,
  AuditsUnitMatchEntry,
  AuditsUnitReportRef,
} from '../types'
import {
  type CoverageUnit,
  contractSources,
  notCountedReason,
  selectContracts,
  summarizeProjectCode,
  summarizeUnits,
  type UnitsSummary,
  unitLibrary,
  unitStatus,
} from './coverageModel'
import {
  auditedFileUrl,
  matchedReportIds,
  sortReportIds,
  stackCollectionOf,
  toReportRef,
  unitOrigin,
} from './coverageReports'

/** One project's coverage turned into the entries the pages show. */
export interface ProjectCoverage {
  projectId: string
  coverage: ProjectAuditCoverage
  selection: 'critical' | 'all'
  /** Collection whose matched audits count as the project's, see coverageReports. */
  stackCollection: string | undefined
  contracts: AuditsContractEntry[]
  contractsWithoutSource: number
  /** ZK verifiers left out of `contracts`, see selectContracts. */
  verifiers: number
  summary: UnitsSummary
  /** The summary of the project's own code, library units left out. */
  projectCodeSummary: UnitsSummary
  /** Reports referenced by a unit of a shown contract. */
  matched: Set<string>
}

export function buildProjectCoverage(
  coverage: ProjectAuditCoverage,
  projectId: string,
  stacks: ProjectScalingStack[] | undefined,
  /** Set for the strict and relaxed readings, see scopeReading. */
  reading?: { impliedBy: Map<string, string[]> },
): ProjectCoverage {
  const { selection, addresses, verifiers } = selectContracts(coverage)
  const stackCollection = stackCollectionOf(stacks, coverage)
  const toRef = (id: string): AuditsUnitReportRef =>
    toReportRef(coverage, id, projectId, stackCollection)

  const toUnitEntry = (
    flat: string,
    unitId: string,
    startLine: number,
  ): AuditsUnitEntry => {
    const unit = coverage.units[unitId]
    assert(unit !== undefined, `Unknown unit ${unitId}`)
    const status = unitStatus(unit, coverage, projectId)
    return {
      id: `${flat}:${unitId}`,
      flat,
      unitId,
      name: unit.name,
      kind: unit.kind,
      startLine,
      endLine: startLine + unit.lines - 1,
      lines: unit.lines,
      status,
      coveredLines: coveredLinesOfAuditUnit(unit),
      match: toMatch(unit),
      changedLines:
        unit.status === 'differs'
          ? {
              added: spanLines(unit.added ?? []),
              removed: groupLines(unit.removed ?? []),
            }
          : undefined,
      notCounted: notCountedReason(unit),
      library: unitLibrary(unitId, coverage),
      impliedBy: reading?.impliedBy.get(unitId)?.map(toRef),
    }
  }

  const toMatch = (unit: CoverageUnit): AuditsUnitMatchEntry | undefined => {
    if (!unit.audited) return undefined
    const file = coverage.auditedFiles[unit.audited.object]
    assert(file !== undefined, `Unknown audited file ${unit.audited.object}`)
    const reports = sortReportIds(
      unit.reports ?? [],
      coverage,
      projectId,
      stackCollection,
    ).map(toRef)
    const report = reports[0]
    assert(report !== undefined, `Matched unit ${unit.name} has no report`)
    const findings = Object.entries(unit.findings ?? {})
      .filter(([, ids]) => ids.length > 0)
      .map(([id, ids]) => ({ report: toRef(id), ids }))
    return {
      origin: unitOrigin(unit, coverage, projectId, stackCollection),
      collectionName: report.collectionName,
      auditedName: unit.audited.name,
      report,
      reports,
      repository: file.repository,
      path: file.path,
      commit: file.commit,
      url: auditedFileUrl(file),
      findings,
      findingIds: [...new Set(findings.flatMap((f) => f.ids))],
    }
  }

  const contracts = addresses.map((address): AuditsContractEntry => {
    const contract = coverage.contracts[address]
    assert(contract !== undefined, `Unknown contract ${address}`)
    const sources = contractSources(address, contract).map(
      (source): AuditsSourceEntry => {
        const units =
          source.flat === undefined
            ? []
            : (coverage.flats[source.flat] ?? []).map(([unitId, first]) =>
                toUnitEntry(source.flat as string, unitId, first),
              )
        return {
          address: source.address,
          role: source.role,
          flat: source.flat,
          lines: Math.max(0, ...units.map((u) => u.endLine)),
          units,
        }
      },
    )
    const units = sources.flatMap((s) => s.units)
    const summary = summarizeUnits(units)
    const projectCode = summarizeProjectCode(units)
    const chainSpecific = ChainSpecificAddress(address)
    return {
      name: contract.name,
      address,
      chain: ChainSpecificAddress.chain(chainSpecific),
      shortAddress: ChainSpecificAddress.address(chainSpecific),
      noSource: sources.every((s) => s.flat === undefined),
      coverage: { units: summary.units, lines: summary.lines },
      projectCodeCoverage: {
        units: projectCode.units,
        lines: projectCode.lines,
      },
      libraryOnly: summary.lines.total > 0 && projectCode.lines.total === 0,
      sources,
    }
  })
  const units = contracts.flatMap((c) => c.sources.flatMap((s) => s.units))

  const shownFlats = contracts.flatMap((c) =>
    c.sources.flatMap((s) => (s.flat ? [s.flat] : [])),
  )
  return {
    projectId,
    coverage,
    selection,
    stackCollection,
    contracts,
    contractsWithoutSource: contracts.filter((c) => c.noSource).length,
    verifiers,
    summary: summarizeUnits(units),
    projectCodeSummary: summarizeProjectCode(units),
    matched: matchedReportIds(coverage, shownFlats),
  }
}

function spanLines(spans: [number, number][]): number {
  return spans.reduce((sum, [first, last]) => sum + last - first + 1, 0)
}

function groupLines(groups: [number, number, number][]): number {
  return groups.reduce((sum, [, first, last]) => sum + last - first + 1, 0)
}
