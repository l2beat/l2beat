import { type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import {
  POST_QUANTUM_CATEGORIES,
  POST_QUANTUM_CATEGORY_LABELS,
  type PostQuantumCategory,
} from '~/pages/pqai/dashboard/postQuantumConstants'
import { getDb } from '~/server/database'
import { isTvsSynced } from '~/server/features/layer2s/tvs/utils/isTvsSynced'
import { pinTvsRange } from '~/server/features/layer2s/tvs/utils/pinTvsRange'
import { generateTimestamps } from '~/server/features/utils/generateTimestamps'
import { ChartRange, rangeToResolution } from '~/utils/range/range'
import {
  getCachedPostQuantumProjects,
  isIncludedInPostQuantumTvs,
  type PostQuantumProject,
} from './getPostQuantumProjects'

export const PostQuantumTvsChartParams = v.object({
  range: ChartRange,
  /** Without it, the chart stacks the categories; with it, the projects of
   *  that category. */
  category: v.enum(POST_QUANTUM_CATEGORIES).optional(),
})
export type PostQuantumTvsChartParams = v.infer<
  typeof PostQuantumTvsChartParams
>

/** How many projects a category's chart stacks before it groups the rest. */
export const POST_QUANTUM_TVS_MAX_PROJECTS = 8
export const POST_QUANTUM_TVS_OTHERS_ID = 'others'

export interface PostQuantumTvsSeries {
  id: string
  name: string
}

export interface PostQuantumTvsChartData {
  /** What the chart stacks, largest first by the latest synced value. */
  series: PostQuantumTvsSeries[]
  /** Values by series id. Null where the total is not synced yet. */
  chart: [timestamp: number, values: Record<string, number> | null][]
  syncedUntil: number | undefined
}

interface TvsProjectRange {
  projectId: ProjectId
  /** The series the project's value adds up into. */
  seriesId: string
  sinceTimestamp: UnixTime
  untilTimestamp?: UnixTime
}

const EMPTY: PostQuantumTvsChartData = {
  series: [],
  chart: [],
  syncedUntil: undefined,
}

/**
 * The value secured by the projects on the dashboard, stacked by category, or
 * by project within one category. A project counts for its whole history, as
 * if its contracts had always been what they are now, and stops counting on
 * the day it migrated. Value two projects share is counted once.
 */
export async function getPostQuantumTvsChart({
  range: requestedRange,
  category,
}: PostQuantumTvsChartParams): Promise<PostQuantumTvsChartData> {
  const range = pinTvsRange(requestedRange)
  const resolution = rangeToResolution(range)
  const excluded = new Set(env.EXCLUDED_TVS_PROJECTS ?? [])

  const { affected, migrated } = await getCachedPostQuantumProjects()
  const counted = [...affected, ...migrated].filter(
    (p) =>
      isIncludedInPostQuantumTvs(p, excluded) &&
      (category === undefined || p.category === category),
  )
  const projects: TvsProjectRange[] = counted.map((p) => ({
    projectId: p.id as ProjectId,
    seriesId: category === undefined ? p.category : p.id,
    sinceTimestamp: UnixTime.toStartOf(
      UnixTime(p.sinceTimestamp ?? 0),
      resolution,
    ),
    untilTimestamp:
      p.migratedAt !== undefined ? UnixTime(p.migratedAt) : undefined,
  }))
  if (projects.length === 0) return EMPTY

  const series = getSeries(counted, category)
  if (env.MOCK) {
    return getMockPostQuantumTvsChart(range, series, category)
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

  const chart = buildPostQuantumTvsChart(
    records,
    projects,
    series,
    range,
    UnixTime.now(),
  )
  return category === undefined
    ? chart
    : groupSmallSeries(chart, POST_QUANTUM_TVS_MAX_PROJECTS)
}

/** The categories, or one category's projects, that have value to show. */
function getSeries(
  projects: PostQuantumProject[],
  category: PostQuantumCategory | undefined,
): PostQuantumTvsSeries[] {
  if (category !== undefined) {
    return projects.map((p) => ({ id: p.id, name: p.name }))
  }
  return POST_QUANTUM_CATEGORIES.filter((c) =>
    projects.some((p) => p.category === c),
  ).map((c) => ({ id: c, name: POST_QUANTUM_CATEGORY_LABELS[c] }))
}

export function buildPostQuantumTvsChart(
  records: { projectId: string; timestamp: number; value: number }[],
  projects: TvsProjectRange[],
  series: PostQuantumTvsSeries[],
  range: ChartRange,
  now: UnixTime,
): PostQuantumTvsChartData {
  if (records.length === 0) return EMPTY

  const resolution = rangeToResolution(range)
  const seriesOf = new Map(projects.map((p) => [p.projectId, p.seriesId]))
  const totals = new Map<number, Map<string, number>>()
  const presentByTimestamp = new Map<number, Set<string>>()
  const firstTsByProject = new Map<string, number>()
  const lastTsByProject = new Map<string, number>()
  let minTimestamp = Number.POSITIVE_INFINITY
  let maxRecordTimestamp = Number.NEGATIVE_INFINITY

  for (const record of records) {
    const seriesId = seriesOf.get(record.projectId as ProjectId)
    if (seriesId === undefined) continue
    let values = totals.get(record.timestamp)
    if (!values) {
      values = new Map()
      totals.set(record.timestamp, values)
    }
    values.set(seriesId, (values.get(seriesId) ?? 0) + record.value)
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
      return EMPTY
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
    if (latestComplete === undefined) return EMPTY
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

  // Every series is in every synced point, at 0 where it holds nothing then.
  const toValues = (timestamp: number) => {
    const values: Record<string, number> = {}
    for (const { id } of series) {
      values[id] = totals.get(timestamp)?.get(id) ?? 0
    }
    return values
  }

  const chart = timestamps.map(
    (timestamp): PostQuantumTvsChartData['chart'][number] => {
      if (timestamp > syncedUntil) return [timestamp, null]
      const state = getPointState(timestamp)
      if (state === 'incomplete') return [timestamp, null]
      if (state === 'complete' && !totals.has(timestamp)) {
        return [timestamp, null]
      }
      return [timestamp, toValues(timestamp)]
    },
  )
  return { series: sortByLatest(series, chart), chart, syncedUntil }
}

/** Largest first by the latest synced point, so the stack and legend match
 *  the table's order. */
function sortByLatest(
  series: PostQuantumTvsSeries[],
  chart: PostQuantumTvsChartData['chart'],
): PostQuantumTvsSeries[] {
  const latest = chart.findLast((point) => point[1] !== null)?.[1] ?? {}
  return [...series].sort(
    (a, b) =>
      (latest[b.id] ?? 0) - (latest[a.id] ?? 0) || a.name.localeCompare(b.name),
  )
}

/**
 * Keeps the largest `max` series and adds up the rest into one, so a category
 * with dozens of projects still reads as a chart. Expects series sorted
 * largest first.
 */
export function groupSmallSeries(
  data: PostQuantumTvsChartData,
  max: number,
): PostQuantumTvsChartData {
  if (data.series.length <= max + 1) return data
  const kept = data.series.slice(0, max)
  const grouped = data.series.slice(max)
  return {
    ...data,
    series: [
      ...kept,
      {
        id: POST_QUANTUM_TVS_OTHERS_ID,
        name: `${grouped.length} others`,
      },
    ],
    chart: data.chart.map(([timestamp, values]) => {
      if (values === null) return [timestamp, null]
      const next: Record<string, number> = {}
      for (const { id } of kept) next[id] = values[id] ?? 0
      next[POST_QUANTUM_TVS_OTHERS_ID] = grouped.reduce(
        (sum, { id }) => sum + (values[id] ?? 0),
        0,
      )
      return [timestamp, next]
    }),
  }
}

function getMockPostQuantumTvsChart(
  range: ChartRange,
  series: PostQuantumTvsSeries[],
  category: PostQuantumCategory | undefined,
): PostQuantumTvsChartData {
  const timestamps = generateTimestamps(
    [range[0] ?? 1573776000, range[1]],
    rangeToResolution(range),
  )
  // Falling sizes, so the stack has a clear order.
  const base = (index: number) => 30_000_000_000 / (index + 1) ** 1.6
  const chart = timestamps.map(
    (timestamp, i): PostQuantumTvsChartData['chart'][number] => [
      timestamp,
      Object.fromEntries(
        series.map(({ id }, index) => [
          id,
          base(index) * (1 + 0.0004 * i + 0.02 * Math.sin(i / 9 + index)),
        ]),
      ),
    ],
  )
  const data = { series, chart, syncedUntil: timestamps.at(-1) }
  return category === undefined
    ? data
    : groupSmallSeries(data, POST_QUANTUM_TVS_MAX_PROJECTS)
}
