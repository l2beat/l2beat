import { UnixTime } from '@l2beat/shared-pure'
import type { Bn254DayFlows } from '~/server/features/privacy/bn254-flows/getBn254DayFlows'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'

export type FlowFilter = 'all' | RecentBn254Flow['direction']

export interface FlowTotal {
  usd: number
  count: number
}

export interface FlowColumn extends FlowTotal {
  /** Counted since the epoch, as everywhere in the chart */
  minute: number
  direction: RecentBn254Flow['direction']
  /** Newest first */
  flows: RecentBn254Flow[]
}

export interface FlowMinutes {
  columns: FlowColumn[]
  /** Whether a minute has all its flows. One that has none can be quiet, or missing */
  isKnown: (minute: number) => boolean
}

export function toMinute(timestamp: number) {
  return Math.floor(timestamp / UnixTime.MINUTE)
}

/**
 * The flows summed per minute and direction: the live ones, and before them
 * those of the day. Leaves out minutes that miss some.
 */
export function getFlowMinutes({
  live,
  day,
  filter,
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
}): FlowMinutes {
  const liveFrom = toMinute(live.from + UnixTime.MINUTE - 1)
  const liveTo = toMinute(live.to)
  const known = (day?.known ?? []).map(({ from, toExclusive }) => ({
    from: toMinute(from),
    toExclusive: toMinute(toExclusive),
  }))
  const isLive = (minute: number) => minute >= liveFrom && minute <= liveTo
  const isKnown = (minute: number) =>
    isLive(minute) ||
    known.some((k) => minute >= k.from && minute < k.toExclusive)

  const columns = new Map<string, FlowColumn>()
  const add = (flow: RecentBn254Flow, minute: number) => {
    const { direction, valueUsd } = flow
    if (filter !== 'all' && filter !== direction) return
    const key = `${minute}-${direction}`
    const column = columns.get(key) ?? {
      minute,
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
    const minute = toMinute(flow.timestamp)
    if (isLive(minute)) add(flow, minute)
  }
  // The live ones are newer: a reorg can have changed them since
  for (const flow of day?.flows ?? []) {
    const minute = toMinute(flow.timestamp)
    if (!isLive(minute) && isKnown(minute)) add(flow, minute)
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
