import type { Database } from '@l2beat/database'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import uniq from 'lodash/uniq'
import { env } from '~/env'
import {
  POST_QUANTUM_CATEGORIES,
  POST_QUANTUM_CATEGORY_LABELS,
  type PostQuantumCategory,
} from '~/pages/pqai/dashboard/postQuantumConstants'
import { hasTrackedTvs } from '~/pages/pqai/dashboard/postQuantumTvs'
import { getDb } from '~/server/database'
import { isTvsSynced } from '~/server/features/layer2s/tvs/utils/isTvsSynced'
import { pinTvsRange } from '~/server/features/layer2s/tvs/utils/pinTvsRange'
import { generateTimestamps } from '~/server/features/utils/generateTimestamps'
import { ChartRange, rangeToResolution } from '~/utils/range/range'
import {
  getCachedPostQuantumProjects,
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

interface TvsRecord {
  projectId: string
  timestamp: number
  value: number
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

  const { affected, migrated } = await getCachedPostQuantumProjects()
  const counted = [...affected, ...migrated].filter(
    (p) =>
      hasTrackedTvs(p) && (category === undefined || p.category === category),
  )
  const projects: TvsProjectRange[] = counted.map((p) => ({
    projectId: ProjectId(p.id),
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

  const db = getDb()
  // One snapshot for all its queries: a cleanup that lands between them could
  // drop a point or a gap.
  const chart = await db.transaction(
    () => readPostQuantumTvsChart(db, projects, series, range, UnixTime.now()),
    'repeatable read',
  )
  return category === undefined
    ? chart
    : groupSmallSeries(chart, POST_QUANTUM_TVS_MAX_PROJECTS)
}

/**
 * Reads only the values the chart shows. The hourly and six-hourly rows
 * between a daily chart's points are most of the table's recent rows.
 */
export async function readPostQuantumTvsChart(
  db: Pick<Database, 'tvsTokenValue'>,
  projects: TvsProjectRange[],
  series: PostQuantumTvsSeries[],
  range: ChartRange,
  now: UnixTime,
): Promise<PostQuantumTvsChartData> {
  const build = (records: TvsRecord[]) =>
    buildPostQuantumTvsChart(records, projects, series, range, now)

  const bounds = await db.tvsTokenValue.getTimestampBoundsPerProject(
    projects,
    range[0],
    range[1],
    { excludeRwaRestrictedTokens: true },
  )
  if (bounds.length === 0) return build([])

  const first = UnixTime(Math.min(...bounds.map((b) => b.first)))
  const last = UnixTime(Math.max(...bounds.map((b) => b.latest)))
  const completeUntil = Math.min(last, getCompleteUntil(projects, bounds))
  const readUntil = UnixTime(Math.max(first, completeUntil))
  const records = await db.tvsTokenValue.getSummaryValuesAtTimestampsPerProject(
    projects,
    uniq([
      ...generateTimestamps([first, readUntil], rangeToResolution(range)),
      // Off the grid, the chart still needs where each project starts, the
      // latest point that can be complete, and where the records end.
      ...bounds.map((b) => b.first),
      readUntil,
      last,
    ]),
    { excludeRwaRestrictedTokens: true },
  )

  const chart = build(records)
  const unreadFrom =
    chart.syncedUntil === undefined ? first : UnixTime(chart.syncedUntil + 1)
  if (unreadFrom > completeUntil) return chart

  // A project skipped the snapshot at `completeUntil`, so the latest complete
  // one may be any before it, off the grid too.
  const skipped =
    await db.tvsTokenValue.getSummedByTimestampWithProjectsRangesPerProject(
      projects,
      unreadFrom,
      UnixTime(completeUntil),
      {
        forSummary: true,
        excludeAssociatedTokens: false,
        excludeRwaRestrictedTokens: true,
      },
    )
  return build([
    ...records.filter(
      (r) => r.timestamp < unreadFrom || r.timestamp > completeUntil,
    ),
    ...skipped,
  ])
}

/**
 * No later point is complete: a project that has not migrated is expected
 * there, and its values have ended, or never started.
 */
function getCompleteUntil(
  projects: TvsProjectRange[],
  bounds: { projectId: string; latest: UnixTime }[],
): number {
  const latestOf = new Map(bounds.map((b) => [b.projectId, b.latest]))
  return Math.min(
    ...projects
      .filter((p) => p.untilTimestamp === undefined)
      .map((p) => latestOf.get(p.projectId) ?? p.sinceTimestamp - 1),
  )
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

/**
 * A project is expected to have a value from its first one in the range, or
 * from when it entered the dashboard if it has none, until it migrated. A
 * point is known only when every project expected then has a value at that
 * time: a late or skipped snapshot must not look like a withdrawal, and a
 * project that never reported must not drop out of the total unnoticed.
 */
export function buildPostQuantumTvsChart(
  records: TvsRecord[],
  projects: TvsProjectRange[],
  series: PostQuantumTvsSeries[],
  range: ChartRange,
  now: UnixTime,
): PostQuantumTvsChartData {
  const valuesOf = new Map<string, Map<number, number>>()
  for (const { projectId, timestamp, value } of records) {
    const values = valuesOf.get(projectId) ?? new Map<number, number>()
    valuesOf.set(projectId, values)
    values.set(timestamp, (values.get(timestamp) ?? 0) + value)
  }
  const counted = projects.map((project) => {
    const values = valuesOf.get(project.projectId)
    return {
      seriesId: project.seriesId,
      values,
      from: values ? Math.min(...values.keys()) : project.sinceTimestamp,
      until: project.untilTimestamp ?? Number.POSITIVE_INFINITY,
    }
  })

  /** The series' values at a time, and how many projects they add up. Nothing
   *  while a project expected then has no value. */
  const getPoint = (timestamp: number) => {
    const values: Record<string, number> = {}
    for (const { id } of series) values[id] = 0
    let expected = 0
    for (const project of counted) {
      if (timestamp < project.from || timestamp > project.until) continue
      const value = project.values?.get(timestamp)
      if (value === undefined) return undefined
      values[project.seriesId] = (values[project.seriesId] ?? 0) + value
      expected++
    }
    return { values, expected }
  }

  const recorded = [
    ...new Set(
      counted.flatMap((project) => [...(project.values?.keys() ?? [])]),
    ),
  ].sort((a, b) => a - b)
  // Once every project has migrated the total is a known 0, with or without
  // records, so the chart then starts where the range does.
  const allMigrated =
    counted.length > 0 &&
    counted.every((project) => project.until !== Number.POSITIVE_INFINITY)
  const first =
    recorded.at(0) ?? (allMigrated ? (range[0] ?? undefined) : undefined)
  const last = recorded.at(-1) ?? first
  if (first === undefined || last === undefined) return EMPTY

  const rangeEnd = Math.min(range[1], UnixTime.toStartOf(now, 'hour'))
  // While a project still counts, totals are published up to the latest
  // snapshot every expected project has. Once all have migrated, the points
  // after the last migration are a known 0.
  const stillCounted = counted.some(
    (project) =>
      project.until === Number.POSITIVE_INFINITY && project.from <= range[1],
  )
  const syncedUntil = stillCounted
    ? recorded.findLast((timestamp) => (getPoint(timestamp)?.expected ?? 0) > 0)
    : Math.max(last, rangeEnd)
  if (syncedUntil === undefined) return EMPTY

  const endTimestamp = isTvsSynced(UnixTime(syncedUntil))
    ? Math.max(syncedUntil, last)
    : Math.max(syncedUntil, last, rangeEnd)
  const timestamps = generateTimestamps(
    [UnixTime(first), UnixTime(endTimestamp)],
    rangeToResolution(range),
    { addTarget: true },
  )
  // The latest known snapshot stays in the chart when it is off the grid
  if (!timestamps.includes(UnixTime(syncedUntil))) {
    timestamps.push(UnixTime(syncedUntil))
    timestamps.sort((a, b) => a - b)
  }

  const chart = timestamps.map(
    (timestamp): PostQuantumTvsChartData['chart'][number] => [
      timestamp,
      timestamp > syncedUntil ? null : (getPoint(timestamp)?.values ?? null),
    ],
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
