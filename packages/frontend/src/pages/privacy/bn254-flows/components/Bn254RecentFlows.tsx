import { useState } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { CustomLink } from '~/components/link/CustomLink'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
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
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { Bn254Protocol } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { cn } from '~/utils/cn'
import { parseTimestamp } from '~/utils/dates'
import { BN254_RECENT_ROWS } from '../bn254Advisory'
import { formatTokens, formatUsd } from '../formatFigures'
import type { LiveBn254State } from '../useLiveBn254Tracker'
import { DirectionSwatch } from './recent-flows-chart/DirectionSwatch'
import { type FlowFilter, getFlowKey } from './recent-flows-chart/flowMinutes'
import { RecentFlowsChart } from './recent-flows-chart/RecentFlowsChart'

const EMPTY_LABELS: Record<FlowFilter, string> = {
  all: 'No recent deposits or withdrawals.',
  deposit: 'No recent deposits.',
  withdrawal: 'No recent withdrawals.',
}

/** The single deposits and withdrawals behind the live figures. */
export function Bn254RecentFlows({ live }: { live: LiveBn254State }) {
  const [filter, setFilter] = useState<FlowFilter>('all')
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
              onValueChange={(value) => setFilter(value as FlowFilter)}
            >
              <RadioGroupItem value="all">All</RadioGroupItem>
              <RadioGroupItem value="deposit">Deposits</RadioGroupItem>
              <RadioGroupItem value="withdrawal">Withdrawals</RadioGroupItem>
            </RadioGroup>
          )
        }
        meta={
          !live.tracker && (
            <p className="text-paragraph-15 text-secondary">
              {live.status === 'loading'
                ? 'Loading the newest flows.'
                : 'Unavailable until the figures are live again.'}
            </p>
          )
        }
      />
      {live.tracker?.recentFlows && (
        <>
          <RecentFlowsChart
            flows={live.tracker.recentFlows}
            filter={filter}
            tracker={live.tracker}
            read={live.read}
          />
          <RecentFlowsList
            flows={live.tracker.recentFlows.filter(
              (flow) => filter === 'all' || flow.direction === filter,
            )}
            filter={filter}
            tracker={live.tracker}
          />
        </>
      )}
    </PrimaryCard>
  )
}

function RecentFlowsList({
  flows,
  filter,
  tracker,
}: {
  flows: RecentBn254Flow[]
  filter: FlowFilter
  tracker: LiveBn254Tracker
}) {
  const previousHead = usePreviousHead(tracker.head.timestamp, filter)
  if (flows.length === 0) {
    return (
      <p className="py-6 text-center text-paragraph-15">
        {EMPTY_LABELS[filter]}
      </p>
    )
  }

  return (
    <Table>
      {/* The values say what they are */}
      <TableHeader className="sr-only">
        <TableHeaderRow>
          <TableHead>Time</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Protocol</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Value</TableHead>
          <TableHead>Transaction</TableHead>
        </TableHeaderRow>
      </TableHeader>
      <TableBody>
        {flows.slice(0, BN254_RECENT_ROWS).map((flow) => (
          <RecentFlowRow
            key={getFlowKey(flow)}
            flow={flow}
            protocol={tracker.protocols.find((p) => p.id === flow.protocolId)}
            isNew={flow.timestamp > previousHead}
          />
        ))}
      </TableBody>
    </Table>
  )
}

function RecentFlowRow({
  flow,
  protocol,
  isNew,
}: {
  flow: RecentBn254Flow
  protocol: Bn254Protocol | undefined
  isNew: boolean
}) {
  const { time, seconds } = parseTimestamp(flow.timestamp)
  return (
    <TableRow
      highlightId={undefined}
      className={cn(
        '*:h-8 *:first:pl-0 *:last:pr-0 md:*:h-8',
        isNew && 'motion-safe:animate-row-highlight',
      )}
    >
      <TableCell className="tabular-nums">
        <time dateTime={new Date(flow.timestamp * 1000).toISOString()}>
          {time}:{seconds} UTC
        </time>
      </TableCell>
      <TableCell>
        <span className="flex items-center gap-2 font-medium">
          <DirectionSwatch direction={flow.direction} />
          {flow.direction === 'deposit' ? 'Deposit' : 'Withdrawal'}
        </span>
      </TableCell>
      <TableCell>
        {protocol && (
          <TableLink href={protocol.href} className="align-middle">
            <span className="flex items-center gap-2 font-medium">
              <img
                src={protocol.icon}
                alt=""
                width={16}
                height={16}
                className="size-4 rounded-full"
              />
              {protocol.name}
            </span>
          </TableLink>
        )}
      </TableCell>
      <TableCell align="right" className="tabular-nums">
        {formatTokens(flow)}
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

/**
 * The head before the current one: what is newer came with the last poll. After
 * a change of filter nothing is, as its rows would light up again.
 */
function usePreviousHead(head: number, filter: FlowFilter) {
  const [heads, setHeads] = useState({ current: head, previous: head, filter })
  if (heads.filter !== filter) {
    setHeads({ current: head, previous: head, filter })
  } else if (heads.current !== head) {
    setHeads({ current: head, previous: heads.current, filter })
  }
  return heads.previous
}
