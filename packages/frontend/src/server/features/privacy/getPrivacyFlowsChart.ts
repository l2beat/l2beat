import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { generateTimestamps } from '~/server/features/utils/generateTimestamps'
import { getChartStartTimestamp } from '~/server/features/utils/getChartStartTimestamp'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { seededNoise } from '~/server/features/utils/seededNoise'
import { ps } from '~/server/projects'
import {
  ChartRange,
  type ChartResolution,
  rangeToResolution,
} from '~/utils/range/range'
import { rangeToDays } from '~/utils/range/rangeToDays'
import {
  getPrivacyFlowBuckets,
  getPrivacyFlowSync,
  type PrivacyFlowSync,
} from './utils/getPrivacyFlowSync'

export const PrivacyFlowsChartParams = v.object({
  projectIds: v.array(v.string()),
  range: ChartRange,
  /** Only the flows of these buckets of the projects. All when left out. */
  bucketIds: v.array(v.string()).optional(),
})

export type PrivacyFlowsChartParams = v.infer<typeof PrivacyFlowsChartParams>

export type PrivacyFlowsChartPoint = [
  timestamp: number,
  depositsCount: number,
  withdrawalsCount: number,
  depositsValueUsd: number,
  withdrawalsValueUsd: number,
]

export interface PrivacyFlowsChartResponse {
  chart: PrivacyFlowsChartPoint[]
  /** Start of the last period every bucket has fully indexed. */
  syncedUntil: number | undefined
}

export async function getPrivacyFlowsChart(
  params: PrivacyFlowsChartParams,
): Promise<PrivacyFlowsChartResponse> {
  if (params.projectIds.length === 0) {
    return { chart: [], syncedUntil: undefined }
  }

  if (env.MOCK) {
    return getMockPrivacyFlowsChart(params)
  }

  const db = getDb()
  const projects = await ps.getProjects({
    ids: params.projectIds.map(ProjectId),
    select: ['privacyInfo'],
  })
  const buckets = getPrivacyFlowBuckets(projects).filter(
    (bucket) => !params.bucketIds || params.bucketIds.includes(bucket.id),
  )
  if (params.bucketIds && buckets.length === 0) {
    return { chart: [], syncedUntil: undefined }
  }
  const records = await db.syncMetadata.getByFeatureAndIds(
    'privacy',
    buckets.map((bucket) => bucket.id),
  )
  const sync = getPrivacyFlowSync(buckets, records)
  const { resolution, from, to, syncedUntil } = getPrivacyFlowsChartWindow(
    params.range,
    sync,
    UnixTime.now(),
  )
  const step = UnixTime.periodToSeconds(resolution)

  const [allRows, firstProjectTimestamp] = await Promise.all([
    db.privacyFlowEvent.getBucketedByProjectIds(
      params.projectIds,
      from,
      to,
      resolution,
    ),
    db.privacyFlowEvent.getFirstTimestampByProjectIds(params.projectIds),
  ])
  const rows = params.bucketIds
    ? allRows.filter((row) => params.bucketIds?.includes(row.bucketId))
    : allRows
  // A bucket can start years after its project, and is indexed from its
  // start, so the chart of selected buckets starts with them.
  const bucketsSince = params.bucketIds
    ? Math.min(...buckets.map((bucket) => bucket.sinceTimestamp))
    : undefined
  const firstTimestamp = bucketsSince ?? firstProjectTimestamp

  if (rows.length === 0) {
    const emptyFrom = getEmptyChartFrom(from, bucketsSince, resolution)
    // Without sync metadata nothing is known to be indexed, so no flows is
    // no data, not a quiet pool.
    if (sync === undefined || emptyFrom === null || to - step < emptyFrom) {
      return { chart: [], syncedUntil }
    }
    return {
      chart: generateTimestamps([emptyFrom, to - step], resolution).map(
        (timestamp) => [timestamp, 0, 0, 0, 0],
      ),
      syncedUntil,
    }
  }

  const start = getChartStartTimestamp({
    rangeStart: from,
    firstProjectTimestamp: firstTimestamp,
    dataStart: Math.min(...rows.map((row) => row.timestamp)),
    resolution,
  })

  const grouped = new Map<
    number,
    {
      depositsCount: number
      withdrawalsCount: number
      depositsValueUsd: number
      withdrawalsValueUsd: number
    }
  >()

  for (const row of rows) {
    const entry = grouped.get(row.timestamp) ?? {
      depositsCount: 0,
      withdrawalsCount: 0,
      depositsValueUsd: 0,
      withdrawalsValueUsd: 0,
    }

    entry.depositsCount += row.depositCount
    entry.withdrawalsCount += row.withdrawalCount
    entry.depositsValueUsd += row.depositValueUsd
    entry.withdrawalsValueUsd += row.withdrawalValueUsd

    grouped.set(row.timestamp, entry)
  }

  return {
    // `to` is exclusive: the query never returns data for that bucket, so we
    // stop one bucket earlier to avoid a trailing empty data point.
    chart: generateTimestamps([start, to - step], resolution).map(
      (timestamp) => {
        const entry = grouped.get(timestamp)
        return [
          timestamp,
          entry?.depositsCount ?? 0,
          entry?.withdrawalsCount ?? 0,
          entry?.depositsValueUsd ?? 0,
          entry?.withdrawalsValueUsd ?? 0,
        ]
      },
    ),
    syncedUntil,
  }
}

/**
 * The buckets to chart. Each is a sum over its period, so only periods the
 * indexers have fully covered are shown: the chart runs up to the furthest
 * bucket's height, and `syncedUntil` marks where the slowest one is, so the
 * chart can grey out what a backfill has not reached yet. The range end is
 * honoured up to that height, with the period it falls in included: a
 * preset's end is only a guess of what is synced, a custom range's is chosen.
 */
export function getPrivacyFlowsChartWindow(
  range: ChartRange,
  sync: PrivacyFlowSync | undefined,
  now: UnixTime,
): {
  resolution: ChartResolution
  from: UnixTime | null
  /** Exclusive. */
  to: UnixTime
  syncedUntil: UnixTime | undefined
} {
  const resolution = rangeToResolution(range)
  const step = UnixTime.periodToSeconds(resolution)
  return {
    resolution,
    from: range[0] === null ? null : UnixTime.toStartOf(range[0], resolution),
    to: Math.min(
      UnixTime.toStartOf(sync?.reached ?? now, resolution),
      UnixTime.toStartOf(range[1], resolution) + step,
    ),
    syncedUntil:
      sync === undefined
        ? undefined
        : UnixTime.toStartOf(sync.slowest, resolution) - step,
  }
}

/**
 * Where a chart without flows starts: at the range start, but not before the
 * selected buckets existed, so a pool reads as quiet only once it was there.
 * On the whole history, selected buckets start when they did; all of a
 * project's buckets, with no rows, give no chart.
 */
export function getEmptyChartFrom(
  from: UnixTime | null,
  bucketsSince: number | undefined,
  resolution: ChartResolution,
): number | null {
  if (bucketsSince === undefined) return from
  const since = UnixTime.toStartOf(UnixTime(bucketsSince), resolution)
  return from === null ? since : Math.max(from, since)
}

function getMockPrivacyFlowsChart(
  params: PrivacyFlowsChartParams,
): PrivacyFlowsChartResponse {
  const resolution = rangeToResolution(params.range)
  const days = rangeToDays(params.range) ?? 365
  const to = UnixTime.toStartOf(getMockNow(), resolution)
  const from = params.range[0] ?? to - days * UnixTime.DAY
  const key = [...params.projectIds, ...(params.bucketIds ?? [])].sort().join()
  const noise = (...keys: (string | number)[]) =>
    seededNoise('privacy-flows', key, ...keys)

  const chart = generateTimestamps([from, to], resolution).map(
    (timestamp): PrivacyFlowsChartPoint => {
      const depositsCount = Math.round(noise(timestamp, 'deposits') * 100)
      const withdrawalsCount = Math.round(noise(timestamp, 'withdrawals') * 100)
      return [
        timestamp,
        depositsCount,
        withdrawalsCount,
        depositsCount * (noise(timestamp, 'deposit-usd') * 9000 + 1000),
        withdrawalsCount * (noise(timestamp, 'withdrawal-usd') * 9000 + 1000),
      ]
    },
  )

  return { chart, syncedUntil: to }
}
