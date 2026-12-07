import { UnixTime } from '@l2beat/shared-pure'
import type { PrivacyFlowsChartPoint } from '~/server/features/privacy/getPrivacyFlowsChart'
import type { ChartResolution } from '~/utils/range/range'

/** With more, a pair of bars gets too thin to tell apart on a phone. */
const MAX_BARS = 92

const BAR_PERIODS = [
  UnixTime.HOUR,
  UnixTime.SIX_HOURS,
  UnixTime.DAY,
  7 * UnixTime.DAY,
  30 * UnixTime.DAY,
]

export interface FlowPeriod {
  from: number
  /** Exclusive. */
  to: number
  /** Sums over the period, in the chart point's order. */
  flows: [
    depositsCount: number,
    withdrawalsCount: number,
    depositsValueUsd: number,
    withdrawalsValueUsd: number,
  ]
}

/**
 * Sums the points into periods long enough to draw as bars. Periods are
 * counted back from the end of the synced data, not from calendar days or
 * weeks: a period that has only started would look like a drop in flows. So
 * only the first period, and the last unsynced one, can be shorter.
 */
export function mergeFlowPeriods(
  points: PrivacyFlowsChartPoint[],
  resolution: ChartResolution,
  syncedUntil: number | undefined,
): FlowPeriod[] {
  const first = points[0]
  const last = points.at(-1)
  if (!first || !last) return []

  const step = UnixTime.periodToSeconds(resolution)
  const start = first[0]
  const end = last[0] + step
  const barPeriod = getBarPeriod(end - start, step)
  const anchor = Math.min((syncedUntil ?? last[0]) + step, end)

  const periods: FlowPeriod[] = []
  for (const [timestamp, ...flows] of points) {
    const current = periods.at(-1)
    if (current && timestamp < current.to) {
      current.flows = [
        current.flows[0] + flows[0],
        current.flows[1] + flows[1],
        current.flows[2] + flows[2],
        current.flows[3] + flows[3],
      ]
      continue
    }
    const from =
      anchor + Math.floor((timestamp - anchor) / barPeriod) * barPeriod
    periods.push({
      from: Math.max(from, start),
      to: Math.min(from + barPeriod, end),
      flows,
    })
  }
  return periods
}

function getBarPeriod(span: number, step: number) {
  const periods = BAR_PERIODS.filter((period) => period >= step)
  return (
    periods.find((period) => span / period <= MAX_BARS) ??
    periods.at(-1) ??
    step
  )
}
