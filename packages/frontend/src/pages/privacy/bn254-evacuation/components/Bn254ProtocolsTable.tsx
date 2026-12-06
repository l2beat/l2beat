import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import type { ReactNode } from 'react'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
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
import type { Bn254Flows } from '~/server/features/privacy/bn254-evacuation/bn254EvacuationStats'
import type { Bn254EvacuationProtocol } from '~/server/features/privacy/bn254-evacuation/getBn254Evacuation'
import { PrivacySentimentDot } from '../../PrivacySentimentDot'
import {
  PRIVACY_COLUMN_DESCRIPTIONS,
  PRIVACY_COLUMN_SECTION_IDS,
} from '../../privacySummaryColumns'
import { DotWithLabel } from '../../summary/components/DotWithLabel'
import { AWAITING_DATA } from '../bn254Advisory'
import { NET_FLOW_DESCRIPTION } from '../bn254EvacuationCopy'

export function Bn254ProtocolsTable({
  protocols,
}: {
  protocols: Bn254EvacuationProtocol[]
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
          <TableHead align="right" tooltip={NET_FLOW_DESCRIPTION}>
            Net flow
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
              {protocol.valueSecured !== undefined ? (
                formatCurrency(protocol.valueSecured, 'usd')
              ) : (
                <NoDataBadge />
              )}
            </TableCell>
            <TableCell align="right" className="tabular-nums">
              <FlowCell flows={protocol.flows}>
                {(flows) => <NetFlow flows={flows} />}
              </FlowCell>
            </TableCell>
            <TableCell align="right" className="tabular-nums">
              <FlowCell flows={protocol.flows}>
                {(flows) => (
                  <FlowFigure
                    usd={flows.withdrawalsUsd}
                    count={flows.withdrawalsCount}
                    unit="withdrawal"
                  />
                )}
              </FlowCell>
            </TableCell>
            <TableCell align="right" className="tabular-nums">
              <FlowCell flows={protocol.flows}>
                {(flows) => (
                  <FlowFigure
                    usd={flows.depositsUsd}
                    count={flows.depositsCount}
                    unit="deposit"
                  />
                )}
              </FlowCell>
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

/** The figure, or why there is none. */
function FlowCell({
  flows,
  children,
}: {
  flows: Bn254EvacuationProtocol['flows']
  children: (flows: Bn254Flows) => ReactNode
}) {
  if (typeof flows === 'object') return children(flows)
  return (
    <span className="text-secondary">
      {flows === 'notIndexed' ? 'Not indexed' : AWAITING_DATA}
    </span>
  )
}

function FlowFigure({
  usd,
  count,
  unit,
}: {
  usd: number
  count: number
  unit: string
}) {
  return (
    <span className="inline-flex flex-col items-end">
      <span>{formatCurrency(usd, 'usd')}</span>
      <span className="text-secondary text-xs">
        {formatInteger(count)} {count === 1 ? unit : `${unit}s`}
      </span>
    </span>
  )
}

/**
 * "+$1.2M" or "−$3.4M", with a true minus like PercentChange. Green when more
 * left than came in, because the page follows funds leaving.
 */
export function NetFlow({ flows }: { flows: Bn254Flows }) {
  const value = flows.depositsUsd - flows.withdrawalsUsd
  const amount = formatCurrency(Math.abs(value), 'usd')
  if (amount === formatCurrency(0, 'usd')) return amount
  return value < 0 ? (
    <span className="text-positive">−{amount}</span>
  ) : (
    <span className="text-negative">+{amount}</span>
  )
}
