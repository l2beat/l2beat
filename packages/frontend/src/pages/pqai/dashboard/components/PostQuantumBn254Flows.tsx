import { useQuery } from '@tanstack/react-query'
import { type ReactNode, useMemo } from 'react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { VerticalSeparator } from '~/components/core/VerticalSeparator'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { InfoIcon } from '~/icons/Info'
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
import { type ChartRange, rangeToResolution } from '~/utils/range/range'

const LABEL = 'font-semibold text-label-value-12 text-primary uppercase'

const FLOWS_TOOLTIP =
  'Since the advisory, for the tokens we index in each protocol.'

/**
 * One line on the privacy protocols that verify BN254 proofs, the one group
 * whose deposits and withdrawals we index: what they hold, with its line,
 * and what moved since the advisory. The BN254 flows page has the rest.
 */
export function PostQuantumBn254Flows({
  tracker,
  range,
}: {
  tracker: Bn254Tracker
  /** The flows page's default range, so the line shares its query. */
  range: ChartRange
}) {
  const { valueSecured, flows } = tracker.totals
  return (
    <div className="grid grid-cols-2 items-center gap-x-6 gap-y-4 md:grid-cols-4 lg:flex lg:gap-6">
      <div className="col-span-full flex flex-col gap-1 lg:w-44 lg:shrink-0">
        <span className={cn(LABEL, 'flex items-center gap-1')}>
          BN254 privacy flows
          <Tooltip>
            <TooltipTrigger
              aria-label="About these figures"
              className="inline-flex"
            >
              <InfoIcon variant="blue" className="size-3" />
            </TooltipTrigger>
            <TooltipContent className="max-w-[300px]">
              {getFreshnessNote(tracker)}
            </TooltipContent>
          </Tooltip>
        </span>
        <span className="text-label-value-13 text-secondary">
          {tracker.protocols.length} privacy protocols, since the{' '}
          {formatTimestamp(BN254_ADVISORY.timestamp)} advisory
        </span>
      </div>
      <VerticalSeparator className="h-10 max-lg:hidden" />
      <Figure label="Value secured">
        {valueSecured !== undefined ? formatUsd(valueSecured) : undefined}
      </Figure>
      <div className="col-span-full min-w-0 lg:min-w-24 lg:flex-1">
        <ValueLine tracker={tracker} range={range} />
      </div>
      <VerticalSeparator className="h-10 max-lg:hidden" />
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
      <a
        href={BN254_FLOWS_PATH}
        className="flex shrink-0 items-center gap-1 whitespace-nowrap font-medium text-label-value-14 text-link hover:underline max-lg:col-span-full"
      >
        Details
        <ArrowRightIcon className="size-3 fill-current" />
      </a>
    </div>
  )
}

/**
 * The protocols' value secured as one line. A point where some protocol has
 * no value yet is left out, so a gap never reads as money leaving.
 */
function ValueLine({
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
    return { points, perDay: false, snapshots: rangeToResolution(range) }
  }, [data, range])

  return (
    <HomeSparkline
      label="Value secured by the BN254 privacy protocols"
      series={series}
      formatValue={formatUsd}
      className="h-12"
    />
  )
}

function Figure({
  label,
  tooltip,
  note,
  children,
}: {
  label: string
  tooltip?: string
  note?: string
  children: ReactNode
}) {
  return (
    <div className="flex min-w-0 shrink-0 flex-col gap-1">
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
        <span className="whitespace-nowrap font-bold text-heading-20 tabular-nums leading-none">
          {children}
        </span>
      ) : (
        <span className="font-medium text-label-value-14">{AWAITING_DATA}</span>
      )}
      <span className="h-4 font-medium text-label-value-12 text-primary">
        {note}
      </span>
    </div>
  )
}
