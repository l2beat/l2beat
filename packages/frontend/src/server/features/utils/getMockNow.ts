import { UnixTime } from '@l2beat/shared-pure'

/**
 * Start of the current hour. Mock timestamps count from it, so two servers
 * asked seconds apart return the same data.
 */
export function getMockNow(): UnixTime {
  return UnixTime.toStartOf(UnixTime.now(), 'hour')
}
