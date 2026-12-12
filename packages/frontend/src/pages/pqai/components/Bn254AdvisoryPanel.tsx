import { useQuery } from '@tanstack/react-query'
import { type ReactNode, useMemo } from 'react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { InfoIcon } from '~/icons/Info'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import { HomeSparkline } from '~/pages/home/components/charts/HomeSparkline'
import {
  AWAITING_DATA,
  BN254_ADVISORY,
  BN254_FLOWS_PATH,
} from '~/pages/privacy/bn254-flows/bn254Advisory'
import {
  getFreshnessNote,
  NET_FLOW_DESCRIPTION,
} from '~/pages/privacy/bn254-flows/bn254FlowsCopy'
import { NetFlow } from '~/pages/privacy/bn254-flows/components/Bn254ProtocolsTable'
import {
  formatCount,
  formatUsd,
} from '~/pages/privacy/bn254-flows/formatFigures'
import type { HomeSeriesPoint } from '~/server/features/home/homeSeries'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { useTRPC } from '~/trpc/React'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { type ChartRange, rangeToResolution } from '~/utils/range/range'
import { BN254_TRACKER_FALLBACK, BN254_WARNING_TEXT } from '../content/prose'
import { InlineProse } from './InlineProse'

const LABEL = 'font-semibold text-label-value-12 text-primary uppercase'

const FLOWS_TOOLTIP =
  'Since the advisory, for the tokens we index in each protocol.'

/**
 * The BN254 advisory, and beside it what our BN254 flows tracker has
 * counted since: what the privacy protocols that verify BN254 proofs hold,
 * and what moved in and out. The tracker's page has the rest.
 */
export function Bn254AdvisoryPanel({
  tracker,
  range,
}: {
  /** Absent when its data could not be read: the panel links to it instead. */
  tracker: Bn254Tracker | undefined
  /** The tracker page's default range, so the chart shares its query. */
  range: ChartRange
}) {
  return (
    <div
      className={cn(
        'rounded-lg p-4 md:p-6',
        // The tint of the advisory card on the BN254 flows page.
        'bg-[color-mix(in_srgb,var(--surface-warning)_20%,var(--surface-primary))] dark:bg-[color-mix(in_srgb,var(--surface-warning)_16%,var(--surface-primary))]',
      )}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
        <div className="flex gap-3">
          <RoundedWarningIcon sentiment="warning" className="size-6 shrink-0" />
          <div className="flex flex-col gap-2">
            <span className="font-medium text-2xs text-warning uppercase leading-6">
              BN254 advisory{DOT_SEPARATOR}
              {formatTimestamp(BN254_ADVISORY.timestamp)}
            </span>
            <p className="text-paragraph-15">
              <InlineProse text={BN254_WARNING_TEXT} />
            </p>
            <p className="font-medium text-paragraph-15">
              {tracker ? (
                <>
                  We built a tracker for the {tracker.protocols.length} privacy
                  protocols that verify BN254 proofs: what they hold, and every
                  deposit and withdrawal since the advisory.
                </>
              ) : (
                <InlineProse text={BN254_TRACKER_FALLBACK} />
              )}
            </p>
          </div>
        </div>
        {tracker && <TrackerFigures tracker={tracker} range={range} />}
      </div>
    </div>
  )
}

function TrackerFigures({
  tracker,
  range,
}: {
  tracker: Bn254Tracker
  range: ChartRange
}) {
  const { valueSecured, flows } = tracker.totals
  return (
    <div className="flex min-w-0 flex-col gap-4 max-lg:border-divider max-lg:border-t max-lg:pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className={LABEL}>BN254 privacy protocols</h3>
        <a
          href={BN254_FLOWS_PATH}
          className="flex items-center gap-1 font-medium text-label-value-14 text-link hover:underline"
        >
          Explore deposits and withdrawals
          <ArrowRightIcon className="size-3 fill-current" />
        </a>
      </div>
      <div className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-6">
        <Figure label="Value secured" lead>
          {valueSecured !== undefined ? formatUsd(valueSecured) : undefined}
        </Figure>
        <ValueSparkline tracker={tracker} range={range} />
      </div>
      <div className="grid grid-cols-3 gap-4 border-divider border-t pt-4">
        <Figure label="Net flow" tooltip={NET_FLOW_DESCRIPTION}>
          {flows && <NetFlow flows={flows} />}
        </Figure>
        <Figure
          label="Withdrawn"
          tooltip={FLOWS_TOOLTIP}
          note={flows && `${formatCount(flows.withdrawalsCount)} withdrawals`}
        >
          {flows && formatUsd(flows.withdrawalsUsd)}
        </Figure>
        <Figure
          label="Deposited"
          tooltip={FLOWS_TOOLTIP}
          note={flows && `${formatCount(flows.depositsCount)} deposits`}
        >
          {flows && formatUsd(flows.depositsUsd)}
        </Figure>
      </div>
      <p className="text-pretty text-secondary text-xs">
        {getFreshnessNote(tracker)}
      </p>
    </div>
  )
}

/**
 * The protocols' value secured over the tracker page's default range, as one
 * line. A point where some protocol has no value yet is left out, so a gap
 * never reads as money leaving.
 */
function ValueSparkline({
  tracker,
  range,
}: {
  tracker: Bn254Tracker
  range: ChartRange
}) {
  const trpc = useTRPC()
  // Sorted like the server's prefetch, so the query keys match.
  const projectIds = useMemo(
    () => tracker.protocols.map((p) => p.id).sort(),
    [tracker.protocols],
  )
  const { data } = useQuery(
    trpc.tvs.chartByProjects.queryOptions({
      projectIds,
      range,
      forSummary: false,
    }),
  )
  const series = useMemo(() => {
    const chart = data?.chart ?? []
    const withData = new Set(
      chart.flatMap(([, values]) =>
        Object.keys(values).filter((id) => values[id] !== null),
      ),
    )
    const points = chart.map(([timestamp, values]): HomeSeriesPoint => {
      let total = 0
      for (const id of withData) {
        const value = values[id]
        if (value === null || value === undefined) return [timestamp, null]
        total += value
      }
      return [timestamp, withData.size > 0 ? total : null]
    })
    return {
      points,
      perDay: false,
      snapshots: rangeToResolution(range),
    }
  }, [data, range])

  return (
    <HomeSparkline
      label="Value secured by the BN254 privacy protocols"
      series={series}
      formatValue={formatUsd}
    />
  )
}

function Figure({
  label,
  tooltip,
  note,
  lead,
  children,
}: {
  label: string
  tooltip?: string
  note?: string
  lead?: boolean
  children: ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span className={cn(LABEL, 'flex items-center gap-1')}>
        {label}
        {tooltip && (
          <Tooltip>
            <TooltipTrigger aria-label="More info" className="inline-flex">
              <InfoIcon variant="blue" className="size-3" />
            </TooltipTrigger>
            <TooltipContent>{tooltip}</TooltipContent>
          </Tooltip>
        )}
      </span>
      {children ? (
        <span
          className={cn(
            'whitespace-nowrap font-bold tabular-nums leading-none',
            lead ? 'text-heading-32' : 'text-heading-20 md:text-heading-24',
          )}
        >
          {children}
        </span>
      ) : (
        <span className="font-medium text-label-value-14">{AWAITING_DATA}</span>
      )}
      {note && (
        <span className="font-medium text-label-value-13 text-primary">
          {note}
        </span>
      )}
    </div>
  )
}
