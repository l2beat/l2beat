import {
  computeLiquidStakingCostOfExitChart,
  computeLiquidStakingYieldChart,
  getLiquidStakingBadRatePeriods,
  getLiquidStakingChartDays,
  getLiquidStakingCostOfExitChartReads,
  getLiquidStakingYieldChartReads,
  type LiquidStakingCostOfExitPoint,
  type LiquidStakingYieldPoint,
  UnixTime,
} from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { hasTrackedExit } from '~/pages/defi/liquid-staking/costOfExitDescription'
import { getDb } from '~/server/database'
import { seededNoise } from '~/server/features/utils/seededNoise'
import { ChartRange } from '~/utils/range/range'
import {
  getLiquidStakingProjects,
  getSyncedProjectIds,
} from './getLiquidStakingProjects'
import {
  getStakingCompaniesHistory,
  type StakingCompaniesHistory,
} from './getStakingCompaniesHistory'
import { getTvlInEthAt, type TvlInEthProject } from './getTvlInEthAt'
import {
  computeTvlChart,
  type TvlBreakdown,
  toBreakdown,
  trimLeadingIncomplete,
} from './liquidStakingTvlBreakdown'

export const LiquidStakingChartsParams = v.object({
  range: ChartRange,
  /** Only this project's line, for its own page. */
  projectId: v.string().optional(),
})

export type LiquidStakingChartsParams = v.infer<
  typeof LiquidStakingChartsParams
>

/** Both charts, for the latest values a page shows next to them. */
export interface LiquidStakingCharts {
  yield: LiquidStakingYieldPoint[]
  costOfExit: LiquidStakingCostOfExitPoint[]
}

export async function getLiquidStakingCharts(
  params: LiquidStakingChartsParams,
): Promise<LiquidStakingCharts> {
  const [yieldChart, costOfExit] = await Promise.all([
    getLiquidStakingYieldChart(params),
    getLiquidStakingCostOfExitChart(params),
  ])
  return { yield: yieldChart, costOfExit }
}

/** Annualised fractions over the previous 30 days. */
export async function getLiquidStakingYieldChart(
  params: LiquidStakingChartsParams,
): Promise<LiquidStakingYieldPoint[]> {
  const projects = await getProjects(params)
  const projectIds = projects.map((project) => project.id)
  if (env.MOCK) {
    const days = getLiquidStakingYieldChartReads(params.range).days
    const yields = projectIds.map((id) =>
      randomWalk(days, 0.03, 0.4, 'yield', id),
    )
    const network = randomWalk(days, 0.032, 0.2, 'network-yield')
    const ethStaked = randomWalk(days, 34_000_000, 0.05, 'eth-staked')
    const ethPrice = randomWalk(days, 3_000, 0.3, 'eth-price')
    return days.map((timestamp, i) => ({
      timestamp,
      projects: byProject(projectIds, yields, i),
      network: network[i] ?? null,
      ethStaked: ethStaked[i] ?? null,
      ethStakedUsd: (ethStaked[i] ?? 0) * (ethPrice[i] ?? 0),
    }))
  }
  const { days, from, to, readFrom, readTo } = getLiquidStakingYieldChartReads(
    params.range,
  )
  const db = getDb()
  const [snapshots, network, ethPrices] = await Promise.all([
    db.liquidStakingSnapshot.getDayStartsByProjectsInRange(
      projectIds,
      readFrom,
      readTo,
    ),
    db.ethereumStakingDaily.getInRange(readFrom, readTo),
    db.tvsPrice.getPricesInRangeByPriceId('ethereum', from, to),
  ])
  return computeLiquidStakingYieldChart({
    days,
    projectIds,
    snapshots,
    badRatePeriods: getLiquidStakingBadRatePeriods(projects),
    network,
    ethPrices: new Map(ethPrices.map((p) => [p.timestamp, p.priceUsd])),
  })
}

export interface LiquidStakingTvlChart {
  /** Oldest first. */
  days: TvlBreakdown[]
  /**
   * The largest staking companies' stake on each of those days, to split
   * the rest of the stake by; absent for one project, without a day, and
   * when stale.
   */
  companiesHistory?: StakingCompaniesHistory
}

/** The value locked chart, with what splits the rest of the stake. */
export async function getLiquidStakingTvlChart(
  params: LiquidStakingChartsParams,
): Promise<LiquidStakingTvlChart> {
  const days = await getLiquidStakingTvlDays(params)
  return {
    days,
    companiesHistory:
      params.projectId === undefined && days.length > 0
        ? await getStakingCompaniesHistory(
            days.map((day) => UnixTime(day.timestamp)),
          )
        : undefined,
  }
}

/**
 * Each day split into the protocols' TVL in ETH at their own rates, the rest
 * of the stake and the rest of the supply, each as the day started.
 */
async function getLiquidStakingTvlDays(
  params: LiquidStakingChartsParams,
): Promise<TvlBreakdown[]> {
  const projects = await getProjects(params)
  const projectIds = projects.map((project) => project.id)
  // A day's stake is indexed once the day ends.
  const { days, from, to } = getLiquidStakingChartDays(params.range, 'ended')
  if (env.MOCK) {
    const tvl = projectIds.map((id, i) =>
      randomWalk(days, 9_000_000 / 2 ** i, 0.15, 'tvl', id),
    )
    const ethStaked = randomWalk(days, 34_000_000, 0.05, 'eth-staked')
    const ethPrice = randomWalk(days, 3_000, 0.3, 'eth-price')
    return days.map((timestamp, i) =>
      toBreakdown({
        timestamp,
        projects: byProject(projectIds, tvl, i),
        staked: ethStaked[i] ?? null,
        supply: 120_000_000 + i * 1_000,
        ethPrice: ethPrice[i] ?? null,
      }),
    )
  }
  const db = getDb()
  const [network, ethSupplies, ethPrices, tvlByProject] = await Promise.all([
    db.ethereumStakingDaily.getInRange(from, to),
    db.ethereumSupplyDaily.getInRange(from, to),
    db.tvsPrice.getPricesInRangeByPriceId('ethereum', from, to),
    Promise.all(
      projects.map(
        async (project) =>
          [project.id, await getTvlSince(project, days)] as const,
      ),
    ),
  ])
  const points = computeTvlChart({
    days,
    tvlByProject: new Map(tvlByProject),
    network,
    ethSupplies: new Map(ethSupplies.map((s) => [s.timestamp, s.supply])),
    ethPrices: new Map(ethPrices.map((p) => [p.timestamp, p.priceUsd])),
  })
  // Only MAX reaches the days before every protocol has data; on a shorter
  // range a leading gap is real and shows as such.
  return params.range[0] === null ? trimLeadingIncomplete(points) : points
}

/**
 * Zero where it has no value before the contracts the indexer reads were
 * deployed, so a protocol that launched later doesn't leave the days before it
 * without Others.
 */
async function getTvlSince(
  project: TvlInEthProject,
  days: UnixTime[],
): Promise<(number | null)[]> {
  const tvl = await getTvlInEthAt(project, days)
  const since = project.liquidStaking.tracking?.sinceTimestamp
  return since === undefined
    ? tvl
    : tvl.map((value, i) => ((days[i] ?? 0) < since ? (value ?? 0) : value))
}

/** In days of yield, by the cheapest route. */
export async function getLiquidStakingCostOfExitChart(
  params: LiquidStakingChartsParams,
): Promise<LiquidStakingCostOfExitPoint[]> {
  const projects = await getProjects(params)
  const projectIds = projects.map((project) => project.id)
  if (env.MOCK) {
    const days = getLiquidStakingCostOfExitChartReads(params.range).days
    // As in real data, a protocol with no exit route read is never priced.
    const pricedIds = projects
      .filter((project) => hasTrackedExit(project.liquidStaking.tracking))
      .map((project) => project.id)
    const costOfExit = projectIds.map((id) =>
      pricedIds.includes(id) ? randomWalk(days, 3, 1, 'cost-of-exit', id) : [],
    )
    return days.map((timestamp, i) => ({
      timestamp,
      projects: byProject(projectIds, costOfExit, i),
      estimated: i === days.length - 1 ? pricedIds : [],
    }))
  }
  const { days, readFrom, readTo } = getLiquidStakingCostOfExitChartReads(
    params.range,
  )
  const snapshots = await getDb().liquidStakingSnapshot.getByProjectsInRange(
    projectIds,
    readFrom,
    readTo,
  )
  return computeLiquidStakingCostOfExitChart({
    days,
    projectIds,
    snapshots,
    badRatePeriods: getLiquidStakingBadRatePeriods(projects),
  })
}

/** The synced ones, as only they have chart values. */
async function getProjects(params: LiquidStakingChartsParams) {
  const projects = (await getLiquidStakingProjects()).filter(
    (project) =>
      params.projectId === undefined || project.id === params.projectId,
  )
  const synced = await getSyncedProjectIds(projects)
  return projects.filter((project) => synced.has(project.id))
}

function byProject(projectIds: string[], series: number[][], index: number) {
  return Object.fromEntries(
    projectIds.map((id, j) => [id, series[j]?.[index] ?? null]),
  )
}

/** Wanders around `mean` by up to `spread` of it, so mock lines look plausible. */
function randomWalk(
  days: UnixTime[],
  mean: number,
  spread: number,
  ...keys: string[]
): number[] {
  const values: number[] = []
  let value = mean
  for (const day of days) {
    value += (seededNoise(...keys, day) - 0.5) * mean * spread * 0.1
    value = Math.min(mean * (1 + spread), Math.max(mean * (1 - spread), value))
    values.push(value)
  }
  return values
}
