import type { LiquidStakingCostOfExitPoint } from '~/server/features/defi/liquid-staking/getLiquidStakingCharts'
import { median } from '~/utils/math'

export interface CostOfExitBand {
  label: string
  color: string
}

/** Cheapest first; a value falls in the first band whose bound it is under. */
export const COST_OF_EXIT_BANDS: (CostOfExitBand & { under: number })[] = [
  { under: 1, label: 'Under 1 day', color: 'var(--chart-exit-1)' },
  { under: 7, label: '1–7 days', color: 'var(--chart-exit-2)' },
  { under: 30, label: '1–4 weeks', color: 'var(--chart-exit-3)' },
  { under: 90, label: '1–3 months', color: 'var(--chart-exit-4)' },
  {
    under: Number.POSITIVE_INFINITY,
    label: 'Over 3 months',
    color: 'var(--chart-exit-5)',
  },
]

/** A day on which none of the protocol's tracked exit routes had a price. */
export const NO_PRICED_EXIT: CostOfExitBand = {
  label: 'No priced exit',
  color: 'var(--surface-secondary)',
}

/**
 * Every day of a protocol none of whose exit routes is read: nothing was
 * measured, which says nothing about how it exits.
 */
export const EXIT_NOT_TRACKED: CostOfExitBand = {
  label: 'Exit not tracked',
  color: 'var(--surface-secondary)',
}

/** A NaN, which no band holds, shows as unpriced rather than as a cost. */
export function getCostOfExitBand(days: number | null): CostOfExitBand {
  if (days === null) return NO_PRICED_EXIT
  return COST_OF_EXIT_BANDS.find((band) => days < band.under) ?? NO_PRICED_EXIT
}

/** What a row shows for its protocol, whatever the label is. */
export interface HeatmapSeries<Label> {
  key: string
  label: Label
  /** None of its exit routes is read, so it is never priced. */
  untracked: boolean
}

/** Consecutive days in one band. */
export interface HeatmapSegment {
  start: number
  length: number
  band: CostOfExitBand
}

export interface HeatmapRow<Label> extends HeatmapSeries<Label> {
  /** One per day, null when no exit was priced. */
  values: (number | null)[]
  /** Days whose value counts requests still queued, at an estimated wait. */
  estimated: Set<number>
  segments: HeatmapSegment[]
  /** Over the days with a value; null when none has one. */
  median: number | null
}

export interface Heatmap<Label> {
  /** The start of each day, one per cell. */
  days: number[]
  rows: HeatmapRow<Label>[]
}

/**
 * A row per series, cheapest first by the median over the range, so the
 * order reads as a ranking. Rows without any value go last, those whose exit
 * is not tracked after those with no priced exit, and stay: a protocol
 * without a priced exit is shown as such, not left out.
 */
export function getHeatmap<Label>(
  points: LiquidStakingCostOfExitPoint[],
  series: HeatmapSeries<Label>[],
): Heatmap<Label> {
  const rows = series.map((s): HeatmapRow<Label> => {
    const values = points.map((point) =>
      s.untracked ? null : (point.projects[s.key] ?? null),
    )
    const estimated = new Set<number>()
    points.forEach((point, i) => {
      if (!s.untracked && point.estimated.includes(s.key)) estimated.add(i)
    })
    return {
      ...s,
      values,
      estimated,
      segments: getSegments(values, s.untracked),
      median: median(values.filter((value) => value !== null)) ?? null,
    }
  })
  rows.sort(
    (a, b) =>
      (a.median ?? Number.POSITIVE_INFINITY) -
        (b.median ?? Number.POSITIVE_INFINITY) ||
      Number(a.untracked) - Number(b.untracked),
  )
  return { days: points.map((point) => point.timestamp), rows }
}

function getSegments(
  values: (number | null)[],
  untracked: boolean,
): HeatmapSegment[] {
  if (untracked) {
    return [{ start: 0, length: values.length, band: EXIT_NOT_TRACKED }]
  }
  const segments: HeatmapSegment[] = []
  for (const [i, value] of values.entries()) {
    const band = getCostOfExitBand(value)
    const last = segments.at(-1)
    if (last?.band === band) last.length++
    else segments.push({ start: i, length: 1, band })
  }
  return segments
}
