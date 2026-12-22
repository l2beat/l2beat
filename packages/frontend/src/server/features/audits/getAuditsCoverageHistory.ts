import type { ProjectAuditCoverage, ProjectAuditScope } from '@l2beat/config'
import type { AuditsReadingMode } from '~/components/audits/AuditsReadingMode'
import { toReportRef } from './coverage/coverageReports'
import type { AuditsCoverageHistory, AuditsCoverageHistoryPoint } from './types'

type RawHistory = NonNullable<ProjectAuditCoverage['history']>

/**
 * The coverage history of one mode as the chart shows it, or undefined for a
 * scope generated without histories. `coverage` has to know the reports of
 * the mode's reading: they are linked like everywhere else. The raw `none`
 * status is shown as unaudited.
 */
export function getAuditsCoverageHistory(
  coverage: ProjectAuditCoverage,
  projectId: string,
  stackCollection: string | undefined,
  scope: Pick<ProjectAuditScope, 'history'> | undefined,
  mode: AuditsReadingMode,
): AuditsCoverageHistory | undefined {
  if (scope?.history === undefined) return undefined
  const history: RawHistory = {
    launch: scope.history.launch,
    ...scope.history[mode],
  }
  const ref = (id: string) =>
    toReportRef(coverage, id, projectId, stackCollection)
  return {
    launch: history.launch,
    points: history.points.map(
      (point): AuditsCoverageHistoryPoint => ({
        timestamp: point.timestamp,
        percent:
          point.lines.total === 0
            ? 0
            : (100 * point.lines.covered) / point.lines.total,
        lines: {
          ...point.lines,
          uncovered: point.lines.total - point.lines.covered,
        },
        units: {
          identical: point.units.identical,
          differs: point.units.differs,
          unaudited: point.units.none,
        },
        contracts: point.contracts,
        withoutSource: point.withoutSource,
        reports: (point.reports ?? []).map(ref),
        changes: point.changes ?? [],
      }),
    ),
    undatedReports: history.undatedReports.map(ref),
  }
}
