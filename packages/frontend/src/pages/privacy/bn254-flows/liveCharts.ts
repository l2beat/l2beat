import { UnixTime } from '@l2beat/shared-pure'
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { PrivacyFlowsChartResponse } from '~/server/features/privacy/getPrivacyFlowsChart'
import type { TvsChartByProjectsResponse } from '~/server/features/tvs/getTvsChartByProjects'
import { type ChartRange, rangeToResolution } from '~/utils/range/range'

/**
 * Moves a range that ends now along with the hourly data, keeping its length.
 * Around midnight 7D would start before the last day with a point per hour and
 * switch to six-hour points, so it starts on that day.
 */
export function followHourlyData(
  range: ChartRange,
  hourlyUntil: number | undefined,
): ChartRange {
  const [from, to] = range
  if (!endsNow(range)) return range
  const end = Math.max(to, hourlyUntil ?? to)
  if (from === null) return [null, end]
  const start = from + end - to
  if (to - from >= 8 * UnixTime.DAY) return [start, end]
  const firstHourlyDay =
    UnixTime.toStartOf(UnixTime.now(), 'day') - 7 * UnixTime.DAY
  return [Math.max(start, firstHourlyDay), end]
}

export function addLiveValue(
  data: TvsChartByProjectsResponse | undefined,
  live: LiveBn254Tracker | undefined,
  range: ChartRange,
): TvsChartByProjectsResponse | undefined {
  if (!data || !live || !endsNow(range)) return data
  // The live value builds on this hour, and a newer one can have other prices.
  const history = data.chart.filter(([time]) => time <= live.tvsTimestamp)
  const last = history.at(-1)?.[0]
  const step = UnixTime.periodToSeconds(rangeToResolution(range))
  if (last === undefined || last < live.tvsTimestamp - step) {
    return data
  }
  const values = Object.fromEntries(
    live.protocols.map((p) => [p.id, p.valueSecured ?? null]),
  )
  return {
    chart: cutToRange([...history, [live.head.timestamp, values]], live, range),
    syncedUntil: live.head.timestamp,
  }
}

export function addLiveHours(
  data: PrivacyFlowsChartResponse | undefined,
  live: LiveBn254Tracker | undefined,
  range: ChartRange,
): (PrivacyFlowsChartResponse & { countedTo?: number }) | undefined {
  const syncedUntil = data?.syncedUntil
  if (!data || !live || syncedUntil === undefined || !endsNow(range)) {
    return data
  }
  const chart = data.chart.filter(([timestamp]) => timestamp <= syncedUntil)
  const last = chart.at(-1)?.[0]
  if (last === undefined) return data
  const resolution = rangeToResolution(range)
  const step = UnixTime.periodToSeconds(resolution)
  const next = last + step
  const hours = live.flowHours.filter(({ hour }) => hour >= next)
  if (hours[0]?.hour !== next) return data

  for (const hour of hours) {
    const start = UnixTime.toStartOf(hour.hour, resolution)
    const previous = chart.at(-1)
    if (previous && previous[0] === start) {
      previous[1] += hour.depositsCount
      previous[2] += hour.withdrawalsCount
      previous[3] += hour.depositsUsd
      previous[4] += hour.withdrawalsUsd
    } else {
      chart.push([
        start,
        hour.depositsCount,
        hour.withdrawalsCount,
        hour.depositsUsd,
        hour.withdrawalsUsd,
      ])
    }
  }
  const missingLiveFlows = live.protocols.some(
    (p) => typeof p.flows === 'object' && live.hourlyProtocolIds.includes(p.id),
  )
  const completeThrough =
    missingLiveFlows && live.flowsUntil !== undefined
      ? Math.max(last, UnixTime.toStartOf(live.flowsUntil, resolution) - step)
      : UnixTime.toStartOf(live.head.timestamp, resolution)
  return {
    chart: cutToRange(chart, live, range),
    syncedUntil: completeThrough,
    countedTo: live.head.timestamp,
  }
}

/** The range controls end a past day a second before midnight, and now on a full hour. */
function endsNow([, to]: ChartRange) {
  return UnixTime.isFull(UnixTime(to), 'hour')
}

/** The live points make the last 24 hours longer, so they start later. */
function cutToRange<T extends [timestamp: number, ...unknown[]]>(
  chart: T[],
  live: LiveBn254Tracker,
  [from, to]: ChartRange,
): T[] {
  if (from === null || to - from !== UnixTime.DAY) return chart
  const start =
    UnixTime.toStartOf(UnixTime(live.head.timestamp), 'hour') - UnixTime.DAY
  return chart.filter(([timestamp]) => timestamp >= start)
}
