import type {
  EthereumStakingDailyRecord,
  GasFeesDailyRecord,
} from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { toEth } from '~/server/features/defi/liquid-staking/computeLiquidStakingCharts'
import type { EthSupplyDay, EthSupplyRecordDay } from './types'

const DAY = UnixTime.DAY

/**
 * A day's issuance needs the next day's validator snapshot, so the supply
 * normally ends two days back. A day more leaves room for the indexers' run
 * after midnight.
 */
const STALE_AFTER = 3 * DAY

/**
 * Net consensus-layer issuance of each day whose next day has a record too:
 * the change in what validators hold, less the ETH that moved in or out.
 */
export function getDailyIssuance(
  records: EthereumStakingDailyRecord[],
): Map<number, number> {
  const byDay = new Map(records.map((r) => [r.timestamp, r]))
  // A credited deposit sits in a balance or, from Electra, the pending queue.
  const held = (r: EthereumStakingDailyRecord) =>
    r.totalBalance + (r.pendingDeposits ?? 0n)
  const issuance = new Map<number, number>()
  for (const start of records) {
    const end = byDay.get(start.timestamp + DAY)
    if (!end) continue
    issuance.set(
      start.timestamp,
      toEth(held(end) - held(start) + start.withdrawals - start.deposits),
    )
  }
  return issuance
}

/** Base and blob fees by day. A day without a base fee has no burn, not a zero one. */
export function getDailyBurn(
  fees: Pick<
    GasFeesDailyRecord,
    'timestamp' | 'baseFeeNative' | 'blobFeeNative'
  >[],
): Map<number, number> {
  const burn = new Map<number, number>()
  for (const fee of fees) {
    if (fee.baseFeeNative === null) continue
    burn.set(fee.timestamp, fee.baseFeeNative + fee.blobFeeNative)
  }
  return burn
}

/**
 * The unbroken run of days around the anchor that have both an issuance and
 * a burn, with the supply walked out from the anchor's. A day missing either
 * ends the run, since the supply past it is unknown. The anchor is the
 * supply at the end of its day, so without that day's flows the walk still
 * goes forward from it, but not back.
 */
export function buildSupplyDays({
  issuance,
  burn,
  ethPrices,
  anchor,
}: {
  issuance: Map<number, number>
  burn: Map<number, number>
  ethPrices: Map<number, number>
  anchor: { timestamp: number; totalSupply: number }
}): EthSupplyDay[] {
  const toDay = (timestamp: number, totalSupply: number) => {
    const issued = issuance.get(timestamp)
    const burned = burn.get(timestamp)
    if (issued === undefined || burned === undefined) return undefined
    return {
      timestamp,
      totalSupply,
      issuance: issued,
      burn: burned,
      ethPriceUsd: ethPrices.get(timestamp) ?? null,
    }
  }

  const before: EthSupplyDay[] = []
  let supply = anchor.totalSupply
  for (let day = anchor.timestamp; ; day -= DAY) {
    const entry = toDay(day, supply)
    if (!entry) break
    before.push(entry)
    supply -= entry.issuance - entry.burn
  }

  const after: EthSupplyDay[] = []
  supply = anchor.totalSupply
  for (let day = anchor.timestamp + DAY; ; day += DAY) {
    const entry = toDay(day, 0)
    if (!entry) break
    supply += entry.issuance - entry.burn
    after.push({ ...entry, totalSupply: supply })
  }

  const days = [...before.reverse(), ...after]
  if (days.length === 0) {
    throw new Error('Supply anchor not covered', {
      cause: { anchor: anchor.timestamp },
    })
  }
  return days.map((d) => ({
    ...d,
    totalSupply: round(d.totalSupply, 2),
    issuance: round(d.issuance, 4),
    burn: round(d.burn, 4),
  }))
}

/** The day with the highest value, and the first day of the series. */
export function getRecordDay(
  values: Map<number, number>,
): EthSupplyRecordDay | undefined {
  let record: EthSupplyRecordDay | undefined
  for (const [timestamp, value] of values) {
    if (!record) {
      record = { timestamp, value, since: timestamp }
      continue
    }
    record.since = Math.min(record.since, timestamp)
    if (value > record.value) {
      record.timestamp = timestamp
      record.value = value
    }
  }
  return record
}

export function isStale(lastDay: number, now: number): boolean {
  return UnixTime.toStartOf(now, 'day') - lastDay > STALE_AFTER
}

function round(value: number, decimals: number) {
  const scale = 10 ** decimals
  return Math.round(value * scale) / scale
}
