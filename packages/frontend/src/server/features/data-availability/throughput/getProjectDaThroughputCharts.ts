import type { UnixTime } from '@l2beat/shared-pure'
import type { v } from '@l2beat/validate'
import { env } from '~/env'
import { type ChartRange, rangeToResolution } from '~/utils/range/range'
import { generateTimestamps } from '../../utils/generateTimestamps'
import {
  type DaThroughputChartDataPoint,
  getDaThroughputChartByProjectData,
} from './getDaThroughputChartByProject'
import { getDaThroughputTable } from './getDaThroughputTable'
import {
  getMockProjectDaThroughputChartData,
  getProjectDaThroughputChartData,
  ProjectDaThroughputChartParams,
  type ProjectDaThroughputChartPoint,
} from './getProjectDaThroughputChart'

export type getProjectDaThroughputChartsData = {
  totalChart: {
    data: ProjectDaThroughputChartPoint[]
    range: ChartRange
  }
  byProjectChart: {
    data: DaThroughputChartDataPoint[]
  }
  stats: {
    pastDayAvgCapacityUtilization: number | undefined | null
    pastDayAvgThroughputPerSecond: number | undefined
    largestPoster:
      | {
          name: string
          percentage: number
          totalPosted: number
          href: string | undefined
        }
      | undefined
    totalPosted: number | undefined
  }
  syncedUntil: UnixTime
}

export const ProjectDaThroughputChartDataParams = ProjectDaThroughputChartParams
export type ProjectDaThroughputChartDataParams = v.infer<
  typeof ProjectDaThroughputChartDataParams
>

export async function getProjectDaThroughputCharts(
  params: ProjectDaThroughputChartDataParams,
): Promise<getProjectDaThroughputChartsData | null> {
  if (env.MOCK) {
    const { chart, range, stats, syncedUntil } =
      getMockProjectDaThroughputChartData(params)
    return {
      totalChart: { data: chart, range },
      byProjectChart: { data: [] },
      stats,
      syncedUntil,
    }
  }

  const resolution = rangeToResolution(params.range)

  const [totalChartData, byProjectChartData, throughputTable] =
    await Promise.all([
      getProjectDaThroughputChartData(params),
      getDaThroughputChartByProjectData(params),
      getDaThroughputTable(),
    ])
  const projectData = params.includeL2Only
    ? throughputTable.l2OnlyData[params.projectId]
    : throughputTable.data[params.projectId]

  if (!totalChartData || !byProjectChartData || !projectData) {
    return null
  }

  const from = Math.min(totalChartData.from, byProjectChartData.from)
  const to = Math.max(totalChartData.to, byProjectChartData.to)

  const timestamps = generateTimestamps([from, to], resolution)
  const totalChart: ProjectDaThroughputChartPoint[] = timestamps.map(
    (timestamp) => {
      const posted =
        timestamp <= totalChartData.maxTimestamp
          ? (totalChartData.grouped[timestamp] ?? 0)
          : null
      return [timestamp, posted]
    },
  )

  const byProjectChart: DaThroughputChartDataPoint[] = timestamps.map(
    (timestamp) => {
      const values = byProjectChartData.grouped[timestamp] ?? null
      return [timestamp, values]
    },
  )

  return {
    totalChart: {
      data: totalChart,
      range: [from, to],
    },
    byProjectChart: {
      data: byProjectChart,
    },
    syncedUntil: Math.min(
      totalChartData.syncedUntil,
      byProjectChartData.syncedUntil,
    ),
    stats: {
      pastDayAvgCapacityUtilization:
        projectData.pastDayData?.avgCapacityUtilization,
      pastDayAvgThroughputPerSecond:
        projectData.pastDayData?.avgThroughputPerSecond,
      largestPoster: projectData.pastDayData?.largestPoster,
      totalPosted: projectData.pastDayData?.totalPosted,
    },
  }
}
