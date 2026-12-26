import type { Database } from '@l2beat/database'
import {
  createIndexerId,
  INDEXER_NAMES,
} from '../../../tools/uif/indexerIdentity'

/**
 * Tells the website that token values of the project changed. It keeps sums of
 * them until then. Call it in the transaction that changes the values.
 * Returns false before the project's indexer has saved its first state.
 */
export async function touchTokenValues(
  db: Database,
  projectId: string,
): Promise<boolean> {
  const touched = await db.indexerState.touch(
    createIndexerId(INDEXER_NAMES.TVS_TOKEN_VALUE, projectId),
  )
  return touched > 0
}
