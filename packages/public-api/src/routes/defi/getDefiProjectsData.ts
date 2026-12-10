import type {
  Project,
  ProjectLiquidStakingRisks,
  ProjectService,
} from '@l2beat/config'
import type { Database } from '@l2beat/database'
import {
  ChainSpecificAddress,
  computeLiquidStakingCostOfExitChart,
  computeLiquidStakingTvlInEth,
  computeLiquidStakingYieldChart,
  getLatestDefiTvlRange,
  getLiquidStakingChartDays,
  getLiquidStakingLatestValues,
  getLiquidStakingLatestValuesRange,
  getLiquidStakingTvlToken,
  LIQUID_STAKING_RISKS,
  type LiquidStakingLatestValue,
  type LiquidStakingLatestValues,
  type LiquidStakingTvl,
  MAX_RATE_AGE,
  pickLatestDefiTvl,
  UnixTime,
} from '@l2beat/shared-pure'
import type { DefiMetric, DefiProjectData, DefiRisk } from './types'

type LiquidStakingProject = Project<'defiInfo' | 'liquidStaking', 'statuses'>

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

/** Every DeFi protocol the website lists, as `/v1/defi/projects` lists them. */
export async function getDefiProjectsData(
  ps: ProjectService,
  db: Database,
): Promise<DefiProjectData[]> {
  // Liquid staking is the only DeFi category with an assessment so far. Its
  // unreviewed protocols are listed too, with no risks, as on the website.
  const projects = await ps.getProjects({
    select: ['defiInfo', 'liquidStaking'],
    optional: ['statuses'],
  })
  const { tvl, latest } = await getLiquidStakingLatest(db, projects)
  return toDefiProjectsData(projects, tvl, latest)
}

/** Sorted like the website's table: by TVL, the projects without one last. */
export function toDefiProjectsData(
  projects: LiquidStakingProject[],
  tvl: Map<string, LiquidStakingTvl>,
  latest: Map<string, LiquidStakingLatestValues>,
): DefiProjectData[] {
  return projects
    .map(
      (project): DefiProjectData => ({
        id: project.id,
        slug: project.slug,
        name: project.name,
        shortName: project.shortName,
        category: project.defiInfo.category,
        // Like the liquid staking page
        isUnderReview: !!project.statuses?.reviewStatus,
        tokens: (project.defiInfo.tokens ?? []).map((token) => ({
          symbol: token.symbol,
          name: token.name,
          address: ChainSpecificAddress.address(token.address),
          chain: ChainSpecificAddress.longChain(token.address),
        })),
        risks: project.liquidStaking.risks
          ? toRisks(project.liquidStaking.risks)
          : null,
        metrics: toMetrics(tvl.get(project.id), latest.get(project.id) ?? {}),
      }),
    )
    .sort(
      (a, b) =>
        (getTvl(b) ?? -1) - (getTvl(a) ?? -1) || a.name.localeCompare(b.name),
    )
}

function getTvl(project: DefiProjectData) {
  return project.metrics.find((m) => m.key === 'tvl')?.value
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

/**
 * The same reads as the website's liquid staking page, over the same range,
 * so both show the same numbers.
 */
async function getLiquidStakingLatest(
  db: Database,
  projects: LiquidStakingProject[],
  now = UnixTime.now(),
): Promise<{
  tvl: Map<string, LiquidStakingTvl>
  latest: Map<string, LiquidStakingLatestValues>
}> {
  const tracked = projects
    .filter((project) => project.liquidStaking.tracking !== undefined)
    .map((project) => project.id.toString())
  // The indexer snapshots hourly, so one without a snapshot for a day is
  // behind, and would have no value on the latest days.
  const synced = await db.liquidStakingSnapshot.getProjectIdsWithSnapshotsSince(
    tracked,
    UnixTime(now - UnixTime.DAY),
  )
  const [charts, tvl] = await Promise.all([
    getLatestCharts(db, synced, now),
    getLatestTvl(db, projects),
  ])
  return {
    tvl,
    latest: new Map(
      projects.map((project) => [
        project.id.toString(),
        getLiquidStakingLatestValues(project.id, tvl.get(project.id), charts),
      ]),
    ),
  }
}

async function getLatestCharts(
  db: Database,
  projectIds: string[],
  now: number,
) {
  const range = getLiquidStakingLatestValuesRange(now)
  const yieldDays = getLiquidStakingChartDays(range, 'started')
  const exitDays = getLiquidStakingChartDays(range, 'ended')
  const [daySnapshots, network, hourlySnapshots] = await Promise.all([
    db.liquidStakingSnapshot.getDayStartsByProjectsInRange(
      projectIds,
      yieldDays.lookback,
      yieldDays.to,
    ),
    db.ethereumStakingDaily.getInRange(yieldDays.lookback, yieldDays.to),
    // Up to now, so requests made by the last day find when they were
    // finalized, and the estimate for requests still queued starts from the
    // latest counters.
    db.liquidStakingSnapshot.getByProjectsInRange(
      projectIds,
      exitDays.lookback,
      UnixTime(now),
    ),
  ])
  return {
    yield: computeLiquidStakingYieldChart({
      days: yieldDays.days,
      projectIds,
      snapshots: daySnapshots,
      network,
      // Only the USD value of the stake needs it, and no metric shows that.
      ethPrices: new Map(),
    }),
    costOfExit: computeLiquidStakingCostOfExitChart({
      days: exitDays.days,
      projectIds,
      snapshots: hourlySnapshots,
    }),
  }
}

/** The latest TVL of each project, in USD and in ETH. */
async function getLatestTvl(
  db: Database,
  projects: LiquidStakingProject[],
): Promise<Map<string, LiquidStakingTvl>> {
  const l2beatIds: string[] = []
  const externalIds: string[] = []
  const externalChainCountByProject = new Map<string, number>()
  for (const project of projects) {
    const tvl = project.defiInfo.tvl
    if (tvl?.source === 'l2beat') l2beatIds.push(project.id)
    if (tvl?.source === 'defillama') {
      externalIds.push(project.id)
      externalChainCountByProject.set(project.id, tvl.chains.length)
    }
  }
  const [l2beatRows, externalRows] = await Promise.all([
    db.tvsTokenValue.getSummedByProjectForRanges(
      l2beatIds,
      [getLatestDefiTvlRange()],
      // The same token filters the liquid staking page uses
      { excludeAssociatedTokens: false, excludeRwaRestrictedTokens: false },
    ),
    db.defiTvl.getLatestByProjects(externalIds),
  ])
  const latest = pickLatestDefiTvl(
    l2beatRows,
    externalRows,
    externalChainCountByProject,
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
  const token = getLiquidStakingTvlToken(project)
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
