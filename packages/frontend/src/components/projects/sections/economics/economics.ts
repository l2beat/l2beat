import { UnixTime } from '@l2beat/shared-pure'
import type { EconomicsRange } from '~/server/features/eth-supply/supplyWindow'
import type { EthSupplyDay } from '~/server/features/eth-supply/types'
import { formatTimestamp } from '~/utils/dates'
import { optionToDays } from '~/utils/range/range'
import { formatMonthYear } from './format'

export const UPGRADES = [
  { name: 'Dencun', timestamp: UnixTime.fromDate(new Date('2024-03-13')) },
  { name: 'Pectra', timestamp: UnixTime.fromDate(new Date('2025-05-07')) },
  { name: 'Fusaka', timestamp: UnixTime.fromDate(new Date('2025-12-03')) },
]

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
