import uniqBy from 'lodash/uniqBy'
import type {
  AuditsCoverageHistory,
  AuditsCoverageHistoryPoint,
} from '~/server/features/audits/types'

/** A moment at which any of the overlaid histories has a point. */
export interface CoverageOverlayPoint
  extends Pick<
    AuditsCoverageHistoryPoint,
    'timestamp' | 'reports' | 'changes'
  > {
  /** The point in effect in each history, in the order of the histories. */
  values: AuditsCoverageHistoryPoint[]
}

/**
 * Several histories on one time axis. They share the launch and the present
 * but not every event, as an audit can count in one reading only, so each
 * event is listed once and each history holds its value in between.
 */
export function overlayHistories(
  histories: AuditsCoverageHistory[],
): CoverageOverlayPoint[] {
  const timestamps = new Set(
    histories.flatMap(({ points }) => points.map((point) => point.timestamp)),
  )
  return [...timestamps]
    .sort((a, b) => a - b)
    .map((timestamp) => {
      const values = histories.flatMap(
        ({ points }) =>
          points.findLast((point) => point.timestamp <= timestamp) ??
          points.slice(0, 1),
      )
      const events = values.filter((point) => point.timestamp === timestamp)
      return {
        timestamp,
        values,
        reports: uniqBy(
          events.flatMap((point) => point.reports),
          (report) => report.id,
        ),
        changes: uniqBy(
          events.flatMap((point) => point.changes),
          (change) => `${change.address} ${change.kind}`,
        ),
      }
    })
}
