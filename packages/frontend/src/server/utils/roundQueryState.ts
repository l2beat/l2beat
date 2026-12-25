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
 * Enough that what the browser works out from rounded numbers, such as USD
 * amounts and percentages, shows the same digits. Each digit less makes a
 * change ten times as likely.
 */
const DIGITS = 12

/**
 * Shortens the numbers in the given queries' data, so the page that embeds
 * them is smaller. Only for the copy sent with a page: derive everything else
 * on the server from the exact data.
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
  if (typeof value === 'number') return roundNumber(value)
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

function roundNumber(value: number): number {
  // Integers, such as timestamps and counts, stay exact at any size.
  if (Number.isInteger(value)) return value
  const rounded = Number(value.toPrecision(DIGITS))
  // We show at most 6 digits, so a shown value changes only when rounding lands
  // on a number that short: 34,129,999.99999996 shows as 34.12 M, 34,130,000
  // as 34.13 M. Such a number stays exact.
  return rounded === Number(value.toPrecision(7)) ? value : rounded
}
