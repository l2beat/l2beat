import {
  TooltipFootnote,
  TooltipHeader,
  TooltipRow,
} from '~/components/core/tooltip/TooltipParts'
import { CustomLink } from '~/components/link/CustomLink'
import type { Bn254Protocol } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { parseTimestamp } from '~/utils/dates'
import { formatCount, formatTokens, formatUsd } from '../../formatFigures'
import { DirectionSwatch } from './DirectionSwatch'
import { type FlowColumn, getFlowKey } from './flowMinutes'

/** Of each direction, until the tooltip is pinned and can scroll */
const MAX_ROWS = 4

/** A minute's flows, the largest first, with links once it is pinned */
export function FlowMinuteTooltip({
  minute,
  columns,
  isPinned,
  protocols,
}: {
  minute: number
  columns: FlowColumn[]
  isPinned: boolean
  protocols: Bn254Protocol[]
}) {
  const ordered = columns.toSorted((a, b) =>
    a.direction.localeCompare(b.direction),
  )
  return (
    <div className="w-[234px]">
      <TooltipHeader label={`${parseTimestamp(minute).time} UTC`} />
      <div
        className={
          isPinned
            ? '-mr-2 mt-2 flex max-h-60 flex-col gap-3 overflow-y-auto pr-2'
            : 'mt-2 flex flex-col gap-3'
        }
      >
        {ordered.map((column) => (
          <MinuteColumn
            key={column.direction}
            column={column}
            isPinned={isPinned}
            protocols={protocols}
          />
        ))}
      </div>
      {!isPinned && (
        <TooltipFootnote className="mt-2">
          Click to open the transactions.
        </TooltipFootnote>
      )}
    </div>
  )
}

function MinuteColumn({
  column: { direction, flows, usd, count },
  isPinned,
  protocols,
}: {
  column: FlowColumn
  isPinned: boolean
  protocols: Bn254Protocol[]
}) {
  const largestFirst = flows.toSorted((a, b) => b.valueUsd - a.valueUsd)
  const rows = isPinned ? largestFirst : largestFirst.slice(0, MAX_ROWS)
  const noun = direction === 'deposit' ? 'deposit' : 'withdrawal'
  return (
    <div className="flex flex-col gap-1.5">
      <TooltipRow
        indicator={<DirectionSwatch direction={direction} />}
        label={`${formatCount(count)} ${noun}${count === 1 ? '' : 's'}`}
        labelClassName="font-bold"
      >
        <span className="font-bold">{formatUsd(usd)}</span>
      </TooltipRow>
      {rows.map((flow) => (
        <TooltipRow
          key={getFlowKey(flow)}
          indicator={
            <ProtocolIcon
              protocol={protocols.find((p) => p.id === flow.protocolId)}
            />
          }
          label={isPinned ? <FlowLink flow={flow} /> : formatTokens(flow)}
        >
          {formatUsd(flow.valueUsd)}
        </TooltipRow>
      ))}
      {rows.length < count && (
        <TooltipFootnote>{count - rows.length} more</TooltipFootnote>
      )}
    </div>
  )
}

function ProtocolIcon({ protocol }: { protocol: Bn254Protocol | undefined }) {
  if (!protocol) return null
  return (
    <img
      src={protocol.icon}
      alt={protocol.name}
      title={protocol.name}
      className="size-4 rounded-full"
    />
  )
}

function FlowLink({ flow }: { flow: RecentBn254Flow }) {
  return (
    <CustomLink href={`https://etherscan.io/tx/${flow.txHash}`}>
      {formatTokens(flow)}
    </CustomLink>
  )
}
