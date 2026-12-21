import type { ProjectDiscoveryUpdate } from '@l2beat/config'
import { getServerNow } from '~/server/features/utils/getServerNow'

const RECENT_UPDATES_WINDOW_SECONDS = 7 * 24 * 60 * 60

export function countRecentDiscoveryUpdates(
  updates: ProjectDiscoveryUpdate[],
  now: number = getServerNow(),
): number {
  return updates.filter(
    (update) =>
      update.timestamp !== null &&
      now - update.timestamp <= RECENT_UPDATES_WINDOW_SECONDS,
  ).length
}
