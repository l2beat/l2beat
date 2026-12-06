import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { PercentChange } from '~/components/PercentChange'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableHeaderRow,
  TableRow,
} from '~/components/table/Table'
import { TableLink } from '~/components/table/TableLink'
import type { Bn254EvacuationProtocol } from '~/server/features/privacy/bn254-evacuation/getBn254Evacuation'
import { PrivacySentimentDot } from '../../PrivacySentimentDot'
import {
  PRIVACY_COLUMN_DESCRIPTIONS,
  PRIVACY_COLUMN_SECTION_IDS,
} from '../../privacySummaryColumns'
import { DotWithLabel } from '../../summary/components/DotWithLabel'
import { AWAITING_DATA, reachesPastAdvisory } from '../bn254Advisory'

const SINCE_ADVISORY = 'Since the advisory.'

export function Bn254ProtocolsTable({
  protocols,
  tvsPending,
}: {
  protocols: Bn254EvacuationProtocol[]
  /** Our value data has not reached past the advisory yet. */
  tvsPending: boolean
}) {
  return (
    <Table>
      <TableHeader>
        <TableHeaderRow>
          <TableHead>Protocol</TableHead>
          <TableHead
            align="right"
            tooltip="Value the protocol holds now, in USD."
          >
            Value secured
          </TableHead>
          <TableHead
            align="right"
            tooltip="Change in value secured since the last data point before the advisory. In USD, so it includes price moves. Green marks a fall, red a rise."
          >
            Change
          </TableHead>
          <TableHead
            align="right"
            tooltip="Value withdrawn since the advisory, for the tokens we index in the protocol."
          >
            Withdrawn
          </TableHead>
          <TableHead
            align="right"
            tooltip="Value deposited since the advisory, for the tokens we index in the protocol."
          >
            Deposited
          </TableHead>
          <TableHead
            align="center"
            tooltip={`Onchain exit window. ${PRIVACY_COLUMN_DESCRIPTIONS.exitWindow}`}
          >
            Exit window
          </TableHead>
        </TableHeaderRow>
      </TableHeader>
      <TableBody>
        {protocols.map((protocol) => (
          <TableRow key={protocol.id} highlightId={undefined}>
            <TableCell>
              <TableLink href={protocol.href}>
                <span className="flex items-center gap-2">
                  <img
                    src={protocol.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="size-5 rounded-full"
                  />
                  <span className="font-bold">{protocol.name}</span>
                </span>
              </TableLink>
            </TableCell>
            <TableCell align="right" className="font-bold tabular-nums">
              {protocol.tvs.current !== undefined ? (
                formatCurrency(protocol.tvs.current, 'usd')
              ) : (
                <NoDataBadge />
              )}
            </TableCell>
            <TableCell align="right" className="tabular-nums">
              <TvsChangeCell tvs={protocol.tvs} pending={tvsPending} />
            </TableCell>
            <TableCell align="right" className="tabular-nums">
              <FlowCell protocol={protocol} direction="withdrawals" />
            </TableCell>
            <TableCell align="right" className="tabular-nums">
              <FlowCell protocol={protocol} direction="deposits" />
            </TableCell>
            <TableCell align="center">
              <ExitWindowCell protocol={protocol} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/**
 * The rating as the summary table shows it, with its explanation on hover.
 * Not PrivacyAssessmentCell: its risk tooltip pulls a chunk into every L2
 * project page once a third page kind shares it (e2e/nav-perf).
 */
function ExitWindowCell({ protocol }: { protocol: Bn254EvacuationProtocol }) {
  return (
    <Tooltip>
      <TooltipTrigger
        asChild
        disabledOnTouch
        aria-label={protocol.exitWindow.value}
      >
        <TableLink
          href={`${protocol.href}#${PRIVACY_COLUMN_SECTION_IDS.exitWindow}`}
        >
          <DotWithLabel
            dot={
              <PrivacySentimentDot sentiment={protocol.exitWindow.sentiment} />
            }
            label={protocol.exitWindow.value}
          />
        </TableLink>
      </TooltipTrigger>
      <TooltipContent className="max-w-[320px]">
        {protocol.exitWindow.description}
      </TooltipContent>
    </Tooltip>
  )
}

function TvsChangeCell({
  tvs,
  pending,
}: {
  tvs: Bn254EvacuationProtocol['tvs']
  pending: boolean
}) {
  if (tvs.current === undefined || tvs.atAdvisory === undefined) {
    return pending ? <Awaiting /> : <NoDataBadge />
  }
  const delta = tvs.current - tvs.atAdvisory
  return (
    <span className="inline-flex flex-col items-end">
      <span>{formatSignedCurrency(delta)}</span>
      {tvs.atAdvisory > 0 && (
        <PercentChange
          value={delta / tvs.atAdvisory}
          tooltip={SINCE_ADVISORY}
          disabledOnTouch
          lowerIsBetter
        />
      )}
    </span>
  )
}

function FlowCell({
  protocol,
  direction,
}: {
  protocol: Bn254EvacuationProtocol
  direction: 'withdrawals' | 'deposits'
}) {
  if (!protocol.flows) {
    return <span className="text-secondary">Not indexed</span>
  }
  if (!reachesPastAdvisory(protocol.flows.indexedUntil)) return <Awaiting />
  const usd =
    direction === 'withdrawals'
      ? protocol.flows.withdrawalsUsd
      : protocol.flows.depositsUsd
  const count =
    direction === 'withdrawals'
      ? protocol.flows.withdrawalsCount
      : protocol.flows.depositsCount
  return (
    <span className="inline-flex flex-col items-end">
      <span>{formatCurrency(usd, 'usd')}</span>
      <span className="text-secondary text-xs">
        {formatInteger(count)}{' '}
        {count === 1 ? direction.slice(0, -1) : direction}
      </span>
    </span>
  )
}

function Awaiting() {
  return <span className="text-secondary">{AWAITING_DATA}</span>
}

/** "+$1.2M" or "−$3.4M", with a true minus like PercentChange. */
export function formatSignedCurrency(value: number) {
  const formatted = formatCurrency(Math.abs(value), 'usd')
  if (formatted === formatCurrency(0, 'usd')) return formatted
  return `${value < 0 ? '−' : '+'}${formatted}`
}
