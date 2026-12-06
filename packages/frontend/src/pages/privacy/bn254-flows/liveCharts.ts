import { UnixTime } from '@l2beat/shared-pure'
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { PrivacyFlowsChartResponse } from '~/server/features/privacy/getPrivacyFlowsChart'
import type { TvsChartByProjectsResponse } from '~/server/features/tvs/getTvsChartByProjects'
import { type ChartRange, rangeToResolution } from '~/utils/range/range'

/**
 * Moves a range that ends now along with the hourly data, keeping its length.
 * Around midnight 7D would start before the last day with a point per hour and
 * stop being live, so it starts on that day.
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

/**
 * Continues the hourly values with the live one. Only on charts with a point
 * per hour: on longer ranges the newest minutes would not be visible.
 */
export function addLiveValue(
  data: TvsChartByProjectsResponse | undefined,
  live: LiveBn254Tracker | undefined,
  range: ChartRange,
): TvsChartByProjectsResponse | undefined {
  if (!data || !live || !showsLive(range)) return data
  // The live value builds on this hour, and a newer one can have other prices.
  const hourly = data.chart.filter(([time]) => time <= live.tvsTimestamp)
  const last = hourly.at(-1)?.[0]
  // One hour of slack, for while the chart loads an hour that just landed.
  if (last === undefined || last < live.tvsTimestamp - UnixTime.HOUR) {
    return data
  }
  const values = Object.fromEntries(
    live.protocols.map((p) => [p.id, p.valueSecured ?? null]),
  )
  return {
    chart: cutToRange([...hourly, [live.head.timestamp, values]], live, range),
    syncedUntil: live.head.timestamp,
  }
}

/**
 * Continues the hours every protocol has synced with the live ones. The last
 * one is still running, so it is past `syncedUntil` and ends at `countedTo`.
 */
export function addLiveHours(
  data: PrivacyFlowsChartResponse | undefined,
  live: LiveBn254Tracker | undefined,
  range: ChartRange,
): (PrivacyFlowsChartResponse & { countedTo?: number }) | undefined {
  const syncedUntil = data?.syncedUntil
  if (!data || !live || syncedUntil === undefined || !showsLive(range)) {
    return data
  }
  const synced = data.chart.filter(([timestamp]) => timestamp <= syncedUntil)
  const last = synced.at(-1)?.[0]
  if (last === undefined) return data
  const hours = live.flowHours.filter(({ hour }) => hour > last)
  const runningHour = hours.at(-1)?.hour
  if (runningHour === undefined || hours[0]?.hour !== last + UnixTime.HOUR) {
    return data
  }
  return {
    chart: cutToRange(
      [
        ...synced,
        ...hours.map((h): PrivacyFlowsChartResponse['chart'][number] => [
          h.hour,
          h.depositsCount,
          h.withdrawalsCount,
          h.depositsUsd,
          h.withdrawalsUsd,
        ]),
      ],
      live,
      range,
    ),
    syncedUntil: runningHour - UnixTime.HOUR,
    countedTo: live.head.timestamp,
  }
}

function showsLive(range: ChartRange) {
  return endsNow(range) && rangeToResolution(range) === 'hour'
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
