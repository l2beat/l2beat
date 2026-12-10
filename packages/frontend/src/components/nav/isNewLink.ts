import type { UnixTime } from '@l2beat/shared-pure'
import type { NavLink } from './types'

const NEW_FOR_SECONDS = 30 * 24 * 60 * 60

export function isNewLink(
  { launchedOn }: Pick<NavLink, 'launchedOn'>,
  today: UnixTime,
) {
  return !!launchedOn && today < Date.parse(launchedOn) / 1000 + NEW_FOR_SECONDS
}
