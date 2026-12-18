import { UnixTime } from '@l2beat/shared-pure'
import type { ChartRangePredefinedOption } from './range'

const PRESET_DAYS: Partial<Record<ChartRangePredefinedOption, number>> = {
  '30d': 30,
  '90d': 90,
  '180d': 180,
  '1y': 365,
}
const PRESET_TOLERANCE_DAYS = 5

/**
 * The days from `since` to `until`, as the site writes them after a change
 * ("/ 90d"). A preset keeps its button's label when the data is only a few
 * days short of it.
 */
export function formatPeriod(
  since: number,
  until: number,
  preset?: ChartRangePredefinedOption | 'custom',
): string {
  const days = Math.round((until - since) / UnixTime.DAY)
  if (preset && preset !== 'custom') {
    const presetDays = PRESET_DAYS[preset]
    if (
      presetDays !== undefined &&
      Math.abs(days - presetDays) <= PRESET_TOLERANCE_DAYS
    ) {
      return preset
    }
  }
  return days >= 360 ? `${Number((days / 365).toFixed(1))}y` : `${days}d`
}
