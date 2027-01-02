import { useSyncExternalStore } from 'react'

/**
 * False while React hydrates the server markup, true afterwards and on any
 * later mount, such as the mobile nav opening.
 */
export function useIsHydrated() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  )
}

function subscribeToNothing() {
  return () => {}
}
