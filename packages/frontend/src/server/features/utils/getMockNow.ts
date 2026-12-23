import { getSyncedRange, UnixTime } from '@l2beat/shared-pure'

/**
 * The full hour that mock data counts from. It moves together with the preset
 * chart ranges, a quarter past each hour, so all mock data changes at once and
 * two servers asked in between return the same.
 */
export function getMockNow(): UnixTime {
  const [, syncedHour] = getSyncedRange(0)
  return UnixTime(syncedHour + UnixTime.HOUR)
}
