import type { NavLink } from './types'

const NEW_FOR_MS = 30 * 24 * 60 * 60 * 1000

/**
 * Call it while rendering, not once at module load: a long-running server
 * would keep sending a badge the browser no longer draws.
 */
export function isNewLink(
  { launchedOn }: Pick<NavLink, 'launchedOn'>,
  now = Date.now(),
) {
  return !!launchedOn && now < Date.parse(launchedOn) + NEW_FOR_MS
}
