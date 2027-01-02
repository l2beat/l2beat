import { UnixTime } from '@l2beat/shared-pure'
import { manifest } from '~/utils/Manifest'
import {
  countFullyCoveredContracts,
  fullyCoveredShare,
  linesCoveredShare,
  projectCodeContracts,
} from './countFullyCoveredContracts'
import { reportOrigin } from './coverage/coverageReports'
import {
  buildProjectCoverage,
  type ProjectCoverage,
} from './coverage/projectCoverage'
import { coverageUnderReading } from './coverage/scopeReading'
import { getAuditsCoverageHistory } from './getAuditsCoverageHistory'
import { getAuditsProjectReports } from './getAuditsProjectReports'
import { getAuditsProjects } from './getAuditsProjects'
import {
  getAuditsLaunch,
  getAuditsProjectTimeline,
  toAuditsSummaryTimeline,
} from './getAuditsProjectTimeline'
import type {
  AuditsCoverageHistory,
  AuditsProjectCodeNumbers,
  AuditsSummaryCoverageHistory,
  AuditsSummaryEntry,
} from './types'

export async function getAuditsSummaryEntries(): Promise<AuditsSummaryEntry[]> {
  const projects = await getAuditsProjects()
  const now = UnixTime.now()

  const entries = projects.map((project): AuditsSummaryEntry => {
    const strict =
      project.auditScope &&
      coverageUnderReading(project.auditCoverage, project.auditScope, 'strict')
    const model = buildProjectCoverage(
      strict?.coverage ?? project.auditCoverage,
      project.id,
      project.scalingInfo?.stacks,
      strict && { impliedBy: strict.impliedBy },
    )
    const relaxed =
      project.auditScope &&
      coverageUnderReading(project.auditCoverage, project.auditScope, 'relaxed')
    const relaxedModel =
      relaxed &&
      buildProjectCoverage(
        relaxed.coverage,
        project.id,
        project.scalingInfo?.stacks,
        { impliedBy: relaxed.impliedBy },
      )
    const matchedOwn = [...model.matched].filter(
      (id) =>
        reportOrigin(id, model.coverage, project.id, model.stackCollection) ===
        'own',
    ).length
    const timeline = getAuditsProjectTimeline(
      {
        audits: getAuditsProjectReports(
          model.coverage,
          project.id,
          model.stackCollection,
          model.matched,
        ),
        ossification: {
          history: project.ossificationHistory,
          href: undefined,
        },
        launch: getAuditsLaunch(project),
      },
      now,
    )
    return {
      id: project.id,
      slug: project.slug,
      projectType: project.scalingInfo
        ? project.scalingInfo.layer === 'layer2'
          ? 'Layer 2'
          : 'Layer 3'
        : project.privacyInfo
          ? 'Privacy'
          : project.defiInfo
            ? 'DeFi'
            : 'Other',
      name: project.name,
      shortName: project.shortName,
      icon: manifest.getUrl(`/icons/${project.slug}.png`),
      href: `/audits/projects/${project.slug}`,
      contracts: model.contracts.length,
      contractsWithoutSource: model.contractsWithoutSource,
      fullyCoveredContracts: countFullyCoveredContracts(model.contracts),
      coverage: { units: model.summary.units, lines: model.summary.lines },
      protocolOnly: projectCodeNumbers(model),
      relaxed: relaxedModel ? projectCodeNumbers(relaxedModel) : null,
      uniqueUnits: model.summary.uniqueUnits,
      ownReportsCount: matchedOwn,
      sharedReportsCount: model.matched.size - matchedOwn,
      discoveryTimestamp: model.coverage.discoveredAt,
      timeline: toAuditsSummaryTimeline(timeline),
      relaxedHistory: relaxedModel
        ? toSummaryCoverageHistory(
            getAuditsCoverageHistory(
              relaxedModel.coverage,
              project.id,
              relaxedModel.stackCollection,
              project.auditScope,
              'relaxed',
            ),
          )
        : null,
      coverageHistory: toSummaryCoverageHistory(
        getAuditsCoverageHistory(
          model.coverage,
          project.id,
          model.stackCollection,
          project.auditScope,
          'protocolOnly',
        ),
      ),
    }
  })
  // The table's default order, so the index column matches it.
  return entries.sort(
    (a, b) =>
      fullyCoveredShare(b.protocolOnly) - fullyCoveredShare(a.protocolOnly) ||
      linesCoveredShare(b.protocolOnly) - linesCoveredShare(a.protocolOnly) ||
      a.name.localeCompare(b.name),
  )
}

function projectCodeNumbers(model: ProjectCoverage): AuditsProjectCodeNumbers {
  const contracts = projectCodeContracts(model.contracts)
  const { units, lines } = model.projectCodeSummary
  return {
    contracts: contracts.length,
    fullyCoveredContracts: countFullyCoveredContracts(contracts),
    coverage: { units, lines },
  }
}

function toSummaryCoverageHistory(
  history: AuditsCoverageHistory | undefined,
): AuditsSummaryCoverageHistory | null {
  if (history === undefined) return null
  return {
    launch: history.launch,
    points: history.points.map((point) => ({
      timestamp: point.timestamp,
      uncovered: point.lines.uncovered,
    })),
  }
}
