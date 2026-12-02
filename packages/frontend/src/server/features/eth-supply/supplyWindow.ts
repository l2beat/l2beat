import {
  type ChartRangePredefinedOption,
  optionToDays,
} from '~/utils/range/range'
import type { EthSupplyDay } from './types'

export type EconomicsRange = Extract<
  ChartRangePredefinedOption,
  '30d' | '90d' | '1y' | 'max'
>

/** The range's last days, the latest included. */
export function sliceRange(
  days: EthSupplyDay[],
  range: EconomicsRange,
): EthSupplyDay[] {
  const count = optionToDays(range)
  return count === null ? days : days.slice(-count)
}

export interface WindowSummary {
  days: number
  issued: number
  burned: number
  net: number
  burnPerDay: number
  /** Net issuance over the supply the window started with, per year */
  annualizedRate: number
  /** Burned over issued */
  burnOffset: number
}

export function summarize(days: EthSupplyDay[]): WindowSummary {
  let issued = 0
  let burned = 0
  for (const d of days) {
    issued += d.issuance
    burned += d.burn
  }
  const net = issued - burned
  const first = days[0]
  const startSupply = first
    ? first.totalSupply - first.issuance + first.burn
    : 0
  return {
    days: days.length,
    issued,
    burned,
    net,
    burnPerDay: days.length > 0 ? burned / days.length : 0,
    annualizedRate:
      startSupply > 0 && days.length > 0
        ? (net / startSupply) * (365 / days.length)
        : 0,
    burnOffset: issued > 0 ? burned / issued : 0,
  }
}

export interface FlowRow {
  timestamp: number
  until: number
  days: number
  /** Per day */
  issuance: number
  burn: number
  net: number
}

/**
 * The day's price is from its start, so it values the supply the day started
 * with, not the one it ended with.
 */
export function getMarketCapUsd(day: EthSupplyDay, priceUsd: number): number {
  return priceUsd * (day.totalSupply - day.issuance + day.burn)
}

/** Daily rows up to 120 days, weekly averages beyond, ending on the last day. */
export function getFlowRows(days: EthSupplyDay[]): FlowRow[] {
  const bucket = days.length > 120 ? 7 : 1
  const head = days.length % bucket
  const rows: FlowRow[] = []
  if (head > 0) rows.push(toFlowRow(days.slice(0, head)))
  for (let i = head; i < days.length; i += bucket) {
    rows.push(toFlowRow(days.slice(i, i + bucket)))
  }
  return rows
}

function toFlowRow(days: EthSupplyDay[]): FlowRow {
  const { issued, burned, net } = summarize(days)
  return {
    timestamp: days[0]?.timestamp ?? 0,
    until: days.at(-1)?.timestamp ?? 0,
    days: days.length,
    issuance: issued / days.length,
    burn: burned / days.length,
    net: net / days.length,
  }
}
