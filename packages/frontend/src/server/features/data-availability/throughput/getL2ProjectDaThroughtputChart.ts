import { assert, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { seededNoise } from '~/server/features/utils/seededNoise'
import { ChartRange, rangeToResolution } from '~/utils/range/range'
import { rangeToDays } from '~/utils/range/rangeToDays'
import { getActivityForProjectAndRange } from '../../layer2s/activity/getActivityForProjectAndRange'
import { generateTimestamps } from '../../utils/generateTimestamps'
import { getChartStartTimestamp } from '../../utils/getChartStartTimestamp'
import { isThroughputSynced } from './isThroughputSynced'
import { getThroughputExpectedTimestamp } from './utils/getThroughputExpectedTimestamp'
import {
  groupByTimestampAndDaLayerId,
  sumGroupedDataPosted,
} from './utils/groupByTimestampAndDaLayerId'

export type L2ProjectDaThroughputChart = {
  chart: L2ProjectDaThroughputChartPoint[]
  syncedUntil: UnixTime
  stats: {
    total: number
    avgPerDay: number
    /** Missing when the range holds no full days of activity, as 24H mostly does */
    postedPerUop: number | undefined
  }
}
type L2ProjectDaThroughputChartPoint = [
  timestamp: number,
  ethereum: number | null,
]

export const L2ProjectDaThroughputChartParams = v.object({
  range: ChartRange.check(([from, to]) => {
    try {
      if (from !== null) UnixTime(from)
      UnixTime(to)
      return true
    } catch {
      return 'Expected Unix timestamps in seconds'
    }
  }),
  projectId: v.string(),
})
export type L2ProjectDaThroughputChartParams = v.infer<
  typeof L2ProjectDaThroughputChartParams
>

export async function getL2ProjectDaThroughputChart({
  projectId,
  range,
}: L2ProjectDaThroughputChartParams): Promise<L2ProjectDaThroughputChart | null> {
  if (env.MOCK) {
    return getMockL2ProjectDaThroughputChart({ range, projectId })
  }

  const db = getDb()
  const resolution = rangeToResolution(range)

  const [throughput, activityRecords, firstTimestamp] = await Promise.all([
    db.dataAvailability.getByProjectIdsAndTimeRange([projectId], range),
    getActivityForProjectAndRange(projectId, range),
    db.dataAvailability.getFirstTimestampByProjectIds([projectId]),
  ])

  if (throughput.length === 0) {
    return null
  }

  const syncedUntil = throughput.at(-1)?.timestamp
  assert(syncedUntil, 'syncedUntil is undefined')

  const { grouped, minTimestamp, maxTimestamp } = groupByTimestampAndDaLayerId(
    throughput,
    resolution,
  )
  const total = sumGroupedDataPosted(grouped)

  const lastPostedTimestamp = Object.entries(grouped).findLast(
    ([_, values]) => values.ethereum && values.ethereum > 0,
  )?.[0]

  const expectedTo = getThroughputExpectedTimestamp({
    to: range[1],
    resolution,
  })
  const adjustedTo = isThroughputSynced({
    to: range[1],
    syncedUntil,
    pastDaySynced: false,
  })
    ? maxTimestamp
    : expectedTo

  const startTimestamp = getChartStartTimestamp({
    rangeStart: range[0],
    firstProjectTimestamp: firstTimestamp,
    dataStart: minTimestamp,
    resolution,
  })

  const timestamps = generateTimestamps(
    [startTimestamp, adjustedTo],
    resolution,
  )

  const chart: L2ProjectDaThroughputChartPoint[] = timestamps.map(
    (timestamp) => {
      const isBeforeLastPost =
        lastPostedTimestamp !== undefined &&
        timestamp <= Number(lastPostedTimestamp)
      return [
        timestamp,
        isBeforeLastPost ? (grouped[timestamp]?.ethereum ?? 0) : null,
      ]
    },
  )

  const days = Math.max(
    1,
    Math.round((syncedUntil - minTimestamp) / UnixTime.DAY),
  )
  const avgPerDay = total / days

  // UOPS are counted per day, so they only match data from whole days
  const startsAtMidnight = range[0] === null || UnixTime.isFull(range[0], 'day')
  const throughputTimestamps = throughput.map((r) => r.timestamp)
  const uopsCount = activityRecords
    .filter(
      (r) =>
        r.timestamp >= Math.min(...throughputTimestamps) &&
        r.timestamp <= Math.max(...throughputTimestamps),
    )
    .reduce((acc, record) => {
      return acc + (record.uopsCount ?? record.count)
    }, 0)

  return {
    chart,
    syncedUntil,
    stats: {
      total,
      avgPerDay,
      postedPerUop:
        startsAtMidnight && uopsCount > 0 ? total / uopsCount : undefined,
    },
  }
}

function getMockL2ProjectDaThroughputChart({
  projectId,
  range,
}: L2ProjectDaThroughputChartParams): L2ProjectDaThroughputChart {
  const days = rangeToDays(range) ?? 730
  const resolution = rangeToResolution(range)
  const to = UnixTime.toStartOf(range[1], resolution)
  const from = range[0] ?? UnixTime.toStartOf(to, 'day') - days * UnixTime.DAY

  const timestamps = generateTimestamps([from, to], resolution)

  let total = 0
  const chart: L2ProjectDaThroughputChartPoint[] = timestamps.map(
    (timestamp) => {
      const ethereum =
        seededNoise('l2-da-throughput', projectId, timestamp) * 900_000_000 +
        90_000_000
      total += ethereum
      return [timestamp, ethereum]
    },
  )

  const numberOfDays = Math.max(1, Math.round((to - from) / UnixTime.DAY))
  const avgPerDay = total / numberOfDays

  const uopsCount = 100_000_000

  return {
    chart,
    syncedUntil: getMockNow(),
    stats: {
      total,
      avgPerDay,
      postedPerUop: total / uopsCount,
    },
  }
}
