import type { UnixTime } from '@l2beat/shared-pure'
import { getDb } from '~/server/database'
import type { InteropTokenParams, ScopedInteropTransfer } from '../types'
import { getAggregatedInteropSnapshotTimestamp } from './getAggregatedInteropTimestamp'
import { scopeTokenRows } from './scopeRecordsToToken'

interface InteropTokenRecordsResult {
  records: ScopedInteropTransfer[]
  snapshotTimestamp: UnixTime | undefined
}

/**
 * Reads only the token's rows, as loading the whole snapshot takes most of a
 * token page's time.
 */
export async function getInteropTokenRecords(
  { tokenId, from, to }: InteropTokenParams,
  /** Pass when already resolved to skip the lookup. */
  snapshotTimestamp?: UnixTime,
): Promise<InteropTokenRecordsResult> {
  const resolvedSnapshotTimestamp =
    snapshotTimestamp ?? (await getAggregatedInteropSnapshotTimestamp())
  if (!resolvedSnapshotTimestamp) {
    return { records: [], snapshotTimestamp: undefined }
  }

  const rows =
    await getDb().aggregatedInteropToken.getByTokenChainsAndTimestamp(
      tokenId,
      resolvedSnapshotTimestamp,
      from,
      to,
    )

  return {
    records: scopeTokenRows(rows, tokenId),
    snapshotTimestamp: resolvedSnapshotTimestamp,
  }
}
