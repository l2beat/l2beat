import { UnixTime } from '@l2beat/shared-pure'
import type { Bn254DayFlows } from '~/server/features/privacy/bn254-flows/getBn254DayFlows'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { parseTimestamp } from '~/utils/dates'

export type FlowFilter = 'all' | RecentBn254Flow['direction']

export interface FlowTotal {
  usd: number
  count: number
}

export interface FlowColumn extends FlowTotal {
  /** In the layout: its minutes, counted since the epoch */
  place: number
  direction: RecentBn254Flow['direction']
  /** Newest first */
  flows: RecentBn254Flow[]
}

export interface FlowMinutes {
  columns: FlowColumn[]
  /** Whether a place has all its flows. One that has none can be quiet, or missing */
  isKnown: (place: number) => boolean
}

export function toPlace(timestamp: number, minutes: number) {
  return Math.floor(timestamp / (minutes * UnixTime.MINUTE))
}

/** "14:31 UTC", or "14:30–14:32 UTC" where a column has more than that minute */
export function formatPlace(place: number, minutes: number) {
  const timeOf = (at: number) =>
    parseTimestamp(at * minutes * UnixTime.MINUTE).time
  return minutes === 1
    ? `${timeOf(place)} UTC`
    : `${timeOf(place)}–${timeOf(place + 1)} UTC`
}

/**
 * The flows summed per column and direction: the live ones, and before them
 * those of the day. Leaves out columns that miss some.
 */
export function getFlowMinutes({
  live,
  day,
  filter,
  minutes,
}: {
  live: {
    /** Newest first */
    flows: RecentBn254Flow[]
    /** From when on `flows` has every one */
    from: number
    /** The newest block */
    to: number
  }
  day: Bn254DayFlows | undefined
  filter: FlowFilter
  /** In a column */
  minutes: number
}): FlowMinutes {
  const firstWhole = (timestamp: number) =>
    toPlace(timestamp + minutes * UnixTime.MINUTE - 1, minutes)
  const liveFrom = firstWhole(live.from)
  const liveTo = toPlace(live.to, minutes)
  const known = (day?.known ?? []).map(({ from, toExclusive }) => ({
    from: firstWhole(from),
    toExclusive: toPlace(toExclusive, minutes),
  }))
  const isLive = (place: number) => place >= liveFrom && place <= liveTo
  // The day can be read after the live flows, and what is past them is still to come
  const isKnown = (place: number) =>
    place <= liveTo &&
    (isLive(place) ||
      known.some((k) => place >= k.from && place < k.toExclusive))

  const columns = new Map<string, FlowColumn>()
  const add = (flow: RecentBn254Flow, place: number) => {
    const { direction, valueUsd } = flow
    if (filter !== 'all' && filter !== direction) return
    const key = `${place}-${direction}`
    const column = columns.get(key) ?? {
      place,
      direction,
      flows: [],
      usd: 0,
      count: 0,
    }
    columns.set(key, column)
    column.flows.push(flow)
    column.usd += valueUsd
    column.count++
  }
  for (const flow of live.flows) {
    const place = toPlace(flow.timestamp, minutes)
    if (isLive(place)) add(flow, place)
  }
  // The live ones are newer: a reorg can have changed them since
  for (const flow of day?.flows ?? []) {
    const place = toPlace(flow.timestamp, minutes)
    if (!isLive(place) && isKnown(place)) add(flow, place)
  }
  return { columns: [...columns.values()], isKnown }
}

export function getTotals(columns: FlowColumn[]) {
  const totals = {
    deposit: { usd: 0, count: 0 },
    withdrawal: { usd: 0, count: 0 },
  }
  for (const { direction, usd, count } of columns) {
    totals[direction].usd += usd
    totals[direction].count += count
  }
  return totals
}

/** One Railgun log can deposit several tokens */
export function getFlowKey({ txHash, logIndex, symbol }: RecentBn254Flow) {
  return `${txHash}-${logIndex}-${symbol}`
}
