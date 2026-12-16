import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { POST_QUANTUM_ACTION_ORDER } from './postQuantumConstants'

type Compared = Pick<
  PostQuantumEntry,
  'tier' | 'userMigration' | 'unknown' | 'protocolUpgrade'
>

/**
 * Orders the "Contract migration" column: by migration path, lowest friction
 * first, then by how many contracts need that path. Ascending: the table
 * reverses it for a descending sort.
 */
export function compareContractMigration(a: Compared, b: Compared): number {
  return (
    POST_QUANTUM_ACTION_ORDER.indexOf(b.tier) -
      POST_QUANTUM_ACTION_ORDER.indexOf(a.tier) ||
    getTierCount(a) - getTierCount(b)
  )
}

/** A project whose path is signer migration has no contract to migrate. */
function getTierCount(entry: Compared): number {
  return entry.tier === 'signerMigration' ? 0 : entry[entry.tier].count
}
