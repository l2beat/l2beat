import { type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { isTvsSynced } from '~/server/features/layer2s/tvs/utils/isTvsSynced'
import { pinTvsRange } from '~/server/features/layer2s/tvs/utils/pinTvsRange'
import { generateTimestamps } from '~/server/features/utils/generateTimestamps'
import { ChartRange, rangeToResolution } from '~/utils/range/range'
import { getCachedPostQuantumProjects } from './getPostQuantumProjects'

export const PostQuantumTvsChartParams = v.object({
  range: ChartRange,
})
export type PostQuantumTvsChartParams = v.infer<
  typeof PostQuantumTvsChartParams
>

export interface PostQuantumTvsChartData {
  /** Null where the value is not synced yet. */
  chart: [timestamp: number, value: number | null][]
  syncedUntil: number | undefined
}

/**
 * The value secured by every project on the dashboard, summed. A project
 * counts for its whole history, as if its contracts had always been what they
 * are now, and stops counting on the day it migrated. Value two projects share
 * is counted once.
 */
export async function getPostQuantumTvsChart({
  range: requestedRange,
}: PostQuantumTvsChartParams): Promise<PostQuantumTvsChartData> {
  const range = pinTvsRange(requestedRange)
  const resolution = rangeToResolution(range)

  const { affected, migrated } = await getCachedPostQuantumProjects()
  const projects = [...affected, ...migrated]
    .filter((p) => p.hasTvs)
    .map((p) => ({
      projectId: p.id as ProjectId,
      sinceTimestamp: UnixTime(p.sinceTimestamp ?? 0),
      untilTimestamp:
        p.migratedAt !== undefined ? UnixTime(p.migratedAt) : undefined,
    }))
  if (projects.length === 0) {
    return { chart: [], syncedUntil: undefined }
  }

  if (env.MOCK) {
    return getMockPostQuantumTvsChart(range)
  }

  const records =
    await getDb().tvsTokenValue.getSummedByTimestampWithProjectsRangesPerProject(
      projects,
      range[0],
      range[1],
      {
        forSummary: true,
        excludeAssociatedTokens: false,
        excludeRwaRestrictedTokens: true,
      },
    )
  if (records.length === 0) {
    return { chart: [], syncedUntil: undefined }
  }

  const totals = new Map<number, number>()
  let minTimestamp = Number.POSITIVE_INFINITY
  let maxTimestamp = Number.NEGATIVE_INFINITY
  for (const record of records) {
    totals.set(
      record.timestamp,
      (totals.get(record.timestamp) ?? 0) + record.value,
    )
    minTimestamp = Math.min(minTimestamp, record.timestamp)
    maxTimestamp = Math.max(maxTimestamp, record.timestamp)
  }

  // When TVS lags, run to the range end so the gap shows as unsynced.
  const endTimestamp = isTvsSynced(maxTimestamp)
    ? maxTimestamp
    : Math.min(range[1], UnixTime.toStartOf(UnixTime.now(), 'hour'))
  const timestamps = generateTimestamps(
    [UnixTime(minTimestamp), UnixTime(endTimestamp)],
    resolution,
    { addTarget: true },
  )

  return {
    chart: timestamps.map((timestamp) => [
      timestamp,
      timestamp > maxTimestamp ? null : (totals.get(timestamp) ?? null),
    ]),
    syncedUntil: maxTimestamp,
  }
}

function getMockPostQuantumTvsChart(
  range: ChartRange,
): PostQuantumTvsChartData {
  const timestamps = generateTimestamps(
    [range[0] ?? 1573776000, range[1]],
    rangeToResolution(range),
  )
  return {
    chart: timestamps.map((timestamp, i) => [
      timestamp,
      40_000_000_000 + 10_000_000 * i,
    ]),
    syncedUntil: timestamps.at(-1),
  }
}
