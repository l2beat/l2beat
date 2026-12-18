import type { Project, ProjectLiquidStakingRisks } from '@l2beat/config'
import type { Database } from '@l2beat/database'
import {
  computeLiquidStakingCostOfExitChart,
  computeLiquidStakingTvlInEth,
  computeLiquidStakingYieldChart,
  DEFI_TVL_TOKEN_FILTERS,
  getDefiTvlSources,
  getLatestDefiTvlRange,
  getLiquidStakingBadRatePeriods,
  getLiquidStakingCostOfExitChartReads,
  getLiquidStakingLatestValues,
  getLiquidStakingLatestValuesRange,
  getLiquidStakingSyncedSince,
  getLiquidStakingYieldChartReads,
  LIQUID_STAKING_RISKS,
  type LiquidStakingBadRatePeriods,
  type LiquidStakingLatestValue,
  type LiquidStakingLatestValues,
  type LiquidStakingTvl,
  MAX_RATE_AGE,
  pickLatestDefiTvl,
  UnixTime,
} from '@l2beat/shared-pure'
import type { DefiMetric, DefiRisk } from './types'

export type LiquidStakingProject = Project<
  'defiInfo' | 'liquidStaking',
  'statuses'
>

/** A protocol's risks and metrics, and its TVL to order the list by. */
export interface LiquidStakingAssessment {
  risks: DefiRisk[] | null
  metrics: DefiMetric[]
  tvlUsd: number | undefined
}

/**
 * The metrics of a liquid staking protocol, in the order the website's table
 * shows them. Their keys are part of the API.
 */
export const LIQUID_STAKING_METRICS = [
  {
    key: 'tvl',
    name: 'TVL',
    unit: 'usd',
    description:
      'Total USD value of assets locked in the protocol, as of the hour of `timestamp`.',
  },
  {
    key: 'tvlEth',
    name: 'TVL in ETH',
    unit: 'eth',
    description:
      "The ETH the protocol's tokens stand for at its own exchange rate, not at their market price.",
  },
  {
    key: 'stakedEthShare',
    name: 'Share of staked ETH',
    unit: 'fraction',
    description:
      '`tvlEth` as a share of the balance of all active Ethereum validators on the day of `timestamp`. It includes ETH not yet staked, or exited but not yet withdrawn, so it can read slightly high.',
  },
  {
    key: 'yield',
    name: 'Yield',
    unit: 'fraction',
    description:
      'Annualised return over the 30 days up to `timestamp`, net of protocol fees, from the change of the exchange rate, not compounded.',
  },
  {
    key: 'costOfExit',
    name: 'Cost of exit',
    unit: 'days',
    description:
      "Days of staking yield it costs to exit 1 ETH on the day starting at `timestamp`, by the cheapest route: waiting in the protocol's queue, an instant exit's fee, or the market discount. For queued exits, the model treats the waiting time as days of staking yield forgone. It is marked estimated while requests still in the queue, timed at the last 7 days' pace, or an unwrap lock as it stands now, could still change which route is cheapest.",
  },
] as const

/**
 * Each protocol's risks and latest metrics, from the same reads as the
 * website's liquid staking page over the same range, so both show the same
 * numbers.
 */
export async function getLiquidStakingAssessments(
  db: Database,
  projects: LiquidStakingProject[],
  now: number,
): Promise<Map<string, LiquidStakingAssessment>> {
  const tracked = projects
    .filter((project) => project.liquidStaking.tracking !== undefined)
    .map((project) => project.id.toString())
  const synced = await db.liquidStakingSnapshot.getProjectIdsWithSnapshotsSince(
    tracked,
    getLiquidStakingSyncedSince(now),
  )
  const [charts, tvlByProject] = await Promise.all([
    getLatestCharts(db, synced, getLiquidStakingBadRatePeriods(projects), now),
    getLatestTvl(db, projects, now),
  ])
  return new Map(
    projects.map((project) => {
      const tvl = tvlByProject.get(project.id)
      const latest = getLiquidStakingLatestValues(project.id, tvl, charts, now)
      const { risks } = project.liquidStaking
      return [
        project.id,
        {
          risks: risks ? toRisks(risks) : null,
          metrics: toMetrics(tvl, latest),
          tvlUsd: tvl?.valueUsd,
        },
      ]
    }),
  )
}

function toRisks(risks: ProjectLiquidStakingRisks): DefiRisk[] {
  return LIQUID_STAKING_RISKS.map(({ key, title }) => {
    const { value, secondLine, sentiment, description, warning } = risks[key]
    return {
      key,
      name: title,
      value,
      secondLine,
      sentiment,
      description,
      warning: warning && {
        value: warning.value,
        sentiment: warning.sentiment,
      },
    }
  })
}

function toMetrics(
  tvl: LiquidStakingTvl | undefined,
  latest: LiquidStakingLatestValues,
): DefiMetric[] {
  const values: Record<
    (typeof LIQUID_STAKING_METRICS)[number]['key'],
    LiquidStakingLatestValue | undefined
  > = {
    tvl: tvl && toValue(tvl.valueUsd, tvl.timestamp),
    tvlEth:
      tvl?.valueEth !== undefined
        ? toValue(tvl.valueEth, tvl.timestamp)
        : undefined,
    stakedEthShare:
      latest.stakedEthShare &&
      toValue(latest.stakedEthShare.value, latest.stakedEthShare.timestamp),
    yield: latest.yield,
    costOfExit: latest.costOfExit,
  }
  return LIQUID_STAKING_METRICS.map(({ key, name, unit }) => {
    const value = values[key]
    return {
      key,
      name,
      unit,
      value: value?.value ?? null,
      timestamp: value?.timestamp ?? null,
      isEstimated: value?.estimated ?? false,
    }
  })
}

function toValue(value: number, timestamp: number): LiquidStakingLatestValue {
  return { value, timestamp, estimated: false }
}

async function getLatestCharts(
  db: Database,
  projectIds: string[],
  badRatePeriods: LiquidStakingBadRatePeriods,
  now: number,
) {
  const range = getLiquidStakingLatestValuesRange(now)
  const yieldReads = getLiquidStakingYieldChartReads(range)
  const exitReads = getLiquidStakingCostOfExitChartReads(range, now)
  const [daySnapshots, network, hourlySnapshots] = await Promise.all([
    db.liquidStakingSnapshot.getDayStartsByProjectsInRange(
      projectIds,
      yieldReads.readFrom,
      yieldReads.readTo,
    ),
    db.ethereumStakingDaily.getInRange(yieldReads.readFrom, yieldReads.readTo),
    db.liquidStakingSnapshot.getByProjectsInRange(
      projectIds,
      exitReads.readFrom,
      exitReads.readTo,
    ),
  ])
  return {
    yield: computeLiquidStakingYieldChart({
      days: yieldReads.days,
      projectIds,
      snapshots: daySnapshots,
      badRatePeriods,
      network,
      // Only the USD value of the stake needs it, and no metric shows that.
      ethPrices: new Map(),
    }),
    costOfExit: computeLiquidStakingCostOfExitChart({
      days: exitReads.days,
      projectIds,
      snapshots: hourlySnapshots,
      badRatePeriods,
    }),
  }
}

/** The latest TVL of each project, in USD and in ETH. */
async function getLatestTvl(
  db: Database,
  projects: LiquidStakingProject[],
  now: number,
): Promise<Map<string, LiquidStakingTvl>> {
  const { l2beatIds, externalIds, externalChainCountByProject } =
    getDefiTvlSources(projects)
  const [l2beatRows, externalRows] = await Promise.all([
    db.tvsTokenValue.getSummedByProjectForRanges(
      l2beatIds,
      [getLatestDefiTvlRange(now)],
      DEFI_TVL_TOKEN_FILTERS,
    ),
    db.defiTvl.getLatestByProjects(externalIds),
  ])
  const latest = pickLatestDefiTvl(
    l2beatRows,
    externalRows,
    externalChainCountByProject,
    now,
  )
  return new Map(
    await Promise.all(
      projects.flatMap((project) => {
        const tvl = latest.get(project.id)
        if (!tvl) return []
        return getTvlInEth(db, project, tvl.timestamp).then(
          (valueEth): [string, LiquidStakingTvl] => [
            project.id,
            { ...tvl, valueEth },
          ],
        )
      }),
    ),
  )
}

/** Undefined when the protocol's rate isn't tracked, or is missing then. */
async function getTvlInEth(
  db: Database,
  project: LiquidStakingProject,
  timestamp: number,
): Promise<number | undefined> {
  const token = project.liquidStaking.tvlToken
  if (!token) return undefined
  const [tokenValues, snapshots] = await Promise.all([
    db.tvsTokenValue.getByProject(
      project.id,
      UnixTime(timestamp),
      UnixTime(timestamp),
    ),
    token.rebasing
      ? []
      : db.liquidStakingSnapshot.getDayStartsByProjectsInRange(
          [project.id],
          UnixTime(timestamp - MAX_RATE_AGE),
          UnixTime(timestamp),
        ),
  ])
  const [valueEth] = computeLiquidStakingTvlInEth(
    [timestamp],
    token,
    tokenValues,
    snapshots,
  )
  return valueEth ?? undefined
}
