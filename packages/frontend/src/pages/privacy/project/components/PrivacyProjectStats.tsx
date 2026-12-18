import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import { NotApplicableBadge } from '~/components/badge/NotApplicableBadge'
import { PercentChange } from '~/components/PercentChange'
import { ProjectSummaryStat } from '~/components/projects/ProjectSummaryStat'
import { ANONYMITY_SET_TOOLTIPS } from '~/server/features/privacy/anonymity-set/anonymitySetTooltips'
import type { PrivacyAnonymitySetType } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSeries'
import type { PrivacyAnonymitySetSummary } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSummaries'
import type { PrivacyRelayerStat } from '~/server/features/privacy/types'
import type { PercentageChangePeriod } from '~/utils/calculatePercentageChange'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { trimTrailingZeros } from '~/utils/trimTrailingZeros'
import { PrivacyAnonymitySetValue } from '../../PrivacyAnonymitySetValue'
import {
  PRIVACY_PROJECT_STATS_COPY as COPY,
  RELAYER_STAT_COPY,
} from './privacyProjectStatsCopy'

/** On phones each stat is a row of the same height. */
export const MOBILE_SUMMARY_ROWS = 'max-md:*:min-h-9 max-md:*:py-1'

const DESKTOP_FLOW_GRID_COLS = {
  2: 'md:grid-cols-[repeat(2,minmax(max-content,1fr))]',
  3: 'md:grid-cols-[repeat(3,minmax(max-content,1fr))]',
  4: 'md:grid-cols-[repeat(4,minmax(max-content,1fr))]',
} as const

const DESKTOP_NO_FLOW_GRID_COLS = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
} as const

interface Props {
  totalValueLockedUsd: number | undefined
  totalValueLockedChange7d?: number
  hasTvl: boolean
  assetsCount: number
  bucketsCount: number
  deposits: {
    total: number
    last7d: number
    change7d?: number
    last30d: number
  }
  anonymitySet?: PrivacyAnonymitySetSummary
  anonymitySetType?: PrivacyAnonymitySetType
  relayerStat?: PrivacyRelayerStat
}

export function PrivacyProjectStats({
  totalValueLockedUsd,
  totalValueLockedChange7d,
  hasTvl,
  assetsCount,
  bucketsCount,
  deposits,
  anonymitySet,
  anonymitySetType,
  relayerStat,
}: Props) {
  const hasFlowTracking = bucketsCount > 0
  const hasRelayerTracking = relayerStat !== undefined
  const showAnonymitySet =
    anonymitySet !== undefined &&
    (hasFlowTracking || anonymitySet.status !== 'unavailable')

  const anonymitySetElement = showAnonymitySet ? (
    <ProjectSummaryStat
      title={COPY.anonymitySet}
      tooltip={
        anonymitySetType ? ANONYMITY_SET_TOOLTIPS[anonymitySetType] : undefined
      }
      value={
        <PrivacyAnonymitySetValue
          anonymitySet={anonymitySet}
          variant="header"
        />
      }
    />
  ) : undefined

  const relayerStatElement = hasRelayerTracking ? (
    <ProjectSummaryStat
      title={RELAYER_STAT_COPY[relayerStat.kind].title}
      value={
        <ValueWithPeriod
          value={formatCount(relayerStat.value)}
          period={RELAYER_STAT_COPY[relayerStat.kind].period}
        />
      }
      tooltip={RELAYER_STAT_COPY[relayerStat.kind].tooltip}
    />
  ) : undefined

  if (!hasFlowTracking && !hasRelayerTracking && !hasTvl && !showAnonymitySet) {
    return (
      <div className={cn('grid md:grid-cols-4 md:gap-4', MOBILE_SUMMARY_ROWS)}>
        <NotTrackedStat className="md:col-span-4" {...COPY.untrackedMetrics} />
      </div>
    )
  }

  if (!hasFlowTracking) {
    const columnCount = (1 +
      (hasTvl ? 1 : 0) +
      (showAnonymitySet ? 1 : 0) +
      (hasRelayerTracking ? 1 : 0)) as 2 | 3 | 4

    return (
      <div
        className={cn(
          'grid md:gap-4',
          MOBILE_SUMMARY_ROWS,
          DESKTOP_NO_FLOW_GRID_COLS[columnCount],
        )}
      >
        {hasTvl && (
          <ProjectSummaryStat
            title={COPY.totalValueLocked}
            value={
              <TvlValue
                totalValueLockedUsd={totalValueLockedUsd}
                change7d={totalValueLockedChange7d}
              />
            }
          />
        )}
        {anonymitySetElement}
        <NotTrackedStat {...COPY.untrackedAssetMetrics} />
        {relayerStatElement}
      </div>
    )
  }

  const desktopColumnCount = (2 +
    (showAnonymitySet ? 1 : 0) +
    (hasRelayerTracking ? 1 : 0)) as 2 | 3 | 4

  // Columns never get narrower than their title or value, so neither wraps
  // nor spills past the separator.
  return (
    <div
      className={cn(
        'grid md:gap-4',
        MOBILE_SUMMARY_ROWS,
        DESKTOP_FLOW_GRID_COLS[desktopColumnCount],
      )}
    >
      <ProjectSummaryStat
        className="max-md:hidden"
        title={COPY.totalValueLocked}
        value={
          !hasTvl ? (
            <NotApplicableBadge />
          ) : totalValueLockedUsd === undefined ? (
            <NoDataBadge />
          ) : (
            <div className="flex flex-col md:gap-1">
              <TvlValue
                totalValueLockedUsd={totalValueLockedUsd}
                change7d={totalValueLockedChange7d}
              />
              {/* contain-inline-size: wrap this line instead of widening the column */}
              <span className="font-medium text-paragraph-12 text-secondary leading-normal contain-inline-size">
                across {formatCount(assetsCount ?? 0)}{' '}
                {assetsCount === 1 ? 'asset' : 'assets'} and{' '}
                {formatCount(bucketsCount ?? 0)}{' '}
                {bucketsCount === 1 ? 'bucket' : 'buckets'}
              </span>
            </div>
          )
        }
      />
      <ProjectSummaryStat
        className="md:hidden"
        title={COPY.totalValueLocked}
        value={
          hasTvl ? (
            <TvlValue
              totalValueLockedUsd={totalValueLockedUsd}
              change7d={totalValueLockedChange7d}
            />
          ) : (
            <NotApplicableBadge />
          )
        }
      />
      <ProjectSummaryStat
        className="md:hidden"
        title={COPY.assetsTracked}
        value={formatCount(assetsCount ?? 0)}
      />
      <ProjectSummaryStat
        className="md:hidden"
        title={COPY.bucketsTracked}
        value={formatCount(bucketsCount ?? 0)}
      />
      {anonymitySetElement}
      <ProjectSummaryStat
        className="max-md:hidden"
        title={COPY.deposits}
        value={<DepositsSummaryValue deposits={deposits} />}
      />
      <ProjectSummaryStat
        className="md:hidden"
        title={COPY.deposits7d}
        value={
          <SummaryValueWithChange
            value={formatCount(deposits.last7d ?? 0)}
            change={deposits.change7d}
            period="last7d"
          />
        }
      />
      <ProjectSummaryStat
        className="md:hidden"
        title={COPY.deposits30d}
        value={formatCount(deposits.last30d ?? 0)}
      />
      <ProjectSummaryStat
        className="md:hidden"
        title={COPY.depositsTotal}
        value={formatCount(deposits.total ?? 0)}
      />
      {relayerStatElement}
    </div>
  )
}

function DepositsSummaryValue({ deposits }: { deposits: Props['deposits'] }) {
  return (
    <div className="flex flex-col md:gap-1">
      <div className="flex items-baseline gap-2 whitespace-nowrap tabular-nums">
        <span>{formatCount(deposits.last7d ?? 0)}</span>
        <span className="inline-flex items-baseline gap-1 font-medium text-xs leading-none">
          {deposits.change7d !== undefined && (
            <PercentChange
              value={deposits.change7d}
              period="last7d"
              className="min-w-0 font-bold"
              textClassName="leading-none"
            />
          )}
          <span className="text-secondary">/ 7d</span>
        </span>
      </div>
      {/* contain-inline-size: wrap this line instead of widening the column */}
      <span className="font-medium text-paragraph-12 text-secondary tabular-nums leading-normal contain-inline-size">
        <span className="whitespace-nowrap">
          <span className="font-semibold text-primary">
            {formatCount(deposits.last30d ?? 0)}
          </span>{' '}
          / 30d
        </span>
        {DOT_SEPARATOR}
        <span className="whitespace-nowrap">
          <span className="font-semibold text-primary">
            {formatCount(deposits.total ?? 0)}
          </span>{' '}
          total
        </span>
      </span>
    </div>
  )
}

function TvlValue({
  totalValueLockedUsd,
  change7d,
}: {
  totalValueLockedUsd: number | undefined
  change7d?: number
}) {
  if (totalValueLockedUsd === undefined) {
    return <NoDataBadge />
  }
  return (
    <SummaryValueWithChange
      value={formatCurrency(totalValueLockedUsd, 'usd')}
      change={change7d}
      period="7D"
    />
  )
}

// formatNumber joins "25.48" and "K" with a breakable hair space, hence nowrap.
// leading-none keeps the row as tall as a plain value, so values line up.
function SummaryValueWithChange({
  value,
  change,
  period,
}: {
  value: string
  change: number | undefined
  period: PercentageChangePeriod
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 whitespace-nowrap">
      {value}
      {change !== undefined && (
        <span className="inline-flex items-baseline gap-1">
          <PercentChange
            value={change}
            period={period}
            textClassName="leading-none"
          />
          {period === '7D' && (
            <span className="font-medium text-secondary text-xs">/ 7d</span>
          )}
        </span>
      )}
    </div>
  )
}

function NotTrackedStat({
  title,
  description,
  className,
}: {
  title: string
  description: string
  className?: string
}) {
  return (
    <ProjectSummaryStat
      className={className}
      title={title}
      value={
        <div className="flex flex-col max-md:items-end max-md:text-right md:gap-1">
          <span>{COPY.notTracked}</span>
          <span className="font-medium text-paragraph-12 text-secondary leading-normal">
            {description}
          </span>
        </div>
      }
    />
  )
}

function ValueWithPeriod({
  value,
  period,
}: {
  value: string
  period: string | undefined
}) {
  if (period === undefined) return value
  return (
    <span className="flex items-baseline gap-1 whitespace-nowrap tabular-nums">
      <span>{value}</span>
      <span className="font-medium text-secondary text-xs leading-none">
        / {period}
      </span>
    </span>
  )
}

/** "326K", not "326.00K": formatInteger pads thousands to two decimals. */
function formatCount(value: number) {
  return trimTrailingZeros(formatInteger(value))
}
