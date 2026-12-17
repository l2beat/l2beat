import type { EthereumStakingDailyRecord } from '@l2beat/database'
import {
  LIQUID_STAKING_YIELD_WINDOW_DAYS,
  NetworkSeries,
  UnixTime,
  weiToEth,
} from '@l2beat/shared-pure'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { presetRangesEndDay } from '~/utils/range/range'

export interface NetworkStaking {
  /** The latest snapshot's, taken as its day starts */
  timestamp: number
  ethStaked: number
  /** Annualised over the {@link LIQUID_STAKING_YIELD_WINDOW_DAYS} days before it */
  networkYield: number | null
}

/** The yield window behind a latest row a few days old, as the indexer lags. */
const READ_DAYS = LIQUID_STAKING_YIELD_WINDOW_DAYS + 4

/** Undefined without a staking row in the past few weeks. */
export async function getNetworkStaking(): Promise<NetworkStaking | undefined> {
  if (env.MOCK) return getMockNetworkStaking()
  const now = UnixTime.now()
  const rows = await getDb().ethereumStakingDaily.getInRange(
    UnixTime(UnixTime.toStartOf(now, 'day') - READ_DAYS * UnixTime.DAY),
    now,
  )
  return toNetworkStaking(rows)
}

function toNetworkStaking(
  rows: EthereumStakingDailyRecord[],
): NetworkStaking | undefined {
  const latest = rows.at(-1)
  if (!latest) return undefined
  return {
    timestamp: latest.timestamp,
    ethStaked: weiToEth(latest.activeBalance),
    networkYield: new NetworkSeries(rows).yieldAt(latest.timestamp),
  }
}

function getMockNetworkStaking(): NetworkStaking {
  return {
    // The liquid staking mock's last day, so the protocols' shares are of this stake
    timestamp: presetRangesEndDay(),
    ethStaked: 36_000_000,
    networkYield: 0.03,
  }
}
