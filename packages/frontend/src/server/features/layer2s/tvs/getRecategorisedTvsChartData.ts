import { assert, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import groupBy from 'lodash/groupBy'
import uniq from 'lodash/uniq'
import { env } from '~/env'
import { generateTimestamps } from '~/server/features/utils/generateTimestamps'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { ChartRange, rangeToResolution } from '~/utils/range/range'
import {
  getSummedTvsValues,
  type SummedTvsValues,
} from './utils/getSummedTvsValues'
import { getTvsProjects } from './utils/getTvsProjects'
import {
  createTvsProjectsFilter,
  TvsProjectFilter,
} from './utils/projectFilterUtils'

export const RecategorisedTvsChartDataParams = v.object({
  range: ChartRange,
  excludeAssociatedTokens: v.boolean(),
  excludeRwaRestrictedTokens: v.boolean(),
  filter: TvsProjectFilter,
})

export type RecategorisedTvsChartDataParams = v.infer<
  typeof RecategorisedTvsChartDataParams
>

type RecategorisedTvsChartDataPoint = [
  timestamp: number,
  rollups: number | null,
  validiumsAndOptimiums: number | null,
  others: number | null,
]

type RecategorisedTvsChartData = {
  chart: RecategorisedTvsChartDataPoint[]
  syncedUntil: number
}

/**
 * A function that computes values for chart data of the TVS over time.
 * @returns {
 *  [timestamp, rollups, validiumsAndOptimiums, others][] - all numbers
 * }
 */
export async function getRecategorisedTvsChart({
  range,
  excludeAssociatedTokens,
  excludeRwaRestrictedTokens,
  filter,
}: RecategorisedTvsChartDataParams): Promise<RecategorisedTvsChartData> {
  if (env.MOCK) {
    return getMockTvsChartData({
      range,
      excludeAssociatedTokens,
      excludeRwaRestrictedTokens,
      filter,
    })
  }

  const projectsFilter = createTvsProjectsFilter(filter)

  const tvsProjects = await getTvsProjects(projectsFilter, {
    withoutArchived: true,
  })

  if (tvsProjects.length === 0) {
    return {
      chart: [],
      syncedUntil: UnixTime.now(),
    }
  }

  const groupedByType = groupBy(tvsProjects, (p) => p.category)
  const rollups = groupedByType.rollups?.map(({ projectId }) => projectId) ?? []
  const validiumsAndOptimiums =
    groupedByType.validiumsAndOptimiums?.map(({ projectId }) => projectId) ?? []
  const others = groupedByType.others?.map(({ projectId }) => projectId) ?? []

  const [rollupValues, validiumAndOptimiumsValues, othersValues] =
    await Promise.all([
      getSummedTvsValues(rollups, range, {
        forSummary: true,
        excludeAssociatedTokens,
        excludeRwaRestrictedTokens,
      }),
      getSummedTvsValues(validiumsAndOptimiums, range, {
        forSummary: true,
        excludeAssociatedTokens,
        excludeRwaRestrictedTokens,
      }),
      getSummedTvsValues(others, range, {
        forSummary: true,
        excludeAssociatedTokens,
        excludeRwaRestrictedTokens,
      }),
    ])

  const chart = getChartData(
    rollupValues,
    validiumAndOptimiumsValues,
    othersValues,
  )
  const syncedUntil = chart.findLast(
    ([_, r, v, o]) => r !== null || v !== null || o !== null,
  )?.[0]
  assert(syncedUntil, 'No synced until timestamp found')

  return {
    chart,
    syncedUntil,
  }
}

function getChartData(
  rollupsValues: SummedTvsValues[],
  validiumAndOptimiumsValues: SummedTvsValues[],
  othersValues: SummedTvsValues[],
): RecategorisedTvsChartDataPoint[] {
  const rolupsGroupedByTimestamp = groupBy(rollupsValues, (v) => v.timestamp)
  const validiumAndOptimiumsGroupedByTimestamp = groupBy(
    validiumAndOptimiumsValues,
    (v) => v.timestamp,
  )
  const othersGroupedByTimestamp = groupBy(othersValues, (v) => v.timestamp)

  const timestamps = uniq([
    ...rollupsValues.map((v) => v.timestamp),
    ...validiumAndOptimiumsValues.map((v) => v.timestamp),
    ...othersValues.map((v) => v.timestamp),
  ]).sort()

  const data: [number, number | null, number | null, number | null][] =
    timestamps.map((timestamp) => {
      const rVals = rolupsGroupedByTimestamp[timestamp]
      const vVals = validiumAndOptimiumsGroupedByTimestamp[timestamp]
      const oVals = othersGroupedByTimestamp[timestamp]

      const rTotal =
        rVals?.reduce<number | null>((acc, curr) => {
          if (curr.value !== null) {
            acc = (acc ?? 0) + curr.value
          }
          return acc
        }, null) ?? null
      const vTotal =
        vVals?.reduce<number | null>((acc, curr) => {
          if (curr.value !== null) {
            acc = (acc ?? 0) + curr.value
          }
          return acc
        }, null) ?? null
      const oTotal =
        oVals?.reduce<number | null>((acc, curr) => {
          if (curr.value !== null) {
            acc = (acc ?? 0) + curr.value
          }
          return acc
        }, null) ?? null

      return [timestamp, rTotal, vTotal, oTotal]
    })

  return data
}

function getMockTvsChartData({
  range,
}: RecategorisedTvsChartDataParams): RecategorisedTvsChartData {
  const resolution = rangeToResolution(range)
  const timestamps = generateTimestamps(
    [range[0] ?? 1573776000, range[1]],
    resolution,
  )

  return {
    chart: timestamps.map((timestamp) => {
      return [timestamp, 3000, 2000, 1000]
    }),
    syncedUntil: getMockNow(),
  }
}
