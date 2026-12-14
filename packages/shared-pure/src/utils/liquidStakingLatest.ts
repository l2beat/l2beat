import { UnixTime } from '../types/UnixTime.js'
import { getLatestAtOrBefore } from './getLatestAtOrBefore.js'
import {
  type LiquidStakingCostOfExitPoint,
  type LiquidStakingYieldPoint,
  weiToEth,
} from './liquidStakingCharts.js'
import { getSyncedRange } from './syncedRange.js'

/**
 * The latest liquid staking values of a protocol, as its row of the liquid
 * staking page shows them. It lives here so the website and the public API
 * show the same values.
 */

/**
 * A day's stake is read as the day starts but indexed after it ends, so the
 * latest is up to two days old; the third day covers a late indexer.
 */
export const MAX_STAKE_AGE = 3 * UnixTime.DAY
/** A day's rate stands for the two days after it starts, so a late indexer leaves no gap. */
export const MAX_RATE_AGE = 2 * UnixTime.DAY
/**
 * A value older than this shows as no data. Every page applies it, whatever
 * range of the charts it read.
 */
const LATEST_VALUE_MAX_AGE_DAYS = 30

/**
 * The shortest chart range that holds every latest value: the last
 * LATEST_VALUE_MAX_AGE_DAYS days, up to the hour the backend has synced.
 */
export function getLiquidStakingLatestValuesRange(
  now: number = UnixTime.now(),
): [UnixTime, UnixTime] {
  return getSyncedRange(LATEST_VALUE_MAX_AGE_DAYS, now)
}

/**
 * The indexer snapshots hourly, so a protocol without a snapshot since this
 * is behind. One still backfilling, as a newly added one is, has no value on
 * the latest days.
 */
export function getLiquidStakingSyncedSince(
  now: number = UnixTime.now(),
): UnixTime {
  return UnixTime(now - UnixTime.DAY)
}

/**
 * The ETH the tokens counted in a project's TVL stand for at each timestamp:
 * their supply at the protocol's own rate, not at their market price. The
 * supply at each timestamp times the latest rate. A timestamp where the TVL
 * counts any other token gets null, since its rate is unknown.
 */
export function computeLiquidStakingTvlInEth(
  timestamps: number[],
  /** From the project's `liquidStaking.tvlToken`. */
  token: { id: string; rebasing: boolean },
  tokenValues: { timestamp: number; tokenId: string; amount: number }[],
  snapshots: { timestamp: number; exchangeRate: bigint }[],
): (number | null)[] {
  const supplyAt = new Map<number, number | null>()
  for (const { timestamp, tokenId, amount } of tokenValues) {
    const onlyToken = tokenId === token.id && !supplyAt.has(timestamp)
    supplyAt.set(timestamp, onlyToken ? amount : null)
  }
  const rates = token.rebasing
    ? timestamps.map(() => 1)
    : getLatestAtOrBefore(
        timestamps,
        snapshots.map((snapshot) => ({
          timestamp: snapshot.timestamp,
          value: weiToEth(snapshot.exchangeRate),
        })),
        MAX_RATE_AGE,
      )
  return timestamps.map((timestamp, i) => {
    const supply = supplyAt.get(timestamp)
    const rate = rates[i]
    // A zero rate is a bad read, as in the yield chart.
    return supply != null && rate != null && rate > 0 ? supply * rate : null
  })
}

/** A project's latest TVL, also in ETH at the protocol's rate. */
export interface LiquidStakingTvl {
  valueUsd: number
  valueEth?: number
  timestamp: number
}

export interface LiquidStakingLatestValue {
  value: number
  timestamp: number
  /** It counts requests still queued, at an estimated wait. */
  estimated: boolean
}

export interface LiquidStakingStakedEthShare {
  value: number
  /** The day of the ETH staked it is a fraction of. */
  timestamp: number
}

export interface LiquidStakingLatestValues {
  totalValueLockedUsd?: number
  /** The same TVL in ETH, at the protocol's own exchange rate. */
  totalValueLockedEth?: number
  /** The TVL in ETH at the protocol's rate, as a fraction of the ETH staked network-wide. */
  stakedEthShare?: LiquidStakingStakedEthShare
  yield?: LiquidStakingLatestValue
  costOfExit?: LiquidStakingLatestValue
}

/** A project's TVL, with its latest values from the charts. */
export function getLiquidStakingLatestValues(
  projectId: string,
  tvl: LiquidStakingTvl | undefined,
  charts: {
    yield: LiquidStakingYieldPoint[]
    costOfExit: LiquidStakingCostOfExitPoint[]
  },
  now: number = UnixTime.now(),
): LiquidStakingLatestValues {
  const oldest = now - LATEST_VALUE_MAX_AGE_DAYS * UnixTime.DAY
  return {
    totalValueLockedUsd: tvl?.valueUsd,
    totalValueLockedEth: tvl?.valueEth,
    stakedEthShare: tvl && getStakedEthShare(tvl, charts.yield),
    yield: getLatestChartValue(charts.yield, projectId, oldest, () => false),
    costOfExit: getLatestChartValue(
      charts.costOfExit,
      projectId,
      oldest,
      (point) => point.estimated.includes(projectId),
    ),
  }
}

/** Same rule as the chart: the latest stake at or before the TVL's hour. */
function getStakedEthShare(
  tvl: LiquidStakingTvl,
  points: LiquidStakingYieldPoint[],
): LiquidStakingStakedEthShare | undefined {
  const latest = points.findLast(
    (point) => point.ethStaked != null && point.timestamp <= tvl.timestamp,
  )
  if (
    tvl.valueEth === undefined ||
    !latest?.ethStaked ||
    tvl.timestamp - latest.timestamp > MAX_STAKE_AGE
  ) {
    return undefined
  }
  return { value: tvl.valueEth / latest.ethStaked, timestamp: latest.timestamp }
}

function getLatestChartValue<
  T extends { timestamp: number; projects: Record<string, number | null> },
>(
  points: T[],
  projectId: string,
  oldest: number,
  isEstimated: (point: T) => boolean,
): LiquidStakingLatestValue | undefined {
  const latest = points.findLast((point) => point.projects[projectId] != null)
  const value = latest?.projects[projectId]
  return latest && value != null && latest.timestamp >= oldest
    ? {
        value,
        timestamp: latest.timestamp,
        estimated: isEstimated(latest),
      }
    : undefined
}
