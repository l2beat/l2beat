import { v } from '@l2beat/validate'
import { POST_QUANTUM_PRIMITIVES } from '../types'

const Address = v
  .string()
  .check(
    (value) => /^[a-z0-9-]+:0x[0-9a-fA-F]{40}$/.test(value),
    'must be a chain-specific address, e.g. eth:0x…',
  )

const Included = v.strictObject({
  address: Address,
  primitives: v.array(v.enum(POST_QUANTUM_PRIMITIVES)),
})

/** The reviewed corrections of one project, kept in its `pq.json`. A project
 *  is on the post-quantum dashboard only when this file exists. The list of
 *  affected contracts is not stored here: it is derived from the
 *  `$precompiles` that discovery records, and this file only corrects it. */
export type PostQuantumPatch = v.infer<typeof PostQuantumPatch>
export const PostQuantumPatch = v.strictObject({
  /** Contracts the scan flagged whose flagged cryptography does not protect
   *  user funds or the project's security. */
  exclude: v.array(Address).default([]),
  /** Contracts the scan cannot flag: curves written in plain EVM code, and
   *  contracts on chains other than Ethereum. */
  include: v.array(Included).default([]),
  /** When the project entered the dashboard, if later than the default. */
  since: v.number().optional(),
  /** When the last affected contract was replaced. */
  migratedAt: v.number().optional(),
})
