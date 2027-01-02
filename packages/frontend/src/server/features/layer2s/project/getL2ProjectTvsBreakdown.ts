import type { Milestone, ProjectTvsInfo } from '@l2beat/config'
import type { UnixTime } from '@l2beat/shared-pure'
import type { ChartProject } from '~/components/core/chart/ChartContext'
import { env } from '~/env'
import { ps } from '~/server/projects'
import { toChartProject } from '~/utils/project/toChartProject'
import {
  getProjectTokensEntries,
  type ProjectTvsBreakdownTokenEntry,
} from '../tvs/breakdown/getProjectTokensEntries'
import { get7dTvsBreakdown } from '../tvs/get7dTvsBreakdown'
import { MIN_VALUE_FOR_PROJECT_TVS_BREAKDOWN } from './const'

export interface L2ProjectTvsBreakdown {
  project: ChartProject & {
    slug: string
    tvsInfo: ProjectTvsInfo
    archivedAt: UnixTime | undefined
  }
  dataTimestamp: number
  entries: ProjectTvsBreakdownTokenEntry[]
  milestones: Milestone[]
}

export async function getL2ProjectTvsBreakdown(
  slug: string,
): Promise<L2ProjectTvsBreakdown | undefined> {
  const project = await ps.getProject({
    slug,
    select: ['tvsConfig', 'tvsInfo'],
    optional: [
      'chainConfig',
      'milestones',
      'contracts',
      'archivedAt',
      'tvsTokenAddresses',
    ],
    where: ['scalingInfo'],
  })

  if (!project || env.EXCLUDED_TVS_PROJECTS?.includes(project.id.toString())) {
    return undefined
  }

  const [projects7dData, entries] = await Promise.all([
    get7dTvsBreakdown({
      type: 'projects',
      projectIds: [project.id.toString()],
    }),
    getProjectTokensEntries(project),
  ])

  const project7dData = projects7dData.projects[project.id.toString()]
  if (!project7dData) {
    return undefined
  }

  return {
    project: {
      ...toChartProject(project),
      slug: project.slug,
      tvsInfo: project.tvsInfo,
      archivedAt: project.archivedAt,
    },
    dataTimestamp: project7dData.syncState.syncedUntil,
    entries: entries.filter(
      (entry) =>
        entry.valueForProject.value >= MIN_VALUE_FOR_PROJECT_TVS_BREAKDOWN,
    ),
    milestones: project.milestones ?? [],
  }
}
