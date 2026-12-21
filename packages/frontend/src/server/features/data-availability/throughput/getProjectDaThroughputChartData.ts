import { UnixTime } from '@l2beat/shared-pure'
import type { v } from '@l2beat/validate'
import { env } from '~/env'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { seededNoise } from '~/server/features/utils/seededNoise'
import type { ChartRange } from '~/utils/range/range'
import { rangeToDays } from '~/utils/range/rangeToDays'
import { generateTimestamps } from '../../utils/generateTimestamps'
import { getDaThroughputTable } from './getDaThroughputTable'
import {
  getProjectDaThroughputChart,
  ProjectDaThroughputChartParams,
} from './getProjectDaThroughputChart'

type ProjectDaThroughputChartData = {
  chart: ProjectDaThroughputChartPoint[]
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
  range: ChartRange
  syncedUntil: UnixTime
}
export type ProjectDaThroughputChartPoint = [
  timestamp: number,
  value: number | null,
]

export const ProjectDaThroughputChartDataParams = ProjectDaThroughputChartParams
export type ProjectDaThroughputChartDataParams = v.infer<
  typeof ProjectDaThroughputChartDataParams
>

export async function getProjectDaThroughputChartData(
  params: ProjectDaThroughputChartDataParams,
): Promise<ProjectDaThroughputChartData | null> {
  if (env.MOCK) {
    return getMockProjectDaThroughputChartData(params)
  }

  const [chartData, throughputTable] = await Promise.all([
    getProjectDaThroughputChart(params),
    getDaThroughputTable(),
  ])
  const projectData = params.includeL2Only
    ? throughputTable.l2OnlyData[params.projectId]
    : throughputTable.data[params.projectId]

  if (!chartData || chartData.chart.length === 0 || !projectData) {
    return null
  }

  return {
    ...chartData,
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

function getMockProjectDaThroughputChartData({
  projectId,
  range,
  includeL2Only,
}: ProjectDaThroughputChartDataParams): ProjectDaThroughputChartData {
  const days = rangeToDays(range) ?? 730
  const to = UnixTime.toStartOf(UnixTime.now(), 'day')
  const from = range[0] ?? to - days * UnixTime.DAY
  const key = ['da-throughput', projectId, String(includeL2Only)]

  const timestamps = generateTimestamps([from, to], 'day')
  return {
    chart: timestamps.map((timestamp) => {
      const throughputValue =
        seededNoise(...key, timestamp) * 900_000_000 + 90_000_000

      return [timestamp, Math.round(throughputValue)]
    }),
    stats: {
      pastDayAvgCapacityUtilization: seededNoise(...key, 'utilization') * 100,
      pastDayAvgThroughputPerSecond:
        seededNoise(...key, 'per-second') * 900_000,
      largestPoster: undefined,
      totalPosted: seededNoise(...key, 'total') * 900_000_000 + 90_000_000,
    },
    range: [from, to],
    syncedUntil: getMockNow(),
  }
}
