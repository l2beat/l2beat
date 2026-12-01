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
 * A row holds the supply as its day starts and the flows of the day before,
 * so it gives that day's flows and the supply at its end. The series ends at
 * a gap or a row without flows, as the supply past it is unknown.
 */
export function toSupplyDays(
  rows: EthereumSupplyDailyRecord[],
  ethPrices: Map<number, number>,
): EthSupplyDay[] {
  const days: EthSupplyDay[] = []
  for (const [i, row] of rows.entries()) {
    const previous = rows[i - 1]
    if (!previous) continue
    if (
      row.timestamp !== previous.timestamp + DAY ||
      row.issuance === null ||
      row.burn === null
    ) {
      if (days.length > 0) break
      continue
    }
    days.push({
      timestamp: previous.timestamp,
      totalSupply: round(row.supply, 2),
      issuance: round(row.issuance, 4),
      burn: round(row.burn, 4),
      ethPriceUsd: ethPrices.get(previous.timestamp) ?? null,
    })
  }
  return days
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
