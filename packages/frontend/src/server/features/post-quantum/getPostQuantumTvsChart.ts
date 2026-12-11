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

interface TvsProjectRange {
  projectId: ProjectId
  sinceTimestamp: UnixTime
  untilTimestamp?: UnixTime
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
  const excluded = new Set(env.EXCLUDED_TVS_PROJECTS ?? [])

  const { affected, migrated } = await getCachedPostQuantumProjects()
  const projects: TvsProjectRange[] = [...affected, ...migrated]
    .filter((p) => p.hasTvs && !excluded.has(p.id))
    .map((p) => ({
      projectId: p.id as ProjectId,
      sinceTimestamp: UnixTime.toStartOf(
        UnixTime(p.sinceTimestamp ?? 0),
        resolution,
      ),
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

  return buildPostQuantumTvsChart(records, projects, range, UnixTime.now())
}

export function buildPostQuantumTvsChart(
  records: { projectId: string; timestamp: number; value: number }[],
  projects: TvsProjectRange[],
  range: ChartRange,
  now: UnixTime,
): PostQuantumTvsChartData {
  if (records.length === 0) {
    return { chart: [], syncedUntil: undefined }
  }

  const resolution = rangeToResolution(range)
  const totals = new Map<number, number>()
  const firstTsByProject = new Map<string, number>()
  const lastTsByProject = new Map<string, number>()
  let minTimestamp = Number.POSITIVE_INFINITY
  let maxRecordTimestamp = Number.NEGATIVE_INFINITY

  for (const record of records) {
    totals.set(
      record.timestamp,
      (totals.get(record.timestamp) ?? 0) + record.value,
    )
    minTimestamp = Math.min(minTimestamp, record.timestamp)
    maxRecordTimestamp = Math.max(maxRecordTimestamp, record.timestamp)

    const prevFirst = firstTsByProject.get(record.projectId)
    if (prevFirst === undefined || record.timestamp < prevFirst) {
      firstTsByProject.set(record.projectId, record.timestamp)
    }
    const prevLast = lastTsByProject.get(record.projectId)
    if (prevLast === undefined || record.timestamp > prevLast) {
      lastTsByProject.set(record.projectId, record.timestamp)
    }
  }

  const activeLastTimestamps: number[] = []
  for (const project of projects) {
    if (project.untilTimestamp !== undefined) continue
    const lastTs = lastTsByProject.get(project.projectId)
    if (lastTs !== undefined) {
      activeLastTimestamps.push(lastTs)
    }
  }

  const rangeEnd = Math.min(range[1], UnixTime.toStartOf(now, 'hour'))

  // When every affected project has migrated, post-migration points are a
  // confirmed 0. Otherwise, stop publishing totals at the earliest lagging
  // active project so missing rows never look like a withdrawal.
  const syncedUntil =
    activeLastTimestamps.length > 0
      ? Math.min(...activeLastTimestamps)
      : Math.max(maxRecordTimestamp, rangeEnd)

  const endTimestamp = isTvsSynced(UnixTime(syncedUntil))
    ? Math.max(syncedUntil, maxRecordTimestamp)
    : Math.max(syncedUntil, maxRecordTimestamp, rangeEnd)

  const timestamps = generateTimestamps(
    [UnixTime(minTimestamp), UnixTime(endTimestamp)],
    resolution,
    { addTarget: true },
  )

  const projectsWithRecords = projects.filter((p) =>
    firstTsByProject.has(p.projectId),
  )

  return {
    chart: timestamps.map((timestamp) => {
      if (timestamp > syncedUntil) {
        return [timestamp, null]
      }
      const value = totals.get(timestamp)
      if (value !== undefined) {
        return [timestamp, value]
      }
      const anyExpected = projectsWithRecords.some((p) => {
        const first = firstTsByProject.get(p.projectId)
        return (
          first !== undefined &&
          timestamp >= first &&
          (p.untilTimestamp === undefined || timestamp <= p.untilTimestamp)
        )
      })
      return [timestamp, anyExpected ? null : 0]
    }),
    syncedUntil,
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
