import { UnixTime } from '@l2beat/shared-pure'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'

export type FlowFilter = 'all' | RecentBn254Flow['direction']

export interface FlowTotal {
  usd: number
  count: number
}

export interface FlowColumn extends FlowTotal {
  /** The start of the minute */
  minute: number
  direction: RecentBn254Flow['direction']
  /** Newest first */
  flows: RecentBn254Flow[]
}

export interface FlowMinutes {
  /** How many minutes back the totals go: fewer than asked for where the list starts later */
  minutes: number
  /** Whole minutes, so the oldest one can reach further back than the totals */
  columns: FlowColumn[]
  totals: Record<RecentBn254Flow['direction'], FlowTotal>
}

/** The flows of the minutes before the newest block, summed per minute and direction */
export function getFlowMinutes(
  /** Newest first */
  flows: RecentBn254Flow[],
  {
    head,
    listedFrom,
    minutes: wanted,
  }: {
    head: number
    /** The first minute from which `flows` has every one */
    listedFrom: number
    minutes: number
  },
): FlowMinutes {
  const from = Math.max(head - wanted * UnixTime.MINUTE, listedFrom)
  const columns = new Map<string, FlowColumn>()
  const totals = {
    deposit: { usd: 0, count: 0 },
    withdrawal: { usd: 0, count: 0 },
  }
  for (const flow of flows) {
    const { direction, timestamp } = flow
    const minute = UnixTime.toStartOf(timestamp, 'minute')
    if (minute < UnixTime.toStartOf(from, 'minute')) continue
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
    add(column, flow)
    if (timestamp >= from) add(totals[direction], flow)
  }
  return {
    minutes: Math.max(1, Math.round((head - from) / UnixTime.MINUTE)),
    columns: [...columns.values()],
    totals,
  }
}

function add(total: FlowTotal, { valueUsd }: RecentBn254Flow) {
  total.usd += valueUsd
  total.count++
}

/** One Railgun log can deposit several tokens */
export function getFlowKey({ txHash, logIndex, symbol }: RecentBn254Flow) {
  return `${txHash}-${logIndex}-${symbol}`
}
