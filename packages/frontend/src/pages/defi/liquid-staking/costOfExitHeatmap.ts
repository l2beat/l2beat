import type { LiquidStakingCostOfExitPoint } from '~/server/features/defi/liquid-staking/getLiquidStakingCharts'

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

export const NO_PRICED_EXIT: CostOfExitBand = {
  label: 'No priced exit',
  color: 'var(--surface-secondary)',
}

export function getCostOfExitBand(days: number | null): CostOfExitBand {
  if (days === null) return NO_PRICED_EXIT
  return COST_OF_EXIT_BANDS.find((band) => days < band.under) ?? NO_PRICED_EXIT
}

/** Consecutive days in one band. */
export interface HeatmapSegment {
  start: number
  length: number
  band: CostOfExitBand
}

export interface HeatmapRow {
  key: string
  /** One per day, null when no exit was priced. */
  values: (number | null)[]
  /** Days whose value counts requests still queued, at an estimated wait. */
  estimated: Set<number>
  segments: HeatmapSegment[]
  /** Over the days with a value; null when none has one. */
  median: number | null
}

/**
 * A row per key, cheapest first by the median over the range, so the order
 * reads as a ranking. Rows without any value go last and stay, all grey:
 * a protocol with no priced exit is shown as such, not left out.
 */
export function getHeatmapRows(
  points: LiquidStakingCostOfExitPoint[],
  keys: string[],
): HeatmapRow[] {
  const rows = keys.map((key): HeatmapRow => {
    const values = points.map((point) => point.projects[key] ?? null)
    const estimated = new Set<number>()
    points.forEach((point, i) => {
      if (point.estimated.includes(key)) estimated.add(i)
    })
    return {
      key,
      values,
      estimated,
      segments: getSegments(values),
      median: getMedian(values),
    }
  })
  return rows.sort(
    (a, b) =>
      (a.median ?? Number.POSITIVE_INFINITY) -
      (b.median ?? Number.POSITIVE_INFINITY),
  )
}

function getSegments(values: (number | null)[]): HeatmapSegment[] {
  const segments: HeatmapSegment[] = []
  for (const [i, value] of values.entries()) {
    const band = getCostOfExitBand(value)
    const last = segments.at(-1)
    if (last?.band === band) last.length++
    else segments.push({ start: i, length: 1, band })
  }
  return segments
}

function getMedian(values: (number | null)[]): number | null {
  const sorted = values.filter((value) => value !== null).sort((a, b) => a - b)
  if (sorted.length === 0) return null
  const middle = Math.floor(sorted.length / 2)
  const upper = sorted[middle] ?? 0
  return sorted.length % 2 === 1
    ? upper
    : ((sorted[middle - 1] ?? upper) + upper) / 2
}
