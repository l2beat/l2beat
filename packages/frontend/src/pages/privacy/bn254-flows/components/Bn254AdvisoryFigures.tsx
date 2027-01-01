import type { ReactNode } from 'react'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { CustomLink } from '~/components/link/CustomLink'
import { InfoIcon } from '~/icons/Info'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { cn } from '~/utils/cn'
import { AWAITING_DATA, BN254_ADVISORY } from '../bn254Advisory'
import { NET_FLOW_DESCRIPTION } from '../bn254FlowsCopy'
import { formatCount, formatUsd } from '../formatFigures'
import type { LiveBn254State } from '../useLiveBn254Tracker'
import { Bn254LiveStatus } from './Bn254LiveStatus'
import { Bn254Number } from './Bn254Number'
import { NetFlow } from './Bn254ProtocolsTable'
import { Bn254WarningCard } from './Bn254WarningCard'

const FLOWS_TOOLTIP =
  'Since the advisory, for the tokens we index in each protocol.'

/**
 * The advisory and the headline figures as one block, as all but the value
 * secured count from it. The status signal the tracker follows, so it leads
 * the section.
 */
export function Bn254AdvisoryFigures({
  live,
  tracker,
  freshnessNote,
}: {
  live: LiveBn254State
  tracker: Bn254Tracker
  freshnessNote: string
}) {
  const { valueSecured, flows } = tracker.totals
  return (
    <div className="@container overflow-hidden bg-surface-primary md:rounded-xl">
      <Bn254WarningCard dateMode="datetime" className="md:rounded-none">
        <p className="text-paragraph-15">
          {BN254_ADVISORY.summary}{' '}
          <CustomLink href={BN254_ADVISORY.url}>Read the advisory</CustomLink>
        </p>
      </Bn254WarningCard>
      <div className="flex flex-col gap-5 p-4 md:gap-6 md:px-6 md:pt-6 md:pb-5">
        <Bn254LiveStatus live={live} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 @4xl:max-lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)] @4xl:max-lg:gap-x-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-8">
          <Figure
            label={live.tracker ? 'Value secured now' : 'Value secured'}
            tooltip="Value held by the protocols below, in USD."
            lead
            fallback={<NoDataBadge />}
          >
            {valueSecured !== undefined && (
              <Bn254Number value={valueSecured} format={formatUsd} />
            )}
          </Figure>
          <Figure
            label="Net flow since advisory"
            tooltip={NET_FLOW_DESCRIPTION}
            lead
            fallback={AWAITING_DATA}
          >
            {flows && <NetFlow flows={flows} />}
          </Figure>
          <Figure
            label="Withdrawn since advisory"
            tooltip={FLOWS_TOOLTIP}
            countValue={flows?.withdrawalsCount}
            unit="withdrawals"
            fallback={AWAITING_DATA}
          >
            {flows && (
              <Bn254Number value={flows.withdrawalsUsd} format={formatUsd} />
            )}
          </Figure>
          <Figure
            label="Deposited since advisory"
            tooltip={FLOWS_TOOLTIP}
            countValue={flows?.depositsCount}
            unit="deposits"
            fallback={AWAITING_DATA}
          >
            {flows && (
              <Bn254Number value={flows.depositsUsd} format={formatUsd} />
            )}
          </Figure>
        </div>
        <p className="text-pretty text-secondary text-xs">{freshnessNote}</p>
      </div>
    </div>
  )
}

/** Value secured and net flow lead; withdrawn and deposited make up the net flow. */
function Figure({
  label,
  tooltip,
  lead,
  countValue,
  unit,
  fallback,
  children,
}: {
  label: string
  tooltip: string
  lead?: boolean
  countValue?: number
  unit?: string
  /** In place of the figure, at text size, while there is none. */
  fallback: ReactNode
  children: ReactNode
}) {
  // The icon stays with the last word when the label wraps.
  const lastSpace = label.lastIndexOf(' ')
  return (
    <div className="flex flex-col gap-2">
      <span className="font-medium text-label-value-14">
        {label.slice(0, lastSpace + 1)}
        <span className="whitespace-nowrap">
          {label.slice(lastSpace + 1)}
          <Tooltip>
            <TooltipTrigger
              aria-label="More info"
              className="ml-1.5 inline-flex align-[-1px]"
            >
              <InfoIcon variant="blue" className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent>{tooltip}</TooltipContent>
          </Tooltip>
        </span>
      </span>
      {children ? (
        <span
          className={cn(
            'whitespace-nowrap font-bold tabular-nums leading-none tracking-[-0.03em]',
            // Half of a 320px phone fits "−$123.45 M" only at 24px.
            lead
              ? 'text-heading-24 @4xl:max-lg:text-heading-40 md:text-heading-48 md:leading-none min-[375px]:text-heading-32'
              : 'text-heading-24 md:text-heading-32 md:leading-none',
          )}
        >
          {children}
        </span>
      ) : (
        <div className="font-medium text-label-value-16">{fallback}</div>
      )}
      {countValue !== undefined && (
        <span className="font-medium text-label-value-14 text-secondary">
          <Bn254Number value={countValue} format={formatCount} /> {unit}
        </span>
      )}
    </div>
  )
}
