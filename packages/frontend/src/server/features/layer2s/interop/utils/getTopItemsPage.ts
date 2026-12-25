import type {
  InteropTopItemsInfiniteParams,
  TokenData,
  TokensPairData,
} from '../types'
import { withTableFlows } from './busiestFlows'
import { sortInteropTopItems } from './sortInteropTopItems'

const PAGE_SIZE = 100

export function getTopItemsPage<T extends TokenData | TokensPairData>(
  items: T[],
  {
    cursor = 0,
    limit = PAGE_SIZE,
    sort,
  }: Pick<InteropTopItemsInfiniteParams, 'cursor' | 'limit' | 'sort'>,
): { items: T[]; nextCursor: number | undefined } {
  const end = cursor + limit
  return {
    // Sorting by flows adds up all of them, so they are cut only afterwards.
    items: sortInteropTopItems(items, sort)
      .slice(cursor, end)
      .map(withTableFlows),
    nextCursor: end < items.length ? end : undefined,
  }
}
