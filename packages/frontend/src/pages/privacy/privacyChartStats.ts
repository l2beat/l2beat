import { rangeToOption } from '~/components/core/chart/utils/rangeToOption'
import type { PrivacyFlowsChartPoint } from '~/server/features/privacy/getPrivacyFlowsChart'
import type { ChartRange } from '~/utils/range/range'
import { rangeToDays } from '~/utils/range/rangeToDays'
import type { PrivacyFlowsMetric } from './project/components/PrivacyFlowsMetricControls'

/** How a change over the range names it, e.g. "1y". */
export function getRangeLabel(range: ChartRange) {
  const [from, to] = range
  // rangeToOption calls a Max range "custom" once its end falls on yesterday.
  if (from === null) return 'all time'
  const option = rangeToOption(range, ['24h', '7d', '30d', '90d', '1y'])
  if (option !== 'custom' && option !== 'max') return option
  // The calendar ends a past day a second before midnight.
  return `${rangeToDays([from, to + 1])}d`
}

/**
 * The latest total across projects, and its change since the range's first
 * point. Projects index at different times, and a missing value cannot be told
 * apart from a zero balance, so both ends must hold every project with data:
 * a partial closing row would read as a drop, a partial opening one as growth.
 */
export function getTvlStats(
  chart: [number, Record<string, number | null>][] | undefined,
) {
  if (!chart) return undefined
  const projectsWithData = new Set(
    chart.flatMap(([, values]) =>
      Object.keys(values).filter((project) => values[project] !== null),
    ),
  )
  const isComplete = (values: Record<string, number | null>) =>
    [...projectsWithData].every((project) => values[project] !== null)
  const sumRow = (values: Record<string, number | null>) =>
    Object.values(values).reduce<number>((sum, value) => sum + (value ?? 0), 0)

  const last = chart.findLast(([, values]) => isComplete(values))
  if (projectsWithData.size === 0 || !last) return undefined
  const total = sumRow(last[1])
  const first = chart.find(([, values]) =>
    Object.values(values).some((value) => value !== null),
  )
  const start =
    first && first !== last && isComplete(first[1]) ? sumRow(first[1]) : 0
  return { total, change: start > 0 ? total / start - 1 : undefined }
}

/**
 * Deposits and withdrawals over the range. Periods after `syncedUntil` are
 * still being indexed, so counting them would understate the totals.
 */
export function getFlowTotals(
  chart: PrivacyFlowsChartPoint[] | undefined,
  syncedUntil: number | undefined,
  metric: PrivacyFlowsMetric,
) {
  const synced = chart?.filter(
    ([timestamp]) => syncedUntil === undefined || timestamp <= syncedUntil,
  )
  if (!synced || synced.length === 0) return undefined
  const totals = { deposits: 0, withdrawals: 0 }
  for (const point of synced) {
    const [, depositsCount, withdrawalsCount, depositsUsd, withdrawalsUsd] =
      point
    totals.deposits += metric === 'count' ? depositsCount : depositsUsd
    totals.withdrawals += metric === 'count' ? withdrawalsCount : withdrawalsUsd
  }
  return totals
}
