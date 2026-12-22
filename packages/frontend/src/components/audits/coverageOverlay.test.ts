import { expect } from 'earl'
import type {
  AuditsCoverageHistory,
  AuditsCoverageHistoryPoint,
} from '~/server/features/audits/types'
import { overlayHistories } from './coverageOverlay'

describe(overlayHistories.name, () => {
  it('holds each value between its own points and lists an event once', () => {
    const shared = point(20, 50, ['a'])
    const strict = history([point(10, 90), shared, point(40, 30)])
    const relaxed = history([
      point(10, 90),
      shared,
      point(30, 5, ['b']),
      point(40, 5),
    ])

    const overlay = overlayHistories([strict, relaxed])

    expect(
      overlay.map(({ timestamp, values, reports }) => [
        timestamp,
        values.map((value) => value.lines.uncovered),
        reports.map((report) => report.id),
      ]),
    ).toEqual([
      [10, [90, 90], []],
      [20, [50, 50], ['a']],
      [30, [50, 5], ['b']],
      [40, [30, 5], []],
    ])
  })
})

function history(points: AuditsCoverageHistoryPoint[]): AuditsCoverageHistory {
  return { launch: 10, points, undatedReports: [] }
}

function point(
  timestamp: number,
  uncovered: number,
  reports: string[] = [],
): AuditsCoverageHistoryPoint {
  return {
    timestamp,
    percent: 0,
    lines: { total: 100, covered: 100 - uncovered, uncovered },
    units: { identical: 0, differs: 0, unaudited: 0 },
    contracts: 1,
    withoutSource: 0,
    reports: reports.map((id) => ({
      id,
      title: id,
      auditor: 'Auditor',
      url: '',
      origin: 'own',
      collectionName: 'Own',
    })),
    changes: [],
  }
}
