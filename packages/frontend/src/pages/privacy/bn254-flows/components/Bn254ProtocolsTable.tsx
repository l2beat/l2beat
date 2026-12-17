import { type ReactNode, useContext, useState } from 'react'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { BasicTableHeaderDividerRow } from '~/components/table/BasicTable'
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
import { stickyTableColumnRowProps } from '~/components/table/useStickyTableHeader'
import {
  getLeftPinnedCellStyles,
  NOT_A_FOOTER_PROPS,
  PINNED_CELL_ATTRIBUTE,
} from '~/components/table/utils/commonPinningStyles'
import { ChevronIcon } from '~/icons/Chevron'
import type { Bn254Flows } from '~/server/features/privacy/bn254-flows/bn254Stats'
import type {
  Bn254Pool,
  Bn254Protocol,
} from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { cn } from '~/utils/cn'
import { PrivacySentimentDot } from '../../PrivacySentimentDot'
import {
  PRIVACY_COLUMN_DESCRIPTIONS,
  PRIVACY_COLUMN_SECTION_IDS,
} from '../../privacySummaryColumns'
import { DotWithLabel } from '../../summary/components/DotWithLabel'
import { AWAITING_DATA } from '../bn254Advisory'
import { NET_FLOW_DESCRIPTION } from '../bn254FlowsCopy'
import { formatCount, formatNetFlow, formatUsd } from '../formatFigures'
import { Bn254FiguresSource, Bn254Number } from './Bn254Number'

/**
 * The names stay put while a phone scrolls the figures sideways, so every
 * figure keeps its protocol beside it.
 */
const PINNED_COLUMN_PROPS = {
  style: getLeftPinnedCellStyles(0, 0, true),
  className: 'bg-surface-primary',
  ...NOT_A_FOOTER_PROPS,
}

const PINNED_HEAD_PROPS = {
  ...PINNED_COLUMN_PROPS,
  // Starts where the logos below it start.
  className: 'bg-surface-primary first:pl-3',
  [PINNED_CELL_ATTRIBUTE]: '',
}

const COLUMNS: {
  label: string
  align?: 'right' | 'center'
  tooltip?: string
}[] = [
  { label: 'Protocol' },
  {
    label: 'Value secured',
    align: 'right',
    tooltip: 'Value the protocol holds, in USD.',
  },
  { label: 'Net flow', align: 'right', tooltip: NET_FLOW_DESCRIPTION },
  {
    label: 'Withdrawn',
    align: 'right',
    tooltip:
      'Value withdrawn since the advisory, for the tokens we index in the protocol.',
  },
  {
    label: 'Deposited',
    align: 'right',
    tooltip:
      'Value deposited since the advisory, for the tokens we index in the protocol.',
  },
  {
    label: 'Onchain exit',
    align: 'center',
    tooltip: `Onchain exit window. ${PRIVACY_COLUMN_DESCRIPTIONS.exitWindow}`,
  },
]

export function Bn254ProtocolsTable({
  protocols,
  hourlyProtocolIds = [],
}: {
  protocols: Bn254Protocol[]
  /** The protocols still on hourly figures while the others are live. */
  hourlyProtocolIds?: string[]
}) {
  return (
    <Table
      stickyHeader
      header={
        <>
          {/* One per column: the sticky header copy takes its widths from these. */}
          <colgroup>
            {COLUMNS.map((column) => (
              <col key={column.label} />
            ))}
          </colgroup>
          <TableHeader>
            <TableHeaderRow {...stickyTableColumnRowProps}>
              {COLUMNS.map(({ label, ...column }, index) => (
                <TableHead
                  key={label}
                  {...column}
                  {...(index === 0 && PINNED_HEAD_PROPS)}
                >
                  {label}
                </TableHead>
              ))}
            </TableHeaderRow>
            <BasicTableHeaderDividerRow />
          </TableHeader>
        </>
      }
    >
      <TableBody>
        {protocols.map((protocol) => (
          <ProtocolRows
            key={protocol.id}
            protocol={protocol}
            isHourly={hourlyProtocolIds.includes(protocol.id)}
          />
        ))}
      </TableBody>
    </Table>
  )
}

function ProtocolRows({
  protocol,
  isHourly,
}: {
  protocol: Bn254Protocol
  /** Still on hourly figures while the others are live. */
  isHourly: boolean
}) {
  const [isExpanded, setIsExpanded] = useState(false)
  // The pools have no live figures, so they say so beside live protocol ones.
  const poolsAreHourly = useContext(Bn254FiguresSource) === 'live' && !isHourly
  const { pools } = protocol
  return (
    <>
      <TableRow highlightId={undefined}>
        <TableCell {...PINNED_COLUMN_PROPS}>
          <span className="flex items-center gap-3">
            <TableLink href={protocol.href}>
              <span className="flex items-center gap-2">
                <img
                  src={protocol.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="size-5 rounded-full"
                />
                <span className="flex flex-col">
                  <span className="font-bold">{protocol.name}</span>
                  {isHourly && (
                    <span className="text-secondary text-xs">Hourly data</span>
                  )}
                </span>
              </span>
            </TableLink>
            {pools && (
              <span className="flex shrink-0 flex-col">
                <button
                  type="button"
                  className="flex items-center gap-1.5 font-medium text-xs"
                  aria-expanded={isExpanded}
                  onClick={() => setIsExpanded((expanded) => !expanded)}
                >
                  {pools.length} pools
                  <ChevronIcon
                    className={cn(
                      'size-2.5 shrink-0 fill-brand transition-transform duration-200',
                      isExpanded && 'rotate-180',
                    )}
                  />
                </button>
                {poolsAreHourly && (
                  <span className="text-secondary text-xs">Hourly data</span>
                )}
              </span>
            )}
          </span>
        </TableCell>
        <TableCell align="right" className="font-bold tabular-nums">
          {protocol.valueSecured !== undefined ? (
            <Bn254Number value={protocol.valueSecured} format={formatUsd} />
          ) : (
            <NoDataBadge />
          )}
        </TableCell>
        <TableCell align="right" className="font-medium tabular-nums">
          <FlowCell flows={protocol.flows}>
            {(flows) => <NetFlow flows={flows} />}
          </FlowCell>
        </TableCell>
        <TableCell align="right" className="tabular-nums">
          <FlowCell flows={protocol.flows}>
            {(flows) => <WithdrawnFigure flows={flows} />}
          </FlowCell>
        </TableCell>
        <TableCell align="right" className="tabular-nums">
          <FlowCell flows={protocol.flows}>
            {(flows) => <DepositedFigure flows={flows} />}
          </FlowCell>
        </TableCell>
        <TableCell align="center">
          <ExitWindowCell protocol={protocol} />
        </TableCell>
      </TableRow>
      {isExpanded &&
        pools?.map((pool) => <PoolRow key={pool.id} pool={pool} />)}
    </>
  )
}

function PoolRow({ pool }: { pool: Bn254Pool }) {
  return (
    <TableRow highlightId={undefined}>
      <TableCell {...PINNED_COLUMN_PROPS}>
        <span className="flex items-center gap-2 pl-7">
          <img
            src={pool.icon}
            alt=""
            width={16}
            height={16}
            className="size-4 rounded-full"
          />
          <span className="font-medium">{pool.label}</span>
        </span>
      </TableCell>
      <TableCell align="right" className="font-medium tabular-nums">
        {pool.valueSecured !== undefined ? (
          <Bn254Number value={pool.valueSecured} format={formatUsd} />
        ) : (
          <NoDataBadge />
        )}
      </TableCell>
      <TableCell align="right" className="tabular-nums">
        <NetFlow flows={pool.flows} />
      </TableCell>
      <TableCell align="right" className="tabular-nums">
        <WithdrawnFigure flows={pool.flows} />
      </TableCell>
      <TableCell align="right" className="tabular-nums">
        <DepositedFigure flows={pool.flows} />
      </TableCell>
      <TableCell />
    </TableRow>
  )
}

function WithdrawnFigure({ flows }: { flows: Bn254Flows }) {
  return (
    <FlowFigure
      usd={flows.withdrawalsUsd}
      count={flows.withdrawalsCount}
      unit="withdrawal"
    />
  )
}

function DepositedFigure({ flows }: { flows: Bn254Flows }) {
  return (
    <FlowFigure
      usd={flows.depositsUsd}
      count={flows.depositsCount}
      unit="deposit"
    />
  )
}

/**
 * The rating as the summary table shows it, with its explanation on hover.
 * Not PrivacyAssessmentCell: its risk tooltip pulls a chunk into every L2
 * project page once a third page kind shares it (e2e/nav-perf).
 */
function ExitWindowCell({ protocol }: { protocol: Bn254Protocol }) {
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
  flows: Bn254Protocol['flows']
  children: (flows: Bn254Flows) => ReactNode
}) {
  if (typeof flows === 'object') return children(flows)
  return (
    <span className="font-normal text-secondary">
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
      <Bn254Number
        value={usd}
        format={formatUsd}
        className="font-medium leading-[15px] md:leading-[1.2]"
      />
      <span className="text-label-value-13 text-secondary leading-4">
        <Bn254Number value={count} format={formatCount} />{' '}
        {count === 1 ? unit : `${unit}s`}
      </span>
    </span>
  )
}

/** Green when more left than came in, following the advisory. */
export function NetFlow({ flows }: { flows: Bn254Flows }) {
  const value = flows.depositsUsd - flows.withdrawalsUsd
  const isZero = formatNetFlow(value) === formatNetFlow(0)
  return (
    <Bn254Number
      value={value}
      format={formatNetFlow}
      className={cn(!isZero && (value < 0 ? 'text-positive' : 'text-negative'))}
    />
  )
}
