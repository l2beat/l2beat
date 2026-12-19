import { env } from '~/env'

export const POST_QUANTUM_TAG_LABEL = 'PQ-related'

/** Whether milestones and updates are tagged as PQ-related. The tag leads to
 *  PQAI, so without that page it is left out, in HTML and markdown alike. */
export function showsPostQuantumTags() {
  return env.CLIENT_SIDE_POST_QUANTUM_ENABLED
}
