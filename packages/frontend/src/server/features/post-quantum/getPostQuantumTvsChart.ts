import { type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { isTvsSynced } from '~/server/features/layer2s/tvs/utils/isTvsSynced'
import { pinTvsRange } from '~/server/features/layer2s/tvs/utils/pinTvsRange'
import { generateTimestamps } from '~/server/features/utils/generateTimestamps'
import { ChartRange, rangeToResolution } from '~/utils/range/range'
import {
  getCachedPostQuantumProjects,
  isIncludedInPostQuantumTvs,
} from './getPostQuantumProjects'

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
    .filter((p) => isIncludedInPostQuantumTvs(p, excluded))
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
  const presentByTimestamp = new Map<number, Set<string>>()
  const firstTsByProject = new Map<string, number>()
  const lastTsByProject = new Map<string, number>()
  let minTimestamp = Number.POSITIVE_INFINITY
  let maxRecordTimestamp = Number.NEGATIVE_INFINITY

  for (const record of records) {
    totals.set(
      record.timestamp,
      (totals.get(record.timestamp) ?? 0) + record.value,
    )
    let present = presentByTimestamp.get(record.timestamp)
    if (!present) {
      present = new Set()
      presentByTimestamp.set(record.timestamp, present)
    }
    present.add(record.projectId)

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
    if (project.sinceTimestamp > range[1]) continue
    const lastTs = lastTsByProject.get(project.projectId)
    if (lastTs === undefined) {
      // An active affected project returned no rows in this window, so no
      // summed total can be published as complete.
      return { chart: [], syncedUntil: undefined }
    }
    activeLastTimestamps.push(lastTs)
  }

  const projectsWithRecords = projects.filter((p) =>
    firstTsByProject.has(p.projectId),
  )

  const getPointState = (
    timestamp: number,
  ): 'complete' | 'empty' | 'incomplete' => {
    const present = presentByTimestamp.get(timestamp)
    let anyExpected = false
    for (const project of projectsWithRecords) {
      const first = firstTsByProject.get(project.projectId)
      const expected =
        first !== undefined &&
        timestamp >= first &&
        (project.untilTimestamp === undefined ||
          timestamp <= project.untilTimestamp)
      if (!expected) continue
      anyExpected = true
      if (!present?.has(project.projectId)) {
        return 'incomplete'
      }
    }
    return anyExpected ? 'complete' : 'empty'
  }

  const rangeEnd = Math.min(range[1], UnixTime.toStartOf(now, 'hour'))

  // When every affected project has migrated, post-migration points are a
  // confirmed 0. Otherwise, stop publishing totals at the latest timestamp
  // where every expected project has a snapshot, so lagging or skipped rows
  // never look like a withdrawal or hide the latest complete snapshot.
  let syncedUntil: number
  if (activeLastTimestamps.length > 0) {
    const ceiling = Math.min(...activeLastTimestamps)
    const candidateTimestamps = [...presentByTimestamp.keys()]
      .filter((ts) => ts <= ceiling)
      .sort((a, b) => b - a)
    const latestComplete = candidateTimestamps.find(
      (ts) => getPointState(ts) === 'complete',
    )
    if (latestComplete === undefined) {
      return { chart: [], syncedUntil: undefined }
    }
    syncedUntil = latestComplete
  } else {
    syncedUntil = Math.max(maxRecordTimestamp, rangeEnd)
  }

  const endTimestamp = isTvsSynced(UnixTime(syncedUntil))
    ? Math.max(syncedUntil, maxRecordTimestamp)
    : Math.max(syncedUntil, maxRecordTimestamp, rangeEnd)

  const timestamps = generateTimestamps(
    [UnixTime(minTimestamp), UnixTime(endTimestamp)],
    resolution,
    { addTarget: true },
  )
  // Keep the latest complete snapshot in the series even if a lagging or
  // skipped project splits `syncedUntil` from `endTimestamp`.
  if (
    syncedUntil >= minTimestamp &&
    syncedUntil <= endTimestamp &&
    !timestamps.includes(UnixTime(syncedUntil))
  ) {
    timestamps.push(UnixTime(syncedUntil))
    timestamps.sort((a, b) => a - b)
  }

  return {
    chart: timestamps.map((timestamp) => {
      if (timestamp > syncedUntil) {
        return [timestamp, null]
      }
      const state = getPointState(timestamp)
      if (state === 'incomplete') {
        return [timestamp, null]
      }
      if (state === 'empty') {
        return [timestamp, 0]
      }
      return [timestamp, totals.get(timestamp) ?? null]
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
