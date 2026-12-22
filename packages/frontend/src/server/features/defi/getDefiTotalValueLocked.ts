import type { Project } from '@l2beat/config'
import {
  DEFI_TVL_TOKEN_FILTERS,
  getDefiTvlSources,
  getLatestDefiTvlRange,
  type LatestDefiTvl,
  pickLatestDefiTvl,
} from '@l2beat/shared-pure'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { seededNoise } from '~/server/features/utils/seededNoise'

/** The latest TVL of each project with a TVL source, in USD. */
export async function getTotalValueLockedByProject(
  projects: Pick<Project<'defiInfo'>, 'id' | 'defiInfo'>[],
): Promise<Map<string, number>> {
  const latest = await getLatestTotalValueLocked(projects)
  return new Map(
    [...latest].map(([projectId, { valueUsd }]) => [projectId, valueUsd]),
  )
}

/** The latest TVL of each project with a TVL source, with its time. */
export async function getLatestTotalValueLocked(
  projects: Pick<Project<'defiInfo'>, 'id' | 'defiInfo'>[],
): Promise<Map<string, LatestDefiTvl>> {
  const { l2beatIds, externalIds, externalChainCountByProject } =
    getDefiTvlSources(projects)
  const trackedIds = [...l2beatIds, ...externalIds]

  if (trackedIds.length === 0) {
    return new Map()
  }

  if (env.MOCK) {
    const timestamp = getMockNow()
    return new Map(
      trackedIds.map((projectId) => [
        projectId,
        {
          valueUsd: seededNoise('defi-tvl', projectId) * 1_000_000_000 + 1,
          timestamp,
        },
      ]),
    )
  }

  const [l2beatValues, externalValues] = await Promise.all([
    getDb().tvsTokenValue.getSummedByProjectForRanges(
      l2beatIds,
      [getLatestDefiTvlRange()],
      DEFI_TVL_TOKEN_FILTERS,
    ),
    getDb().defiTvl.getLatestByProjects(externalIds),
  ])
  return pickLatestDefiTvl(
    l2beatValues,
    externalValues,
    externalChainCountByProject,
  )
}
