import type { SortingState } from '@tanstack/react-table'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'

/** What each sortable column of the table sorts by, by column id. */
const SORT_VALUES: Record<
  string,
  (entry: PostQuantumEntry) => number | undefined
> = {
  tvs: (entry) => entry.tvsUsd,
  // The companion column `withChangeSort` adds to `tvs`.
  tvsChange: (entry) => entry.tvsChange7d,
  immutable: (entry) => entry.notUpgradeable.count,
  upgradeable: (entry) => entry.upgradeable.count,
  safes: (entry) => entry.safes.count,
}

/**
 * Sorts the whole list before the table shows its first rows, so a sort
 * reaches every project, not only the ones on screen. Without a sort, or by
 * `#`, the order is the server's: by value secured. Projects without a value
 * go last either way, and ties keep the server's order.
 */
export function sortPostQuantumEntries(
  entries: PostQuantumEntry[],
  sorting: SortingState,
): PostQuantumEntry[] {
  const [sort] = sorting
  if (!sort) return entries
  if (sort.id === '#') return sort.desc ? [...entries].reverse() : entries
  const getValue = SORT_VALUES[sort.id]
  if (!getValue) return entries
  return [...entries].sort((a, b) => {
    const x = getValue(a)
    const y = getValue(b)
    if (x === undefined || y === undefined) {
      return x === y ? 0 : x === undefined ? 1 : -1
    }
    return sort.desc ? y - x : x - y
  })
}
