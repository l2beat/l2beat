import type { ProjectService } from '@l2beat/config'
import type { Database } from '@l2beat/database'
import { assert, ChainSpecificAddress, UnixTime } from '@l2beat/shared-pure'
import {
  getLiquidStakingAssessments,
  type LiquidStakingProject,
} from './liquidStaking'
import type { DefiProjectData } from './types'

/**
 * What a project needs to be listed. Liquid staking is the only DeFi category
 * with an assessment so far. Its unreviewed protocols are listed too, with no
 * risks, as on the website.
 */
export const DEFI_PROJECT_SELECT: ('defiInfo' | 'liquidStaking')[] = [
  'defiInfo',
  'liquidStaking',
]

/** Every DeFi protocol the website lists, as `/v1/defi/projects` lists them. */
export async function getDefiProjectsData(
  ps: ProjectService,
  db: Database,
  now: number = UnixTime.now(),
): Promise<DefiProjectData[]> {
  const projects = await ps.getProjects({
    select: DEFI_PROJECT_SELECT,
    optional: ['statuses'],
  })
  const assessments = await getLiquidStakingAssessments(db, projects, now)
  const tvl = (project: LiquidStakingProject) =>
    assessments.get(project.id)?.tvlUsd ?? -1
  // Like the website's table: by TVL, the projects without one last.
  return projects
    .sort((a, b) => tvl(b) - tvl(a) || a.name.localeCompare(b.name))
    .map((project): DefiProjectData => {
      const assessment = assessments.get(project.id)
      assert(assessment, `No assessment of ${project.id}`)
      return {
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
        risks: assessment.risks,
        metrics: assessment.metrics,
      }
    })
}
