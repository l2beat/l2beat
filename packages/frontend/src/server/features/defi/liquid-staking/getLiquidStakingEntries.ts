import type { Milestone, ProjectDefiToken } from '@l2beat/config'
import type { AbstractTokenRecord } from '@l2beat/database'
import type { LiquidStakingTvl } from '@l2beat/shared-pure'
import { hasTrackedExit } from '~/pages/defi/liquid-staking/costOfExitDescription'
import { getInteropTokenUrl } from '~/pages/interop/utils/getInteropTokenUrl'
import { manifest } from '~/utils/Manifest'
import { getProjectPath } from '~/utils/project/getProjectPath'
import { isUnreviewedLiquidStaking } from '../isListedDefiProject'
import { getAbstractTokenLookup } from '../project/getDefiTokens'
import type { LiquidStakingCharts } from './getLiquidStakingCharts'
import {
  getLiquidStakingProjects,
  getSyncedProjectIds,
  type LiquidStakingProject,
} from './getLiquidStakingProjects'
import {
  buildLiquidStakingSummary,
  getLiquidStakingTvl,
  type LiquidStakingSummary,
} from './getLiquidStakingSummary'

export interface LiquidStakingEntry extends LiquidStakingSummary {
  id: string
  slug: string
  name: string
  shortName?: string
  icon: string
  /** Only reviewed protocols have a project page. */
  href?: string
  description?: string
  isUnderReview: boolean
  /**
   * Whether the yield and the cost of exit are tracked and synced, so it has
   * chart lines.
   */
  isTracked: boolean
  /** Whether any exit route is read, so its cost of exit can be priced. */
  hasTrackedExit: boolean
  /** Its line starts hidden in the yield chart, as an unreviewed one's does. */
  hiddenInCharts?: boolean
  milestones?: Milestone[]
  tokens: LiquidStakingToken[]
}

export interface LiquidStakingToken {
  symbol: string
  /** The token page, when the token database has the token. */
  href?: string
}

/**
 * An entry without its risks, for lists that show only the numbers. The risks
 * carry long descriptions, which a page that never shows them should not load.
 */
export type LiquidStakingStatsEntry = Omit<LiquidStakingEntry, 'risks'>

/**
 * The entries of every list of liquid staking protocols. The caller reads
 * the charts, so a page that shows them can go through its query cache.
 */
export async function loadLiquidStakingEntries(
  loadCharts: () => Promise<LiquidStakingCharts>,
): Promise<{ entries: LiquidStakingEntry[]; charts: LiquidStakingCharts }> {
  const projects = await getLiquidStakingProjects()
  const [tvlByProject, charts, findAbstractToken, synced] = await Promise.all([
    getLiquidStakingTvl(projects),
    loadCharts(),
    getAbstractTokenLookup(
      projects.flatMap((project) => project.defiInfo.tokens ?? []),
    ),
    getSyncedProjectIds(projects),
  ])
  return {
    entries: getEntries(
      projects,
      tvlByProject,
      charts,
      findAbstractToken,
      synced,
    ),
    charts,
  }
}

/** Sorted by TVL, the projects without one last. */
function getEntries(
  projects: LiquidStakingProject[],
  tvlByProject: Map<string, LiquidStakingTvl>,
  charts: LiquidStakingCharts,
  findAbstractToken: (
    token: ProjectDefiToken,
  ) => AbstractTokenRecord | undefined,
  synced: Set<string>,
): LiquidStakingEntry[] {
  return projects
    .map(
      (project): LiquidStakingEntry => ({
        id: project.id,
        slug: project.slug,
        name: project.name,
        shortName: project.shortName,
        icon: manifest.getUrl(`/icons/${project.slug}.png`),
        href: isUnreviewedLiquidStaking(project)
          ? undefined
          : getProjectPath(project.slug),
        description: project.display?.description,
        isUnderReview: !!project.statuses?.reviewStatus,
        isTracked: synced.has(project.id),
        hasTrackedExit: hasTrackedExit(project.liquidStaking.tracking),
        hiddenInCharts: project.liquidStaking.hiddenInCharts,
        milestones: project.milestones,
        tokens: (project.defiInfo.tokens ?? []).map((token) => {
          const abstractToken = findAbstractToken(token)
          return {
            symbol: token.symbol,
            href: abstractToken && getInteropTokenUrl(abstractToken),
          }
        }),
        ...buildLiquidStakingSummary(
          project.id,
          project.liquidStaking.risks,
          tvlByProject.get(project.id),
          charts,
        ),
      }),
    )
    .sort(
      (a, b) =>
        (b.totalValueLockedUsd ?? -1) - (a.totalValueLockedUsd ?? -1) ||
        a.name.localeCompare(b.name),
    )
}
