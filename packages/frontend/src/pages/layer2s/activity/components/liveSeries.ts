import type { LiveMetric } from '~/components/chart/activity/live/liveMetrics'

type Point = Record<LiveMetric, number>
type Bucket = {
  projectId: string
  bucket: number
  count: number
  uops: number
  gas: number
}

export function emptySeries(): Point[] {
  return Array.from({ length: 30 }, () => ({ uops: 0, tps: 0, gas: 0 }))
}

export function projectSeries(rows: Bucket[]) {
  const series = new Map<string, Point[]>()
  for (const row of rows) {
    const points = series.get(row.projectId) ?? emptySeries()
    points[row.bucket] = {
      uops: row.uops / 10,
      tps: row.count / 10,
      gas: row.gas / 10,
    }
    series.set(row.projectId, points)
  }
  // Don't rank projects with no recent blocks or less than a minute of coverage.
  for (const id of series.keys()) {
    const buckets = rows.filter((row) => row.projectId === id)
    if (
      !buckets.some((row) => row.bucket >= 27) ||
      !buckets.some((row) => row.bucket < 24)
    )
      series.delete(id)
  }
  return series
}

export function lastMinute(points: Point[], key: LiveMetric) {
  return points.slice(-6).reduce((sum, p) => sum + p[key], 0) / 6
}

export function sampleSeries(id: string, now: number) {
  const seed = Array.from(id).reduce((sum, c) => sum + c.charCodeAt(0), 0)
  return emptySeries().map((_, i) => {
    const time = Math.floor(now / 10) + i
    const tps =
      (10 + (seed % 95)) *
      ((1 + 0.6 * Math.sin(time / 3 + seed) + 0.3 * Math.cos(time * seed)) *
        (1 + 0.22 * Math.sin(time / 4) + 0.12 * Math.cos(time * 2)))
    return {
      tps,
      uops: tps * (1 + (seed % 7) / 10),
      gas: tps * (40000 + (seed % 13) * 10000),
    }
  })
}
