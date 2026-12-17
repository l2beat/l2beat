import type { EthereumSupplyDailyRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import type { EthSupplyDay, EthSupplyRecordDay } from './types'

const DAY = UnixTime.DAY

/**
 * A day's issuance needs the next day's validator snapshot, so the supply
 * normally ends two days back. A day more leaves room for the indexers' run
 * after midnight.
 */
const STALE_AFTER = 3 * DAY

/**
 * A day's flows are stored on the next row. Takes the newest run of
 * consecutive days with flows, so a gap drops only the days before it.
 */
export function toSupplyDays(
  rows: EthereumSupplyDailyRecord[],
  ethPrices: Map<number, number>,
): EthSupplyDay[] {
  const days: EthSupplyDay[] = []
  for (let i = rows.length - 2; i >= 0; i--) {
    const row = rows[i]
    const next = rows[i + 1]
    if (
      !row ||
      next?.timestamp !== row.timestamp + DAY ||
      // Not a number on a database without the flow columns yet, too
      typeof next.previousDayIssuance !== 'number' ||
      typeof next.previousDayBurn !== 'number'
    ) {
      if (days.length > 0) break
      continue
    }
    days.push({
      timestamp: row.timestamp,
      supplyAtStart: round(row.supply, 2),
      issuance: round(next.previousDayIssuance, 4),
      burn: round(next.previousDayBurn, 4),
      ethPriceUsd: ethPrices.get(row.timestamp) ?? null,
    })
  }
  return days.reverse()
}

/** The day with the highest value, and the first day of the series. */
export function getRecordDay(
  days: EthSupplyDay[],
  value: (day: EthSupplyDay) => number,
): EthSupplyRecordDay | undefined {
  const first = days[0]
  if (!first) return undefined
  let record = first
  for (const day of days) {
    if (value(day) > value(record)) record = day
  }
  return {
    timestamp: record.timestamp,
    value: value(record),
    since: first.timestamp,
  }
}

export function isStale(lastDay: number, now: number): boolean {
  return UnixTime.toStartOf(now, 'day') - lastDay > STALE_AFTER
}

function round(value: number, decimals: number) {
  const scale = 10 ** decimals
  return Math.round(value * scale) / scale
}
