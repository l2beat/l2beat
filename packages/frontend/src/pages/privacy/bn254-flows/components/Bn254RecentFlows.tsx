import { UnixTime } from '@l2beat/shared-pure'
import { useState } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { CustomLink } from '~/components/link/CustomLink'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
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
import { ChevronIcon } from '~/icons/Chevron'
import { formatTokenAmount } from '~/pages/interop/components/table/transfer-count-cell/formatTokenAmount'
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { Bn254Protocol } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { cn } from '~/utils/cn'
import { parseTimestamp } from '~/utils/dates'
import { getRecentFlowsNote } from '../bn254FlowsCopy'
import { formatUsd } from '../formatFigures'
import type { LiveBn254State } from '../useLiveBn254Tracker'

const COLLAPSED_ROWS = 10
const EXPANDED_ROWS = 50

type Filter = 'all' | RecentBn254Flow['direction']

const EMPTY_LABELS: Record<Filter, string> = {
  all: 'No recent deposits or withdrawals.',
  deposit: 'No recent deposits.',
  withdrawal: 'No recent withdrawals.',
}

/** The single deposits and withdrawals behind the live figures, newest first. */
export function Bn254RecentFlows({ live }: { live: LiveBn254State }) {
  const [filter, setFilter] = useState<Filter>('all')
  // The backend that keeps them may deploy after this does.
  if (live.tracker && !live.tracker.recentFlows) return null

  return (
    <PrimaryCard className="flex flex-col gap-2">
      <ChartCardHeader
        title="Recent deposits and withdrawals"
        accessory={
          live.tracker && (
            <RadioGroup
              name="bn254RecentFlows"
              aria-label="Show"
              value={filter}
              onValueChange={(value) => setFilter(value as Filter)}
            >
              <RadioGroupItem value="all">All</RadioGroupItem>
              <RadioGroupItem value="deposit">Deposits</RadioGroupItem>
              <RadioGroupItem value="withdrawal">Withdrawals</RadioGroupItem>
            </RadioGroup>
          )
        }
        meta={
          <p className="text-paragraph-15 text-secondary">
            {live.tracker
              ? getRecentFlowsNote(live.tracker)
              : live.status === 'loading'
                ? 'Loading the newest flows.'
                : 'Unavailable until the figures are live again.'}
          </p>
        }
      />
      {live.tracker?.recentFlows && (
        <RecentFlowsList
          flows={live.tracker.recentFlows.filter(
            (flow) => filter === 'all' || flow.direction === filter,
          )}
          emptyLabel={EMPTY_LABELS[filter]}
          tracker={live.tracker}
        />
      )}
    </PrimaryCard>
  )
}

function RecentFlowsList({
  flows,
  emptyLabel,
  tracker,
}: {
  flows: RecentBn254Flow[]
  emptyLabel: string
  tracker: LiveBn254Tracker
}) {
  const [isExpanded, setIsExpanded] = useState(false)
  const previousHead = usePreviousHead(tracker.head.timestamp)
  if (flows.length === 0) {
    return <p className="py-6 text-center text-paragraph-15">{emptyLabel}</p>
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableHeaderRow>
            <TableHead className="first:pl-3">Time (UTC)</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Protocol</TableHead>
            <TableHead align="right">Amount</TableHead>
            <TableHead
              align="right"
              tooltip="At the token's price in the hour of the transaction, or the last known one while that hour has none."
            >
              Value
            </TableHead>
            <TableHead align="right" className="last:pr-3">
              Transaction
            </TableHead>
          </TableHeaderRow>
          <BasicTableHeaderDividerRow />
        </TableHeader>
        <TableBody>
          {flows
            .slice(0, isExpanded ? EXPANDED_ROWS : COLLAPSED_ROWS)
            .map((flow) => (
              <RecentFlowRow
                // One Railgun log can deposit several tokens.
                key={`${flow.txHash}-${flow.logIndex}-${flow.symbol}`}
                flow={flow}
                protocol={tracker.protocols.find(
                  (p) => p.id === flow.protocolId,
                )}
                secondsAgo={tracker.head.timestamp - flow.timestamp}
                isNew={flow.timestamp > previousHead}
              />
            ))}
        </TableBody>
      </Table>
      {flows.length > COLLAPSED_ROWS && (
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded(!isExpanded)}
          className="mx-auto mt-1 flex items-center gap-2.5 rounded-md border border-divider px-3 py-1.5 font-medium text-label-value-13 text-primary leading-4 transition-colors hover:bg-surface-secondary"
        >
          {isExpanded ? 'Show less' : 'Show more'}
          <ChevronIcon
            className={cn(
              'size-3 fill-current transition-transform duration-300',
              isExpanded && 'rotate-180',
            )}
          />
        </button>
      )}
    </>
  )
}

function RecentFlowRow({
  flow,
  protocol,
  secondsAgo,
  isNew,
}: {
  flow: RecentBn254Flow
  protocol: Bn254Protocol | undefined
  secondsAgo: number
  isNew: boolean
}) {
  const { time, seconds } = parseTimestamp(flow.timestamp)
  return (
    <TableRow
      highlightId={undefined}
      className={cn(isNew && 'motion-safe:animate-row-highlight')}
    >
      <TableCell className="tabular-nums">
        <span className="flex flex-col">
          <time
            className="leading-[15px] md:leading-[1.2]"
            dateTime={new Date(flow.timestamp * 1000).toISOString()}
          >
            {time}:{seconds}
          </time>
          <span className="text-label-value-13 leading-4">
            {formatAge(secondsAgo)}
          </span>
        </span>
      </TableCell>
      <TableCell>
        <span className="flex items-center gap-2 font-medium">
          {/* The chart's colour for the same flows */}
          <span
            className={cn(
              'size-3 shrink-0 rounded-sm',
              flow.direction === 'deposit'
                ? 'bg-(--chart-deposits)'
                : 'bg-(--chart-withdrawals)',
            )}
          />
          {flow.direction === 'deposit' ? 'Deposit' : 'Withdrawal'}
        </span>
      </TableCell>
      <TableCell>
        {protocol && (
          <TableLink href={protocol.href}>
            <span className="flex items-center gap-2 font-bold">
              <img
                src={protocol.icon}
                alt=""
                width={20}
                height={20}
                className="size-5 rounded-full"
              />
              {protocol.name}
            </span>
          </TableLink>
        )}
      </TableCell>
      <TableCell align="right" className="tabular-nums">
        {formatAmount(flow)} {flow.symbol}
      </TableCell>
      <TableCell align="right" className="font-medium tabular-nums">
        {formatUsd(flow.valueUsd)}
      </TableCell>
      <TableCell align="right">
        <CustomLink href={`https://etherscan.io/tx/${flow.txHash}`}>
          {flow.txHash.slice(0, 6)}…{flow.txHash.slice(-4)}
        </CustomLink>
      </TableCell>
    </TableRow>
  )
}

/** The head before the current one: what is newer came with the last poll. */
function usePreviousHead(head: number) {
  const [heads, setHeads] = useState({ current: head, previous: head })
  if (heads.current !== head) {
    setHeads({ current: head, previous: heads.current })
  }
  return heads.previous
}

/** An amount too small for the usual digits gets more, so it never reads as 0. */
function formatAmount({ amount, valueUsd }: RecentBn254Flow) {
  const formatted = formatTokenAmount(amount, valueUsd)
  return formatted === '0'
    ? amount.toLocaleString('en-US', { maximumSignificantDigits: 2 })
    : formatted
}

/** Counted from the newest block, so whole minutes are as exact as it gets. */
function formatAge(seconds: number) {
  if (seconds < UnixTime.MINUTE) return 'just now'
  if (seconds < UnixTime.HOUR) {
    return `${Math.floor(seconds / UnixTime.MINUTE)} min ago`
  }
  return `${Math.floor(seconds / UnixTime.HOUR)} h ago`
}
