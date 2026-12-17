import { ChainSpecificAddress, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { POST_QUANTUM_PRIMITIVES } from '../global/postQuantumPrimitives'

const Address = v.string().transform(ChainSpecificAddress)

const Included = v.strictObject({
  address: Address,
  primitives: v
    .array(v.enum(POST_QUANTUM_PRIMITIVES))
    .check((primitives) => primitives.length > 0, 'must name a primitive'),
})

/** The reviewed corrections of one project, kept in its `pq.json`. A project
 *  is on the post-quantum dashboard only when this file exists. The list of
 *  affected contracts is derived from the `$precompiles` that discovery
 *  records, and this file only corrects it. */
export type PostQuantumPatch = v.infer<typeof PostQuantumPatch>
export const PostQuantumPatch = v
  .strictObject({
    /** Contracts the scan flagged whose flagged cryptography does not protect
     *  user funds or the project's security. */
    exclude: v.array(Address).default([]),
    /** Contracts the scan cannot flag: curves written in plain EVM code, and
     *  contracts on chains other than Ethereum. */
    include: v.array(Included).default([]),
    /** When the project entered the dashboard, if later than the default. */
    since: v.number().transform(UnixTime).optional(),
    /** When the last affected contract was replaced. */
    migratedAt: v.number().transform(UnixTime).optional(),
  })
  .check((patch) => {
    const included = patch.include.map(({ address }) => address)
    const both = included.find((address) => patch.exclude.includes(address))
    if (both) return `${both} is both included and excluded`
    // The later include would replace the earlier one's primitives unnoticed
    const twice = [included, patch.exclude]
      .flatMap((list) => list.filter((a, i) => list.indexOf(a) !== i))
      .at(0)
    return twice ? `${twice} is listed twice` : true
  })
