import type { ReactNode } from 'react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { VerticalSeparator } from '~/components/core/VerticalSeparator'
import { CustomLink } from '~/components/link/CustomLink'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { InfoIcon } from '~/icons/Info'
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
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { formatTimestamp } from '~/utils/dates'

const LABEL = 'font-semibold text-label-value-12 text-primary uppercase'

/**
 * The privacy protocols that verify BN254 proofs, the one group where we
 * index deposits and withdrawals: what moved since the advisory, in brief.
 * The BN254 flows page has the charts, the live figures and every flow.
 */
export function PostQuantumBn254Flows({ tracker }: { tracker: Bn254Tracker }) {
  const { valueSecured, flows } = tracker.totals
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <h2 className={LABEL}>BN254 privacy protocols</h2>
          <span className="text-label-value-13 text-secondary">
            {tracker.protocols.length} protocols, since the{' '}
            <CustomLink href={BN254_ADVISORY.url}>
              {BN254_ADVISORY.publisher} advisory
            </CustomLink>{' '}
            on {formatTimestamp(BN254_ADVISORY.timestamp)}
          </span>
        </div>
        <CustomLink
          href={BN254_FLOWS_PATH}
          className="flex items-center gap-1 font-medium text-label-value-14"
        >
          Explore deposits and withdrawals
          <ArrowRightIcon className="size-3 fill-current" />
        </CustomLink>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-4 lg:flex lg:items-start lg:gap-6">
        <Figure label="Value secured">
          {valueSecured !== undefined ? formatUsd(valueSecured) : undefined}
        </Figure>
        <VerticalSeparator className="h-10 self-center max-lg:hidden" />
        <Figure label="Net flow" tooltip={NET_FLOW_DESCRIPTION}>
          {flows && <NetFlow flows={flows} />}
        </Figure>
        <VerticalSeparator className="h-10 self-center max-lg:hidden" />
        <Figure
          label="Withdrawn"
          note={flows && `${formatCount(flows.withdrawalsCount)} withdrawals`}
        >
          {flows && formatUsd(flows.withdrawalsUsd)}
        </Figure>
        <VerticalSeparator className="h-10 self-center max-lg:hidden" />
        <Figure
          label="Deposited"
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
    <div className="flex flex-col gap-1">
      <span className={`${LABEL} flex items-center gap-1`}>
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
        <span className="whitespace-nowrap font-bold text-heading-24 tabular-nums leading-none">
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
