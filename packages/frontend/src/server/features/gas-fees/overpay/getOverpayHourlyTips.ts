import { UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'

/** Two hours for each of the 200 transactions a check reads */
const MAX_HOURS = 400

/** Our estimate as of the start of an hour */
export interface OverpayHourlyTip {
  /** Start of the hour, unix seconds */
  timestamp: number
  slowTipGwei: number
  mediumTipGwei: number
  fastTipGwei: number
  ethUsd: number
}

export const OverpayHourlyTipsParams = v.object({
  /** Starts of hours, unix seconds */
  hours: v
    .array(
      v
        .number()
        .check((h) => Number.isInteger(h) && UnixTime.isFull(h, 'hour')),
    )
    .check((hours) => hours.length <= MAX_HOURS),
})
export type OverpayHourlyTipsParams = v.infer<typeof OverpayHourlyTipsParams>

/**
 * Our tips as read at the start of each asked hour, for the hours we have.
 * The address's transactions are read in the reader's browser, so Blockscout's
 * rate limit is each reader's own and not shared through our server.
 */
export async function getOverpayHourlyTips({
  hours,
}: OverpayHourlyTipsParams): Promise<OverpayHourlyTip[]> {
  if (hours.length === 0) return []
  if (env.MOCK) return hours.map(getMockHourlyTip)
  const wanted = new Set(hours)
  const records = await getDb().gasFeesTipHourly.getInRange(
    UnixTime(Math.min(...hours)),
    UnixTime(Math.max(...hours)),
  )
  return records
    .filter((r) => wanted.has(r.timestamp))
    .map((r) => ({
      timestamp: r.timestamp,
      slowTipGwei: r.slowTipGwei,
      mediumTipGwei: r.mediumTipGwei,
      fastTipGwei: r.fastTipGwei,
      ethUsd: r.ethUsd,
    }))
}

/** The same reading for an hour every time it's asked */
function getMockHourlyTip(timestamp: number): OverpayHourlyTip {
  const random = (Math.sin(timestamp / UnixTime.HOUR) + 1) / 2
  const fastTipGwei = 0.02 + random * 0.2
  return {
    timestamp,
    slowTipGwei: fastTipGwei / 10,
    mediumTipGwei: fastTipGwei / 2,
    fastTipGwei,
    ethUsd: 2_800 + random * 900,
  }
}
