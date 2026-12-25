import {
  type DehydratedState,
  hashKey,
  type QueryKey,
} from '@tanstack/react-query'

interface QueryToRound {
  queryKey: QueryKey
  /**
   * Fields to leave exact at any depth. Needed when the page shows the
   * difference of two values: it is far smaller than they are, so it shows
   * digits that rounding them would drop.
   */
  exactFields?: string[]
}

/**
 * Rounds the numbers in the given queries' data to 10 significant digits, so
 * the page that embeds them is smaller. Only for the copy sent with a page:
 * derive everything else on the server from the exact data.
 *
 * Our formatters round down, so fewer digits would change shown values. Leave
 * out queries whose values can sit exactly on a rounding tie.
 */
export function roundQueryState(
  state: DehydratedState,
  toRound: QueryToRound[],
): DehydratedState {
  const byHash = new Map(toRound.map((q) => [hashKey(q.queryKey), q]))
  return {
    ...state,
    queries: state.queries.map((query) => {
      const match = byHash.get(query.queryHash)
      if (!match) return query
      const data = roundNumbers(query.state.data, match.exactFields ?? [])
      return { ...query, state: { ...query.state, data } }
    }),
  }
}

/** Returns a copy, as the query cache holds the original. */
function roundNumbers(value: unknown, exactFields: string[]): unknown {
  if (typeof value === 'number') {
    // Integers, such as timestamps and counts, stay exact at any size.
    return Number.isInteger(value) ? value : Number(value.toPrecision(10))
  }
  if (Array.isArray(value)) {
    return value.map((item) => roundNumbers(item, exactFields))
  }
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        exactFields.includes(key) ? item : roundNumbers(item, exactFields),
      ]),
    )
  }
  return value
}
