import { UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { MAX_HOURS } from '~/pages/gas-fees/overpay/limits'
import { getDb } from '~/server/database'

/** Our estimate as of the start of an hour */
export interface OverpayHourlyTip {
  /** Start of the hour, unix seconds */
  timestamp: number
  slowTipGwei: number
  mediumTipGwei: number
  fastTipGwei: number
  ethUsd: number
}

/** The London fork: no transaction before it has a tip to compare */
const FIRST_HOUR = UnixTime(1628164800)

export const OverpayHourlyTipsParams = v.object({
  /** Starts of hours, unix seconds */
  hours: v
    .array(
      v.number().check(
        (h) =>
          Number.isInteger(h) &&
          UnixTime.isFull(h, 'hour') &&
          h >= FIRST_HOUR &&
          // A check asks for the hour after its newest transaction; the day is slack for clocks
          h <= UnixTime.now() + UnixTime.DAY,
      ),
    )
    .check((hours) => hours.length <= MAX_HOURS),
})
export type OverpayHourlyTipsParams = v.infer<typeof OverpayHourlyTipsParams>

/** Our tips as read at the start of each asked hour, for the hours we have */
export async function getOverpayHourlyTips({
  hours,
}: OverpayHourlyTipsParams): Promise<OverpayHourlyTip[]> {
  if (hours.length === 0) return []
  if (env.MOCK) return hours.map(getMockHourlyTip)
  const records = await getDb().gasFeesTipHourly.getByTimestamps(hours)
  return records.map((r) => ({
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
