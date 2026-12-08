import {
  TooltipFootnote,
  TooltipHeader,
  TooltipRow,
} from '~/components/core/tooltip/TooltipParts'
import { CustomLink } from '~/components/link/CustomLink'
import { CloseIcon } from '~/icons/Close'
import type { Bn254Protocol } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { parseTimestamp } from '~/utils/dates'
import {
  formatCount,
  formatTokens,
  formatUsd,
  getEtherscanUrl,
} from '../../formatFigures'
import { DirectionSwatch } from './DirectionSwatch'
import { type FlowColumn, getFlowKey } from './flowMinutes'

/** Of each direction, until the tooltip is pinned and can scroll */
const MAX_ROWS = 4

/** A minute's flows, the largest first, with links once it is pinned */
export function FlowMinuteTooltip({
  minute,
  columns,
  onClose,
  protocols,
}: {
  minute: number
  columns: FlowColumn[]
  /** Pinned, if there is one */
  onClose: (() => void) | undefined
  protocols: Bn254Protocol[]
}) {
  const isPinned = onClose !== undefined
  const total = columns.reduce((sum, column) => sum + column.count, 0)
  const ordered = columns.toSorted((a, b) =>
    a.direction.localeCompare(b.direction),
  )
  return (
    <>
      <TooltipHeader
        label={`${parseTimestamp(minute).time} UTC`}
        value={
          onClose && (
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="after:-inset-3 relative block after:absolute"
            >
              <CloseIcon className="size-3 fill-primary" />
            </button>
          )
        }
      />
      <div
        className={
          isPinned
            ? '-mr-2 mt-2 flex max-h-60 flex-col gap-3 pointer-coarse:gap-4 overflow-y-auto pr-2'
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
          Click for transaction {total === 1 ? 'link' : 'links'}
        </TooltipFootnote>
      )}
    </>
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
        indicator={
          <span className="flex w-4 justify-center">
            <DirectionSwatch direction={direction} />
          </span>
        }
        label={`${formatCount(count)} ${noun}${count === 1 ? '' : 's'}`}
        labelClassName="font-bold"
      >
        {/* That of a single one is in its own row */}
        {count > 1 && <span className="font-bold">{formatUsd(usd)}</span>}
      </TooltipRow>
      {rows.map((flow) => {
        const protocol = protocols.find((p) => p.id === flow.protocolId)
        return (
          <TooltipRow
            key={getFlowKey(flow)}
            indicator={
              protocol && (
                <img
                  src={protocol.icon}
                  alt=""
                  className="size-4 rounded-full"
                />
              )
            }
            label={protocol?.name}
            className={isPinned ? 'pointer-coarse:py-1' : undefined}
          >
            <span className="inline-flex items-baseline">
              <span className="text-label-value-14">
                {isPinned ? (
                  <CustomLink
                    href={getEtherscanUrl(flow)}
                    aria-label={`${formatTokens(flow)}, ${protocol?.name} transaction ending in ${flow.txHash.slice(-4)}`}
                  >
                    {formatTokens(flow)}
                  </CustomLink>
                ) : (
                  formatTokens(flow)
                )}
              </span>
              <span className="min-w-[84px] text-right">
                {formatUsd(flow.valueUsd)}
              </span>
            </span>
          </TooltipRow>
        )
      })}
      {rows.length < count && (
        <TooltipFootnote className="pl-[22px] text-primary">
          {count - rows.length} more
        </TooltipFootnote>
      )}
    </div>
  )
}
