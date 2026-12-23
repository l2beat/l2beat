import type { BlobFeeHourlyRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { seededNoise } from '~/server/features/utils/seededNoise'
import {
  ChartRange,
  type ChartResolution,
  rangeToResolution,
} from '~/utils/range/range'
import { rangeToDays } from '~/utils/range/rangeToDays'
import { generateTimestamps } from '../../utils/generateTimestamps'

/**
 * One bucket of the chart's resolution, in gwei per blob gas: the blob base
 * fee averaged over the bucket's blocks and the highest it reached. Null
 * where no block was indexed. The last bucket is the last complete one
 */
export type BlobFeeChartPoint = [
  timestamp: number,
  avgBlobBaseFee: number | null,
  maxBlobBaseFee: number | null,
]

export const BlobFeeChartParams = v.object({ range: ChartRange })
export type BlobFeeChartParams = v.infer<typeof BlobFeeChartParams>

const WEI_PER_GWEI = 1e9

export async function getBlobFeeChart({
  range,
}: BlobFeeChartParams): Promise<BlobFeeChartPoint[]> {
  const resolution = rangeToResolution(range)
  if (env.MOCK) {
    return getMockBlobFeeChart(range, resolution)
  }
  const [from, to] = range
  const hours = await getDb().blobFeeHourly.getByTimeRange(
    from ?? UnixTime(0),
    to,
  )
  const newest = hours.at(-1)
  if (!newest) return []

  // the newest hour may hold only the blocks indexed so far, so its bucket is
  // still filling: today's, or wherever a lagging indexer stopped
  const completeUntil = UnixTime.toStartOf(newest.timestamp, resolution)
  const completeHours = hours.filter((h) => h.timestamp < completeUntil)
  const first = completeHours[0]
  const last = completeHours.at(-1)
  if (!first || !last) return []

  const buckets = groupByBucket(completeHours, resolution)
  const timestamps = generateTimestamps(
    [
      UnixTime.toStartOf(from ?? first.timestamp, resolution),
      UnixTime.toStartOf(last.timestamp, resolution),
    ],
    resolution,
  )
  return timestamps.map((timestamp) => {
    const bucket = buckets.get(timestamp)
    if (!bucket) return [timestamp, null, null]
    return [
      timestamp,
      bucket.blobBaseFeeSum / bucket.blocks / WEI_PER_GWEI,
      bucket.maxBlobBaseFee / WEI_PER_GWEI,
    ]
  })
}

interface Bucket {
  blocks: number
  blobBaseFeeSum: number
  maxBlobBaseFee: number
}

/** Hours summed into buckets of the resolution, each hour weighing its blocks */
function groupByBucket(
  hours: BlobFeeHourlyRecord[],
  resolution: ChartResolution,
): Map<number, Bucket> {
  const buckets = new Map<number, Bucket>()
  for (const hour of hours) {
    const timestamp = UnixTime.toStartOf(hour.timestamp, resolution)
    const bucket = buckets.get(timestamp) ?? {
      blocks: 0,
      blobBaseFeeSum: 0,
      maxBlobBaseFee: 0,
    }
    bucket.blocks += hour.blocks
    bucket.blobBaseFeeSum += Number(hour.avgBlobBaseFee) * hour.blocks
    bucket.maxBlobBaseFee = Math.max(
      bucket.maxBlobBaseFee,
      Number(hour.maxBlobBaseFee),
    )
    buckets.set(timestamp, bucket)
  }
  return buckets
}

function getMockBlobFeeChart(
  range: ChartRange,
  resolution: ChartResolution,
): BlobFeeChartPoint[] {
  const days = rangeToDays(range) ?? 730
  const to = UnixTime.toStartOf(getMockNow(), resolution)
  const from = range[0] ?? to - days * UnixTime.DAY
  return generateTimestamps([from, to], resolution).map((timestamp) => {
    const avg = 0.002 + seededNoise('blob-fee', timestamp, 'avg') * 0.01
    return [
      timestamp,
      avg,
      avg * (2 + seededNoise('blob-fee', timestamp, 'max') * 20),
    ]
  })
}
