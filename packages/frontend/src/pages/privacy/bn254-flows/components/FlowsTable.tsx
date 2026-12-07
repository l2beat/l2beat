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
import { TableLink } from '~/components/table/TableLink'
import type { Bn254Flow } from '~/server/features/privacy/bn254-flows/getBn254FlowsPage'
import type { Bn254Protocol } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { cn } from '~/utils/cn'
import { formatTokens, formatUsd } from '../formatFigures'
import { DirectionSwatch } from './recent-flows-chart/DirectionSwatch'
import { getFlowKey } from './recent-flows-chart/flowMinutes'

/** Single deposits and withdrawals, a short line each */
export function FlowsTable({
  flows,
  protocols,
  formatTime,
  isNew,
  onClick,
}: {
  flows: Bn254Flow[]
  protocols: Bn254Protocol[]
  formatTime: (timestamp: number) => string
  /** Lights up the rows that just came in */
  isNew?: (flow: Bn254Flow) => boolean
  /** Anywhere but on a link */
  onClick?: () => void
}) {
  return (
    <Table
      tableWrapperClassName="pb-0"
      className={cn(onClick && 'cursor-pointer')}
      onClick={(event) => {
        if (!(event.target as Element).closest('a')) onClick?.()
      }}
    >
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
        {flows.map((flow) => (
          <FlowRow
            key={getFlowKey(flow)}
            flow={flow}
            protocol={protocols.find((p) => p.id === flow.protocolId)}
            time={formatTime(flow.timestamp)}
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
  time,
  className,
}: {
  flow: Bn254Flow
  protocol: Bn254Protocol | undefined
  time: string
  className: string
}) {
  const hash = `${flow.txHash.slice(0, 6)}…${flow.txHash.slice(-4)}`
  return (
    <TableRow
      highlightId={undefined}
      className={cn('*:h-8 *:first:pl-0 *:last:pr-0 md:*:h-8', className)}
    >
      <TableCell className="tabular-nums">
        <time dateTime={new Date(flow.timestamp * 1000).toISOString()}>
          {time}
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
        {flow.txUrl ? <CustomLink href={flow.txUrl}>{hash}</CustomLink> : hash}
      </TableCell>
    </TableRow>
  )
}
