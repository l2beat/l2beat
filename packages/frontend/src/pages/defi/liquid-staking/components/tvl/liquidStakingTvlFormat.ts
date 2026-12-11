import type { ChartRangeOptionValue } from '~/components/core/chart/utils/rangeToOption'
import type { EthChange } from '~/server/features/defi/liquid-staking/liquidStakingTvlBreakdown'
import { formatPercent } from '~/utils/calculatePercentageChange'
import { formatRange, formatTimestamp } from '~/utils/dates'
import { formatPeriod } from '~/utils/range/formatPeriod'

export function shareOf(
  part: number | null | undefined,
  total: number | null | undefined,
): number | undefined {
  return part != null && total ? part / total : undefined
}

export function formatShare(
  part: number | null | undefined,
  total: number | null | undefined,
): string | undefined {
  const share = shareOf(part, total)
  return share !== undefined ? formatPercent(share) : undefined
}

/**
 * The period a change covers, as the site writes it after a percent change
 * ("/ 90d"). Ranges ending before `latestTimestamp` show their actual date
 * span instead of a day count.
 */
export function formatChangePeriod(
  change: EthChange,
  opts?: {
    preset?: ChartRangeOptionValue | 'custom'
    latestTimestamp?: number
  },
): string {
  if (
    opts?.latestTimestamp !== undefined &&
    change.until !== opts.latestTimestamp
  ) {
    return formatRange(change.since, change.until).replaceAll('\n', ' ')
  }
  return formatPeriod(change.since, change.until, opts?.preset)
}

export function formatChangeDates(change: EthChange): string {
  return `${formatTimestamp(change.since, { mode: 'date' })} to ${formatTimestamp(change.until, { mode: 'date' })}`
}
