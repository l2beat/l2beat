import { UnixTime } from '../types/UnixTime.js'

/** The backend targets the previous full hour and gets 15 minutes to sync it. */
export const BACKEND_SYNC_DELAY = UnixTime.HOUR + 15 * UnixTime.MINUTE

/**
 * The last `days` days, from the start of a day, up to the latest hour the
 * backend has synced.
 */
export function getSyncedRange(
  days: number,
  now: number = UnixTime.now(),
): [UnixTime, UnixTime] {
  const end = UnixTime.toStartOf(UnixTime(now - BACKEND_SYNC_DELAY), 'hour')
  return [UnixTime(UnixTime.toStartOf(end, 'day') - days * UnixTime.DAY), end]
}
