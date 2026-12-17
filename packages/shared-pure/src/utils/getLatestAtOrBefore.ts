/**
 * For each timestamp, the value of the latest point at or before it, if that
 * point is at most `maxAge` older. Both lists are oldest first.
 */
export function getLatestAtOrBefore(
  timestamps: number[],
  points: { timestamp: number; value: number }[],
  maxAge: number,
): (number | null)[] {
  let next = 0
  let latest: { timestamp: number; value: number } | undefined
  return timestamps.map((timestamp) => {
    while (
      next < points.length &&
      (points[next]?.timestamp ?? 0) <= timestamp
    ) {
      latest = points[next]
      next++
    }
    return latest && timestamp - latest.timestamp <= maxAge
      ? latest.value
      : null
  })
}
