import { createContext, useContext, useState } from 'react'
import type { ChartRange } from '~/utils/range/range'

type CostsTimeRangeContextValue = {
  range: ChartRange
  setRange: (range: ChartRange) => void
}

const CostsTimeRangeContext = createContext<CostsTimeRangeContextValue | null>(
  null,
)

interface Props {
  /** The range the page's embedded chart data was fetched for */
  initialRange: ChartRange
  children: React.ReactNode
}

export function CostsTimeRangeContextProvider({
  initialRange,
  children,
}: Props) {
  const [range, setRange] = useState<ChartRange>(initialRange)
  return (
    <CostsTimeRangeContext.Provider
      value={{
        range,
        setRange,
      }}
    >
      {children}
    </CostsTimeRangeContext.Provider>
  )
}

export function useCostsTimeRangeContext() {
  const context = useContext(CostsTimeRangeContext)
  if (!context) {
    throw new Error(
      'CostsTimeRangeContext must be used within a CostsTimeRangeContextProvider',
    )
  }
  return context
}
