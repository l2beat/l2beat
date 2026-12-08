import { CustomLink } from '~/components/link/CustomLink'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableHeaderRow,
  TableRow,
} from '~/components/table/Table'
import type { Bn254Flow } from '~/server/features/privacy/bn254-flows/getBn254FlowsPage'
import type { Bn254Protocol } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { cn } from '~/utils/cn'
import { formatTimestamp, parseTimestamp } from '~/utils/dates'
import {
  formatAge,
  formatNetFlow,
  formatTokens,
  formatUsd,
} from '../formatFigures'
import { DirectionSwatch } from './recent-flows-chart/DirectionSwatch'
import { getFlowKey } from './recent-flows-chart/flowMinutes'

/** Single deposits and withdrawals, a short line each */
export function FlowsTable({
  flows,
  protocols,
  now,
  isNew,
  onClick,
}: {
  flows: Bn254Flow[]
  protocols: Bn254Protocol[]
  /** Unix time by the server's clock, which the ages count back from */
  now: number
  /** Lights up the rows that just came in */
  isNew?: (flow: Bn254Flow) => boolean
  /** Anywhere but on a link */
  onClick?: () => void
}) {
  return (
    <Table
      tableWrapperClassName="pb-0"
      className={cn('md:table-fixed', onClick && 'cursor-pointer')}
      onClick={(event) => {
        if (!(event.target as Element).closest('a')) onClick?.()
      }}
    >
      {/* So that they do not move as the rows change */}
      <colgroup className="max-md:hidden">
        <col className="w-[13%]" />
        <col className="w-[17%]" />
        <col className="w-[23%]" />
        <col className="w-[18%]" />
        <col className="w-[14%]" />
        <col className="w-[15%]" />
      </colgroup>
      {/* The values say what they are */}
      <TableHeader className="sr-only">
        <TableHeaderRow>
          <TableHead>Time</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Protocol</TableHead>
          <TableHead className="max-sm:hidden">Amount</TableHead>
          <TableHead>Value</TableHead>
          <TableHead className="max-sm:hidden">Transaction</TableHead>
        </TableHeaderRow>
      </TableHeader>
      <TableBody>
        {flows.map((flow) => (
          <FlowRow
            key={getFlowKey(flow)}
            flow={flow}
            protocol={protocols.find((p) => p.id === flow.protocolId)}
            age={formatAge(now - flow.timestamp)}
            className={cn(
              onClick && 'hover:bg-surface-secondary',
              isNew?.(flow) && 'motion-safe:animate-row-highlight',
            )}
          />
        ))}
      </TableBody>
    </Table>
  )
}

function FlowRow({
  flow,
  protocol,
  age,
  className,
}: {
  flow: Bn254Flow
  protocol: Bn254Protocol | undefined
  age: string
  className: string
}) {
  const isDeposit = flow.direction === 'deposit'
  const signedValue = formatNetFlow(isDeposit ? flow.valueUsd : -flow.valueUsd)
  const hash = `${flow.txHash.slice(0, 6)}…${flow.txHash.slice(-4)}`
  return (
    <TableRow
      highlightId={undefined}
      className={cn('*:h-8 *:first:pl-0.5 *:last:pr-0.5 md:*:h-8', className)}
    >
      <TableCell className="tabular-nums sm:min-w-20">
        <time
          dateTime={new Date(flow.timestamp * 1000).toISOString()}
          title={formatMoment(flow.timestamp)}
        >
          {age}
        </time>
      </TableCell>
      <TableCell className="sm:min-w-[106px]">
        <span className="flex items-center gap-2 font-medium">
          <DirectionSwatch direction={flow.direction} />
          <span className="max-sm:sr-only">
            {isDeposit ? 'Deposit' : 'Withdrawal'}
          </span>
        </span>
      </TableCell>
      <TableCell className="sm:min-w-[144px]">
        {protocol && (
          // Underlined, as the row has a hover background of its own
          <a
            href={protocol.href}
            className="flex w-fit items-center gap-2 font-medium underline-offset-2 hover:underline"
          >
            <img
              src={protocol.icon}
              alt=""
              width={16}
              height={16}
              className="size-4 max-w-none shrink-0 rounded-full"
            />
            {protocol.name}
          </a>
        )}
      </TableCell>
      <TableCell align="right" className="tabular-nums max-sm:hidden">
        {formatTokens(flow)}
      </TableCell>
      <TableCell
        align="right"
        className="font-medium tabular-nums max-sm:pr-0.5!"
      >
        <span className="max-sm:hidden">{formatUsd(flow.valueUsd)}</span>
        {/* A phone has room for one figure, which then is the link and says the direction */}
        <span className="sm:hidden">
          {flow.txUrl ? (
            <CustomLink href={flow.txUrl}>{signedValue}</CustomLink>
          ) : (
            signedValue
          )}
        </span>
      </TableCell>
      <TableCell align="right" className="max-sm:hidden">
        {flow.txUrl ? <CustomLink href={flow.txUrl}>{hash}</CustomLink> : hash}
      </TableCell>
    </TableRow>
  )
}

/** "7 Dec 2026, 11:51:11 UTC" */
function formatMoment(timestamp: number) {
  const { time, seconds } = parseTimestamp(timestamp)
  return `${formatTimestamp(timestamp)}, ${time}:${seconds} UTC`
}
