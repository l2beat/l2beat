import { UnixTime } from '@l2beat/shared-pure'
import type { PostQuantumTvsChartData } from '~/server/features/post-quantum/getPostQuantumTvsChart'
import { optionToDays } from '~/utils/range/range'
import { POST_QUANTUM_CHART_RANGE } from './postQuantumConstants'

export function sumValues(values: Record<string, number>) {
  return Object.values(values).reduce((a, b) => a + b, 0)
}

export interface PostQuantumTvsStats {
  timestamp: number
  values: Record<string, number>
  usd: number
  change?: { ratio: number; since: number; rangeLabel: string }
}

/** The chart and Markdown compare the same two observed snapshots, even
 *  when a category has less history than the requested range. */
export function getPostQuantumTvsStats(
  chart: PostQuantumTvsChartData['chart'],
): PostQuantumTvsStats | undefined {
  const first = chart.find(([, values]) => values !== null)
  const last = chart.findLast(([, values]) => values !== null)
  if (!first?.[1] || !last?.[1]) return undefined

  const [timestamp, values] = last
  const usd = sumValues(values)
  const initial = sumValues(first[1])
  const elapsed = timestamp - first[0]
  return {
    timestamp,
    values,
    usd,
    change:
      elapsed > 0 && initial > 0
        ? {
            ratio: usd / initial - 1,
            since: first[0],
            rangeLabel: getRangeLabel(elapsed),
          }
        : undefined,
  }
}

function getRangeLabel(elapsed: number) {
  // The last point can trail the range's end by a sync delay.
  const rangeDays = optionToDays(POST_QUANTUM_CHART_RANGE) - 2
  if (elapsed >= rangeDays * UnixTime.DAY) return POST_QUANTUM_CHART_RANGE
  return elapsed >= UnixTime.DAY
    ? `${Math.floor(elapsed / UnixTime.DAY)}d`
    : `${Math.floor(elapsed / UnixTime.HOUR)}h`
}
