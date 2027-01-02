import type { SummedByProjectRow } from '@l2beat/database'
import type { UnixTime } from '@l2beat/shared-pure'
import isEqual from 'lodash/isEqual'
import { getDb } from '~/server/database'
import { isFrontendCacheEnabled } from '~/utils/FrontendInMemoryCache'
import { SharedSevenDayTvsRows } from './SharedSevenDayTvsRows'

interface TokenFilters {
  excludeAssociatedTokens: boolean
  excludeRwaRestrictedTokens: boolean
}

/** What almost every caller asks for, so the only rows worth keeping. */
const SHARED_FILTERS: TokenFilters = {
  excludeAssociatedTokens: false,
  excludeRwaRestrictedTokens: true,
}

const shared = new SharedSevenDayTvsRows({
  getVersion: getTvsDataVersion,
  load: (projectIds, range) => queryRows(projectIds, range, SHARED_FILTERS),
})

/**
 * Each project's latest TVS row in the range and the one 7 days before it.
 * Only one range is kept, so a past one would push out the rows that nearly
 * every page needs.
 */
export function getSevenDayTvsRows(
  projectIds: string[],
  range: [UnixTime, UnixTime],
  filters: TokenFilters,
  isPast: boolean,
): Promise<Readonly<SummedByProjectRow>[]> {
  const canShare =
    !isPast && isFrontendCacheEnabled() && isEqual(filters, SHARED_FILTERS)

  return canShare
    ? shared.get(projectIds, range)
    : queryRows(projectIds, range, filters)
}

function queryRows(
  projectIds: string[],
  range: [UnixTime, UnixTime],
  filters: TokenFilters,
) {
  return getDb().tvsTokenValue.getSummedByProjectAtLatestAndSevenDaysBefore(
    projectIds,
    range,
    filters,
  )
}

/**
 * The backend has one value indexer per project and writes its state in every
 * transaction that changes token values. It replaces the token metadata
 * (category, associated) on every start. The TVS cleaner does neither, but only
 * drops rows older than the ones read here.
 */
async function getTvsDataVersion(): Promise<string | undefined> {
  const db = getDb()
  const [values, metadata] = await Promise.all([
    db.indexerState.getVersion('tvs_token_value::'),
    db.tvsTokenMetadata.getVersion(),
  ])
  return values && metadata ? `${values}/${metadata}` : undefined
}
