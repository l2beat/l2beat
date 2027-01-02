import { createContext, useContext, useState } from 'react'
import type { ChartRange } from '~/utils/range/range'

type ActivityChartRangeContextValue = {
  range: ChartRange
  setRange: (range: ChartRange) => void
}

const ActivityChartRangeContext =
  createContext<ActivityChartRangeContextValue | null>(null)

interface Props {
  /** The range the page's embedded chart data was fetched for */
  initialRange: ChartRange
  children: React.ReactNode
}

export function ActivityChartRangeContextProvider({
  initialRange,
  children,
}: Props) {
  const [range, setRange] = useState<ChartRange>(initialRange)
  return (
    <ActivityChartRangeContext.Provider
      value={{
        range,
        setRange,
      }}
    >
      {children}
    </ActivityChartRangeContext.Provider>
  )
}

export function useActivityChartRangeContext() {
  const context = useContext(ActivityChartRangeContext)
  if (!context) {
    throw new Error(
      'ActivityChartRangeContext must be used within a ActivityChartRangeContextProvider',
    )
  }
  return context
}
