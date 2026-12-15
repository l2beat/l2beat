import type { Project, ProjectLiquidStakingRisks } from '@l2beat/config'
import {
  getLiquidStakingLatestValues,
  getLiquidStakingLatestValuesRange,
  type LiquidStakingLatestValues,
  type LiquidStakingTvl,
} from '@l2beat/shared-pure'
import {
  type CostOfExitDescription,
  getCostOfExitDescription,
} from '~/pages/defi/liquid-staking/costOfExitDescription'
import { getLatestTotalValueLocked } from '../getDefiTotalValueLocked'
import {
  getLiquidStakingCharts,
  type LiquidStakingCharts,
} from './getLiquidStakingCharts'
import { getTvlInEthAt, type TvlInEthProject } from './getTvlInEthAt'

export interface LiquidStakingSummary extends LiquidStakingLatestValues {
  /** Absent until research reviews the protocol. */
  risks?: ProjectLiquidStakingRisks
}

/** Only reviewed protocols have a project page. */
export interface ProjectLiquidStakingSummary extends LiquidStakingSummary {
  risks: ProjectLiquidStakingRisks
  /** Absent when the yield and the cost of exit aren't tracked. */
  costOfExitDescription?: CostOfExitDescription
}

type LiquidStakingTvlProject = TvlInEthProject &
  Pick<Project<'defiInfo'>, 'defiInfo'>

/** The project's row of the liquid staking page, with the latest chart values. */
export async function getLiquidStakingSummary(
  project: LiquidStakingTvlProject,
  risks: ProjectLiquidStakingRisks,
): Promise<ProjectLiquidStakingSummary> {
  const [tvlByProject, charts] = await Promise.all([
    getLiquidStakingTvl([project]),
    getLiquidStakingCharts({
      range: getLiquidStakingLatestValuesRange(),
      projectId: project.id,
    }),
  ])
  const { tracking } = project.liquidStaking
  return {
    ...buildLiquidStakingSummary(
      project.id,
      risks,
      tvlByProject.get(project.id),
      charts,
    ),
    risks,
    costOfExitDescription: tracking && getCostOfExitDescription(tracking),
  }
}

/** The latest TVL of each project, in USD and in ETH. */
export async function getLiquidStakingTvl(
  projects: LiquidStakingTvlProject[],
): Promise<Map<string, LiquidStakingTvl>> {
  const latest = await getLatestTotalValueLocked(projects)
  return new Map(
    await Promise.all(
      projects.flatMap((project) => {
        const tvl = latest.get(project.id)
        if (!tvl) return []
        return getTvlInEthAt(project, [tvl.timestamp]).then(
          ([valueEth]): [string, LiquidStakingTvl] => [
            project.id,
            {
              valueUsd: tvl.valueUsd,
              valueEth: valueEth ?? undefined,
              timestamp: tvl.timestamp,
            },
          ],
        )
      }),
    ),
  )
}

/** A project's risks and TVL, with its latest values from the charts. */
export function buildLiquidStakingSummary(
  projectId: string,
  risks: ProjectLiquidStakingRisks | undefined,
  tvl: LiquidStakingTvl | undefined,
  charts: LiquidStakingCharts,
): LiquidStakingSummary {
  return {
    ...(risks && { risks }),
    ...getLiquidStakingLatestValues(projectId, tvl, charts),
  }
}
