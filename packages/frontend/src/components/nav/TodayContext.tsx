import type { UnixTime } from '@l2beat/shared-pure'
import { createContext, useContext } from 'react'

const TodayContext = createContext<UnixTime | undefined>(undefined)

/**
 * The day the server rendered the page. The browser's own clock can be past
 * it, on a cached page or a restored tab, and would then not match the HTML.
 */
export const TodayProvider = TodayContext.Provider

export function useToday() {
  const today = useContext(TodayContext)
  if (today === undefined) {
    throw new Error('useToday must be used within a TodayProvider.')
  }
  return today
}
