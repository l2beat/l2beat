import {
  getLatestAtOrBefore,
  MAX_STAKE_AGE,
  UnixTime,
  weiToEth,
} from '@l2beat/shared-pure'
import { env } from '~/env'
import { getDb } from '~/server/database'

const MOCK_ETH_STAKED = 34_000_000

/** The ETH staked network-wide at each timestamp, as the day started; null when missing. */
export async function getEthStakedAt(
  timestamps: number[],
): Promise<(number | null)[]> {
  if (timestamps.length === 0) return []
  if (env.MOCK) return timestamps.map(() => MOCK_ETH_STAKED)
  const records = await getDb().ethereumStakingDaily.getInRange(
    UnixTime(Math.min(...timestamps) - MAX_STAKE_AGE),
    UnixTime(Math.max(...timestamps)),
  )
  return getLatestAtOrBefore(
    timestamps,
    records.map((record) => ({
      timestamp: record.timestamp,
      value: weiToEth(record.activeBalance),
    })),
    MAX_STAKE_AGE,
  )
}
