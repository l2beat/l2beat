import { UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { pinTvsRange } from '~/server/features/layer2s/tvs/utils/pinTvsRange'
import { generateTimestamps } from '~/server/features/utils/generateTimestamps'
import { getChartStartTimestamp } from '~/server/features/utils/getChartStartTimestamp'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { seededNoise } from '~/server/features/utils/seededNoise'
import { ChartRange, rangeToResolution } from '~/utils/range/range'
import { rangeToDays } from '~/utils/range/rangeToDays'

export const TvsChartByProjectsParams = v.object({
  projectIds: v.array(v.string()),
  range: ChartRange,
  /**
   * Whether value that another project also holds counts once, so it can add up
   * to a site-wide total. By default only when there is more than one project.
   */
  forSummary: v.boolean().optional(),
})

export type TvsChartByProjectsParams = v.infer<typeof TvsChartByProjectsParams>

export interface TvsChartByProjectsResponse {
  chart: [timestamp: number, valuesByProject: Record<string, number | null>][]
  syncedUntil: number | undefined
}

export async function getTvsChartByProjects({
  projectIds,
  range: requestedRange,
  forSummary = projectIds.length !== 1,
}: TvsChartByProjectsParams): Promise<TvsChartByProjectsResponse> {
  const range = pinTvsRange(requestedRange)
  if (projectIds.length === 0) {
    return { chart: [], syncedUntil: undefined }
  }

  if (env.MOCK) {
    return getMockTvsChartByProjects({ projectIds, range })
  }

  const db = getDb()

  const [records, firstTimestamp] = await Promise.all([
    db.tvsTokenValue.getSummedByProjectForRanges(projectIds, [range], {
      forSummary,
      excludeAssociatedTokens: false,
      excludeRwaRestrictedTokens: false,
    }),
    db.tvsTokenValue.getFirstTimestampByProjects(projectIds),
  ])

  if (records.length === 0) {
    return { chart: [], syncedUntil: undefined }
  }

  const valuesByProject = new Map<string, Map<number, number>>()
  let minTimestamp = Number.POSITIVE_INFINITY
  let maxTimestamp = Number.NEGATIVE_INFINITY

  for (const record of records) {
    minTimestamp = Math.min(minTimestamp, record.timestamp)
    maxTimestamp = Math.max(maxTimestamp, record.timestamp)

    let projectMap = valuesByProject.get(record.project)
    if (!projectMap) {
      projectMap = new Map()
      valuesByProject.set(record.project, projectMap)
    }
    projectMap.set(record.timestamp, record.value)
  }

  const resolution = rangeToResolution(range)

  const startTimestamp = getChartStartTimestamp({
    rangeStart: range[0],
    firstProjectTimestamp: firstTimestamp,
    dataStart: minTimestamp,
    resolution,
  })

  const timestamps = generateTimestamps(
    [startTimestamp, maxTimestamp],
    resolution,
    { addTarget: true },
  )

  const chart: TvsChartByProjectsResponse['chart'] = timestamps.map(
    (timestamp) => {
      const valuesByProjectAtTimestamp: Record<string, number | null> = {}
      for (const projectId of projectIds) {
        valuesByProjectAtTimestamp[projectId] =
          valuesByProject.get(projectId)?.get(timestamp) ?? null
      }
      return [timestamp, valuesByProjectAtTimestamp]
    },
  )

  return {
    chart,
    syncedUntil: maxTimestamp,
  }
}

function getMockTvsChartByProjects(
  params: TvsChartByProjectsParams,
): TvsChartByProjectsResponse {
  const days = rangeToDays(params.range) ?? 365
  const to = UnixTime.toStartOf(getMockNow(), 'day')
  const from = params.range[0] ?? to - days * UnixTime.DAY
  const resolution = rangeToResolution(params.range)

  const baseValueByProject = new Map(
    params.projectIds.map((projectId) => [
      projectId,
      seededNoise('tvs-by-project', projectId) * 100_000_000 + 1_000_000,
    ]),
  )

  const chart = generateTimestamps(
    [UnixTime(from), UnixTime(to)],
    resolution,
  ).map((timestamp): TvsChartByProjectsResponse['chart'][number] => {
    const valuesByProject: Record<string, number | null> = {}
    for (const projectId of params.projectIds) {
      const base = baseValueByProject.get(projectId) ?? 0
      valuesByProject[projectId] =
        base * (0.8 + seededNoise('tvs-by-project', projectId, timestamp) * 0.4)
    }
    return [timestamp, valuesByProject]
  })

  return { chart, syncedUntil: to }
}
