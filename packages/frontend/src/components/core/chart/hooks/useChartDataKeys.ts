import { useEffect, useState } from 'react'
import type { ChartMeta } from '../ChartContext'

export function useChartDataKeys<T extends ChartMeta>(
  chartMeta: T,
  hiddenDataKeys?: (keyof T)[] | readonly (keyof T)[],
) {
  const [dataKeys, setDataKeys] = useState<(keyof T)[] | null>(null)

  useEffect(() => {
    if (Object.keys(chartMeta).length === 0) {
      return
    }

    setDataKeys((prev) => {
      if (prev) {
        return prev
      }

      return hiddenDataKeys
        ? Object.keys(chartMeta).filter((key) => !hiddenDataKeys.includes(key))
        : Object.keys(chartMeta)
    })
  }, [chartMeta, hiddenDataKeys])

  const allKeys = Object.keys(chartMeta)
  // Not by count: the selection may hold keys the chart no longer has
  const showAllSelected =
    allKeys.length > 0 && allKeys.every((key) => dataKeys?.includes(key))

  const toggleDataKey = (dataKey: keyof T | (string & {})) => {
    setDataKeys((prev) =>
      prev?.includes(dataKey)
        ? prev.filter((key) => key !== dataKey)
        : [...(prev ?? []), dataKey],
    )
  }

  const toggleAllDataKeys = () => {
    setDataKeys(showAllSelected ? [] : allKeys)
  }

  return {
    showAllSelected,
    dataKeys: dataKeys ?? [],
    toggleDataKey,
    toggleAllDataKeys,
  }
}
