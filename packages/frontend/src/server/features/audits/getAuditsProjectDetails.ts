import { parseReportDate } from '@l2beat/shared/frontend'
import { UnixTime } from '@l2beat/shared-pure'
import type { AuditsReadingMode } from '~/components/audits/AuditsReadingMode'
import { env } from '~/env'
import { manifest } from '~/utils/Manifest'
import {
  countFullyCoveredContracts,
  projectCodeContracts,
} from './countFullyCoveredContracts'
import {
  ORIGIN_RANK,
  reportCollection,
  reportOrigin,
  reportUrl,
} from './coverage/coverageReports'
import {
  buildProjectCoverage,
  type ProjectCoverage,
} from './coverage/projectCoverage'
import { coverageUnderReading } from './coverage/scopeReading'
import { getAuditsCoverageHistory } from './getAuditsCoverageHistory'
import { getAuditsPerimeter } from './getAuditsPerimeter'
import { getAuditsProjectReports } from './getAuditsProjectReports'
import { getAuditsProject } from './getAuditsProjects'
import {
  getAuditsLaunch,
  getAuditsProjectTimeline,
} from './getAuditsProjectTimeline'
import type {
  AuditReading,
  AuditsProjectCodeNumbers,
  AuditsProjectDetails,
  AuditsProjectScope,
  AuditsReadingDetails,
  AuditsReportEntry,
} from './types'

/**
 * Everything the project page needs except unit sources and diffs, which are
 * fetched per unit through tRPC when a reader expands one.
 */
export async function getAuditsProjectDetails(
  slug: string,
): Promise<AuditsProjectDetails | undefined> {
  const project = await getAuditsProject(slug)
  if (!project) return undefined
  const model = buildProjectCoverage(
    project.auditCoverage,
    project.id,
    project.scalingInfo?.stacks,
  )
  const { stackCollection } = model
  // Where a project has a scope, a report matches under the relaxed reading:
  // one that covers deployed code only by implication is still evidence.
  const relaxed =
    project.auditScope &&
    coverageUnderReading(project.auditCoverage, project.auditScope, 'relaxed')
  const reportsModel = relaxed
    ? buildProjectCoverage(
        relaxed.coverage,
        project.id,
        project.scalingInfo?.stacks,
        { impliedBy: relaxed.impliedBy },
      )
    : model
  const { coverage } = reportsModel

  // Every own report, matched or not, and every other matched report.
  const reports: AuditsReportEntry[] = Object.entries(coverage.reports)
    .flatMap(([id, report]): AuditsReportEntry[] => {
      const origin = reportOrigin(id, coverage, project.id, stackCollection)
      const matched = reportsModel.matched.has(id)
      if (origin !== 'own' && !matched) return []
      const collection = reportCollection(id, coverage)
      return [
        {
          id,
          title: report.title,
          auditor: report.auditor,
          reportDate: report.date ?? null,
          timestamp: parseReportDate(report.date, id) ?? null,
          url: reportUrl(coverage, id),
          origin,
          collection,
          collectionName: coverage.collections[collection]?.name ?? collection,
          matched,
        },
      ]
    })
    .sort(
      (a, b) =>
        ORIGIN_RANK[a.origin] - ORIGIN_RANK[b.origin] ||
        (b.reportDate ?? '').localeCompare(a.reportDate ?? '') ||
        a.id.localeCompare(b.id),
    )

  const projectHref = getProjectHref(project)
  // `coverage` is the relaxed reading's where there is a scope, so it knows
  // the reports of every mode's history.
  const historyOf = (mode: AuditsReadingMode) =>
    getAuditsCoverageHistory(
      coverage,
      project.id,
      stackCollection,
      project.auditScope,
      mode,
    )
  const protocolOnly = historyOf('protocolOnly')
  const relaxedHistory = historyOf('relaxed')
  const withLibs = historyOf('withLibs')
  const audits = getAuditsProjectReports(
    coverage,
    project.id,
    stackCollection,
    reportsModel.matched,
  )
  const timeline = getAuditsProjectTimeline(
    {
      audits,
      ossification: {
        history: project.ossificationHistory,
        href: projectHref && `${projectHref}#ossification`,
      },
      launch: getAuditsLaunch(project),
      ...(protocolOnly && relaxedHistory && withLibs
        ? {
            coverageHistories: {
              protocolOnly,
              relaxed: relaxedHistory,
              withLibs,
            },
          }
        : {}),
    },
    UnixTime.now(),
  )

  return {
    slug: project.slug,
    projectId: project.id,
    name: project.name,
    shortName: project.shortName,
    icon: manifest.getUrl(`/icons/${project.slug}.png`),
    contractSelection: model.selection,
    discoveryTimestamp: coverage.discoveredAt,
    datasetCommit: coverage.dataset.commit,
    datasetUrl: `https://github.com/${coverage.dataset.repository}/tree/${coverage.dataset.commit}`,
    contracts: model.contracts.length,
    contractsWithoutSource: model.contractsWithoutSource,
    verifiers: model.verifiers,
    fullyCoveredContracts: countFullyCoveredContracts(model.contracts),
    coverage: { units: model.summary.units, lines: model.summary.lines },
    projectCode: projectCodeNumbers(model),
    uniqueUnits: model.summary.uniqueUnits,
    reports,
    stackCollectionName:
      stackCollection !== undefined
        ? (coverage.collections[stackCollection]?.name ?? stackCollection)
        : undefined,
    contractEntries: model.contracts,
    perimeter: getAuditsPerimeter(
      project.auditCoverage,
      project.auditPerimeter,
    ),
    projectHref,
    discoUiHref: hasDiscoUi(project)
      ? `https://disco.l2beat.com/ui/p/${project.id}`
      : undefined,
    timeline,
    scope: getScope(project),
  }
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

type AuditsProject = NonNullable<Awaited<ReturnType<typeof getAuditsProject>>>

/** The strict and relaxed readings and the scope graph of each own report. */
function getScope(project: AuditsProject): AuditsProjectScope | undefined {
  const scope = project.auditScope
  if (scope === undefined) return undefined
  const read = (reading: AuditReading): AuditsReadingDetails => {
    const { coverage, impliedBy } = coverageUnderReading(
      project.auditCoverage,
      scope,
      reading,
    )
    const model = buildProjectCoverage(
      coverage,
      project.id,
      project.scalingInfo?.stacks,
      { impliedBy },
    )
    return {
      fullyCoveredContracts: countFullyCoveredContracts(model.contracts),
      coverage: { units: model.summary.units, lines: model.summary.lines },
      projectCode: projectCodeNumbers(model),
      uniqueUnits: model.summary.uniqueUnits,
      contractEntries: model.contracts,
    }
  }
  return {
    strict: read('strict'),
    relaxed: read('relaxed'),
    reports: Object.fromEntries(
      Object.entries(scope.reports).map(([id, report]) => [
        id,
        {
          status: report.status,
          unlisted: report.unlisted,
          snapshots: report.snapshots.map((snapshot) => ({
            ...snapshot,
            url: `https://github.com/${snapshot.repository}/tree/${snapshot.commit}`,
            nodes: snapshot.nodes.map((node) => ({
              ...node,
              url:
                node.external === undefined && node.state !== 'unavailable'
                  ? `https://github.com/${snapshot.repository}/blob/${snapshot.commit}/${node.path}`
                  : undefined,
            })),
          })),
        },
      ]),
    ),
  }
}

/**
 * Disco serves every project with a discovered.json, but `hasDiscoUi` is only
 * derived for scaling projects, see adjustDiscoveryInfo. Privacy and DeFi
 * projects keep the template's false, so the base timestamp decides.
 */
function hasDiscoUi(project: {
  discoveryInfo?: {
    hasDiscoUi: boolean
    baseTimestamp: number | undefined
  }
}): boolean {
  const info = project.discoveryInfo
  return info?.hasDiscoUi === true || info?.baseTimestamp !== undefined
}

function getProjectHref(project: {
  slug: string
  scalingInfo?: unknown
  privacyInfo?: unknown
  defiInfo?: unknown
}): string | undefined {
  if (project.scalingInfo) return `/layer2s/projects/${project.slug}`
  if (project.privacyInfo) return `/privacy/projects/${project.slug}`
  if (project.defiInfo && env.CLIENT_SIDE_DEFI_ENABLED) {
    return `/defi/projects/${project.slug}`
  }
}
