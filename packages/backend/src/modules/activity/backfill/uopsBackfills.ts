import { assert, type ProjectId, UnixTime } from '@l2beat/shared-pure'
import type { ActivityConfigProject } from '../../../config/Config'
import type { ChainApi } from '../../../config/chain/ChainApi'

export interface UopsBackfillRequest {
  id: string
  projectId: ProjectId
  firstDay: UnixTime
  lastDay: UnixTime
  allowDecrease?: boolean
  /** Stops an entry that has not finished. Deleting it would not. */
  cancelled?: boolean
}

// Add one entry per project and range in the counting-rule PR, and never edit
// it afterwards. To stop an unfinished entry, set `cancelled`. Delete entries
// only once they have finished in production.
// See packages/shared/src/uops/README.md. Never derive the range from recent coverage.
export const UOPS_BACKFILLS: UopsBackfillRequest[] = []

export function validateBackfill(request: UopsBackfillRequest) {
  const { id, firstDay, lastDay } = request
  assert(/^[a-z0-9-]{1,100}$/.test(id), 'Expected a stable backfill ID')
  assert(
    firstDay >= 0 &&
      firstDay % UnixTime.DAY === 0 &&
      lastDay % UnixTime.DAY === 0 &&
      firstDay <= lastDay,
    'Expected an inclusive UTC day range',
  )
  assert(lastDay - firstDay < 30 * UnixTime.DAY, 'Choose at most 30 days')
}

export function supportsBackfill(
  project: ActivityConfigProject,
  chains: ChainApi[],
) {
  return (
    project.activityConfig.type === 'block' &&
    chains.some(
      (chain) =>
        chain.name === project.chainName &&
        chain.blockApis.some((api) => api.type === 'rpc'),
    )
  )
}
