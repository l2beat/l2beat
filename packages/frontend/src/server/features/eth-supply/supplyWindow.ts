import { UnixTime } from '@l2beat/shared-pure'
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

export function getSupplyAtEnd(day: EthSupplyDay): number {
  return day.supplyAtStart + day.issuance - day.burn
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
  const startSupply = days[0]?.supplyAtStart ?? 0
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
  /** Where the row's column stands on the x axis */
  center: number
  days: number
  /** Per day */
  issuance: number
  burn: number
  net: number
}

export interface FlowRows {
  /** Days per row */
  bucket: number
  rows: FlowRow[]
}

/**
 * Daily rows up to 120 days, weekly averages beyond, ending on the last day.
 * Days short of a first full week are left out, so every week is as wide.
 */
export function getFlowRows(days: EthSupplyDay[]): FlowRows {
  const bucket = days.length > 120 ? 7 : 1
  const rows: FlowRow[] = []
  for (let i = days.length % bucket; i < days.length; i += bucket) {
    rows.push(toFlowRow(days.slice(i, i + bucket)))
  }
  return { bucket, rows }
}

function toFlowRow(days: EthSupplyDay[]): FlowRow {
  const { issued, burned, net } = summarize(days)
  const timestamp = days[0]?.timestamp ?? 0
  return {
    timestamp,
    until: days.at(-1)?.timestamp ?? 0,
    center: timestamp + Math.floor((days.length - 1) / 2) * UnixTime.DAY,
    days: days.length,
    issuance: issued / days.length,
    burn: burned / days.length,
    net: net / days.length,
  }
}
