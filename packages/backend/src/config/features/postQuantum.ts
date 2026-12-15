import type { Env } from '@l2beat/backend-tools'
import { UnixTime } from '@l2beat/shared-pure'
import type { PostQuantumConfig } from '../../modules/post-quantum/types'

/**
 * P256VERIFY (0x100) became a precompile with Fusaka, on 3 Dec 2025 at 21:49
 * UTC. Before it a call to its address reached an empty account and succeeded,
 * which the query would count as a verification
 */
const FIRST_FULL_DAY_AFTER_FUSAKA = '2025-12-04'

export function getPostQuantumConfig(env: Env): PostQuantumConfig {
  // The day research's census starts, so the first year can be compared with it day by day
  const firstDay = toDay(env.string('POST_QUANTUM_FIRST_DAY', '2025-12-11'))
  if (firstDay < toDay(FIRST_FULL_DAY_AFTER_FUSAKA)) {
    throw new Error('Post-quantum first day before Fusaka', {
      cause: { firstDay },
    })
  }
  // Off until the production RPC is known to serve debug methods
  const nodeChecks = env.boolean('POST_QUANTUM_NODE_CHECKS', false)
  return { firstDay, nodeChecks }
}

function toDay(date: string): UnixTime {
  const day = UnixTime.fromDate(new Date(`${date}T00:00:00Z`))
  if (Number.isNaN(day) || UnixTime.toYYYYMMDD(day) !== date) {
    throw new Error('Invalid post-quantum day', { cause: { date } })
  }
  return day
}
