import { UnixTime } from '../types/UnixTime.js'
import {
  LIQUID_STAKING_YIELD_WINDOW_DAYS,
  type LiquidStakingCostOfExitPoint,
  type LiquidStakingYieldPoint,
  weiToEth,
} from './liquidStakingCharts.js'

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
export const LATEST_VALUE_MAX_AGE_DAYS = 30

/** The backend targets the previous full hour and gets 15 minutes to sync. */
const BACKEND_DELAY = UnixTime.HOUR + 15 * UnixTime.MINUTE

/**
 * The shortest chart range that holds every latest value: the last
 * LATEST_VALUE_MAX_AGE_DAYS days, up to the hour the backend has synced.
 */
export function getLiquidStakingLatestValuesRange(
  now: number = UnixTime.now(),
): [UnixTime, UnixTime] {
  const end = UnixTime.toStartOf(UnixTime(now - BACKEND_DELAY), 'hour')
  return [
    UnixTime(
      UnixTime.toStartOf(end, 'day') - LATEST_VALUE_MAX_AGE_DAYS * UnixTime.DAY,
    ),
    end,
  ]
}

/**
 * The indexers start at 2024-01-01, so this is the first day with a full
 * window behind it.
 */
export const LIQUID_STAKING_FIRST_DAY = UnixTime(
  UnixTime.fromDate(new Date('2024-01-01T00:00:00Z')) +
    LIQUID_STAKING_YIELD_WINDOW_DAYS * UnixTime.DAY,
)

/**
 * A chart's days for a range, its last one, and how far back the first
 * day's values look: a yield window. A yield is as of a midnight, so the day
 * that has started has one; a cost of exit or a stake needs the day to end.
 */
export function getLiquidStakingChartDays(
  range: [number | null, number],
  lastDay: 'started' | 'ended',
): { days: UnixTime[]; from: UnixTime; to: UnixTime; lookback: UnixTime } {
  const to = getLastChartDay(range[1], lastDay)
  const from = UnixTime(
    Math.max(range[0] ?? LIQUID_STAKING_FIRST_DAY, LIQUID_STAKING_FIRST_DAY),
  )
  const lookback = UnixTime(
    from - LIQUID_STAKING_YIELD_WINDOW_DAYS * UnixTime.DAY,
  )
  const days: UnixTime[] = []
  for (let day = UnixTime.toEndOf(from, 'day'); day <= to; ) {
    days.push(day)
    day = UnixTime(day + UnixTime.DAY)
  }
  return { days, from, to, lookback }
}

/**
 * The last day a chart shows, for a range that ends at `end`. A yield is as
 * of a midnight, so the day that has started has one. A cost of exit is a
 * whole day's average or median, and a day's stake is indexed once the day
 * ends, so only a day that has ended has those.
 */
export function getLastChartDay(
  end: number,
  lastDay: 'started' | 'ended',
): UnixTime {
  const started = UnixTime.toStartOf(UnixTime(end), 'day')
  return lastDay === 'started' ? started : UnixTime(started - UnixTime.DAY)
}

/**
 * For each timestamp, the value of the latest point at or before it, if that
 * point is at most `maxAge` older. Both lists are oldest first.
 */
export function getLatestAtOrBefore(
  timestamps: number[],
  points: { timestamp: number; value: number }[],
  maxAge: number,
): (number | null)[] {
  let next = 0
  let latest: { timestamp: number; value: number } | undefined
  return timestamps.map((timestamp) => {
    while (
      next < points.length &&
      (points[next]?.timestamp ?? 0) <= timestamp
    ) {
      latest = points[next]
      next++
    }
    return latest && timestamp - latest.timestamp <= maxAge
      ? latest.value
      : null
  })
}

/**
 * The token each protocol's TVL counts. stETH and eETH rebase to stay at one
 * ETH, while Lido's and ether.fi's snapshots read the rate of wstETH and
 * weETH. The others' snapshots read the rate of the token the TVL counts.
 */
export const LIQUID_STAKING_TVL_TOKENS = {
  lido: { symbol: 'stETH', rebasing: true },
  etherfi: { symbol: 'eETH', rebasing: true },
  rocketpool: { symbol: 'rETH', rebasing: false },
  cbeth: { symbol: 'cbETH', rebasing: false },
  wbeth: { symbol: 'wBETH', rebasing: false },
  stakewise: { symbol: 'osETH', rebasing: false },
  sweth: { symbol: 'swETH', rebasing: false },
} as const

/**
 * What the indexer reads, as the project config states it. A protocol whose
 * type has no entry above fails to compile where it is passed in.
 */
export type LiquidStakingContractsLike =
  | { type: keyof typeof LIQUID_STAKING_TVL_TOKENS }
  | { type: 'rate'; symbol: string }

export interface LiquidStakingTvlToken {
  /** The id of its TVS config. */
  id: string
  rebasing: boolean
}

/** None when the protocol's rate isn't tracked. */
export function getLiquidStakingTvlToken(project: {
  id: string
  liquidStaking: { tracking?: { contracts: LiquidStakingContractsLike } }
}): LiquidStakingTvlToken | undefined {
  const contracts = project.liquidStaking.tracking?.contracts
  if (!contracts) return undefined
  const { symbol, rebasing } =
    contracts.type === 'rate'
      ? { symbol: contracts.symbol, rebasing: false }
      : LIQUID_STAKING_TVL_TOKENS[contracts.type]
  return { id: `${project.id}-${symbol}`, rebasing }
}

/**
 * The ETH the tokens counted in a project's TVL stand for at each timestamp:
 * their supply at the protocol's own rate, not at their market price. The
 * supply at each timestamp times the latest rate. A timestamp where the TVL
 * counts any other token gets null, since its rate is unknown.
 */
export function computeLiquidStakingTvlInEth(
  timestamps: number[],
  token: LiquidStakingTvlToken,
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
): LiquidStakingLatestValues {
  return {
    totalValueLockedUsd: tvl?.valueUsd,
    totalValueLockedEth: tvl?.valueEth,
    stakedEthShare: tvl && getStakedEthShare(tvl, charts.yield),
    yield: getLatestChartValue(charts.yield, projectId, () => false),
    costOfExit: getLatestChartValue(charts.costOfExit, projectId, (point) =>
      point.estimated.includes(projectId),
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
  isEstimated: (point: T) => boolean,
): LiquidStakingLatestValue | undefined {
  const latest = points.findLast((point) => point.projects[projectId] != null)
  const value = latest?.projects[projectId]
  const oldest = UnixTime.now() - LATEST_VALUE_MAX_AGE_DAYS * UnixTime.DAY
  return latest && value != null && latest.timestamp >= oldest
    ? {
        value,
        timestamp: latest.timestamp,
        estimated: isEstimated(latest),
      }
    : undefined
}
