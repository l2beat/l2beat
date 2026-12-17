/**
 * What is known of a project's value secured. The states are kept apart
 * because each means something else for a total: an untracked project is
 * outside it, an unavailable one is missing from it, a stale one is in it at
 * an old value.
 */
export type PostQuantumTvs =
  /** We don't track its value, or it is left out of our totals. */
  | { status: 'untracked' }
  /** Tracked, but with no value in the last days. */
  | { status: 'unavailable' }
  | ({ status: 'synced' } & PostQuantumTvsValue)
  /** The last known value: it stopped updating. `warning` says since when. */
  | ({ status: 'stale'; warning: string } & PostQuantumTvsValue)

interface PostQuantumTvsValue {
  usd: number
  /** Change over the last 7 days, as a ratio. */
  change7d: number
}

/** Whether the project is in the chart's totals. The coverage counts use it
 *  too, so the two always agree. */
export function hasTrackedTvs(project: { tvs: PostQuantumTvs }): boolean {
  return project.tvs.status !== 'untracked'
}

/** The value secured, where there is one to show. */
export function getTvsUsd(tvs: PostQuantumTvs): number | undefined {
  return 'usd' in tvs ? tvs.usd : undefined
}

export function getTvsChange7d(tvs: PostQuantumTvs): number | undefined {
  return 'change7d' in tvs ? tvs.change7d : undefined
}
