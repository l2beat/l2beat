import type { EconomicsRange } from '~/server/features/eth-supply/supplyWindow'
import type { EthSupplyDay } from '~/server/features/eth-supply/types'
import { formatTimestamp } from '~/utils/dates'
import { optionToDays } from '~/utils/range/range'
import { formatMonthYear } from './format'

export const COLORS = {
  // The stacked-chart blue, which axis labels stay readable on
  issuance: 'var(--chart-stacked-blue)',
  burn: 'var(--chart-orange)',
  net: 'var(--primary)',
  price: 'var(--chart-cyan)',
}

export const RANGE_OPTIONS: { value: EconomicsRange; label: string }[] = [
  { value: '30d', label: '30D' },
  { value: '90d', label: '90D' },
  { value: '1y', label: '1Y' },
  { value: 'max', label: 'MAX' },
]

/**
 * "past 30 days", or "since Jan 2024" for all the data. A window the data
 * does not fill is labelled by its first day instead.
 */
export function rangeLabel(range: EconomicsRange, window: EthSupplyDay[]) {
  const first = window[0]?.timestamp ?? 0
  const days = optionToDays(range)
  if (days === null) return `since ${formatMonthYear(first)}`
  if (window.length < days) return `since ${formatTimestamp(first)}`
  return days === 365 ? 'past year' : `past ${days} days`
}
