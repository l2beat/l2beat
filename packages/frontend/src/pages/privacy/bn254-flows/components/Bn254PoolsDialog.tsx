import { useContext, useState } from 'react'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '~/components/core/Dialog'
import { Drawer, DrawerContent, DrawerTitle } from '~/components/core/Drawer'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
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
import { useBreakpoint } from '~/hooks/useBreakpoint'
import type {
  Bn254Pool,
  Bn254Protocol,
} from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { cn } from '~/utils/cn'
import { NET_FLOW_DESCRIPTION } from '../bn254FlowsCopy'
import { formatUsd } from '../formatFigures'
import { Bn254FiguresSource, Bn254Number } from './Bn254Number'
import {
  DepositedFigure,
  NetFlow,
  PINNED_COLUMN_PROPS,
  PINNED_HEAD_PROPS,
  WithdrawnFigure,
} from './Bn254ProtocolsTable'

const COLUMNS: {
  label: string
  align?: 'right'
  tooltip?: string
}[] = [
  { label: 'Pool' },
  {
    label: 'Value secured',
    align: 'right',
    tooltip: 'Value the pool’s contract holds, in USD.',
  },
  { label: 'Net flow', align: 'right', tooltip: NET_FLOW_DESCRIPTION },
  {
    label: 'Withdrawn',
    align: 'right',
    tooltip: 'Value withdrawn from the pool since the advisory.',
  },
  {
    label: 'Deposited',
    align: 'right',
    tooltip: 'Value deposited into the pool since the advisory.',
  },
]

/**
 * A protocol's pools, one token at a time, opened from its row so the
 * protocols table stays one row per protocol.
 */
export function Bn254PoolsDialog({
  protocol,
  pools,
  isOpen,
  setIsOpen,
  onCloseAutoFocus,
}: {
  protocol: Bn254Protocol
  pools: Bn254Pool[]
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
  /** It has no trigger of its own to give the focus back to */
  onCloseAutoFocus: () => void
}) {
  const breakpoint = useBreakpoint()
  const title = `${protocol.name} pools`
  const tokens = getTokens(pools)
  // Kept here, as the body remounts when a resize swaps the drawer and dialog
  const [picked, setPicked] = useState(tokens[0]?.symbol)
  const body = (
    <PoolsBody
      protocol={protocol}
      pools={pools}
      tokens={tokens}
      picked={picked}
      setPicked={setPicked}
    />
  )

  if (breakpoint === 'xs' || breakpoint === 'sm') {
    return (
      <Drawer open={isOpen} onOpenChange={setIsOpen} autoFocus>
        <DrawerContent
          contentClassName="flex flex-col overflow-hidden"
          onCloseAutoFocus={onCloseAutoFocus}
        >
          <DrawerTitle className="mb-1 text-xl">{title}</DrawerTitle>
          <div className="max-h-[70dvh] min-h-0 overflow-y-auto">{body}</div>
        </DrawerContent>
      </Drawer>
    )
  }
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent
        aria-describedby={undefined}
        onCloseAutoFocus={onCloseAutoFocus}
        className="max-h-[90dvh] max-w-[min(960px,calc(100vw-2rem))] overflow-y-auto bg-surface-primary"
      >
        <DialogClose className="top-8 right-6" />
        <DialogTitle>{title}</DialogTitle>
        {body}
      </DialogContent>
    </Dialog>
  )
}

function PoolsBody({
  protocol,
  pools,
  tokens,
  picked,
  setPicked,
}: {
  protocol: Bn254Protocol
  pools: Bn254Pool[]
  tokens: PoolToken[]
  picked: string | undefined
  setPicked: (symbol: string) => void
}) {
  // The pools have no live figures, so they say so beside live ones.
  const isLive = useContext(Bn254FiguresSource) === 'live'

  return (
    <div>
      <p className="text-paragraph-14 text-secondary">
        Each pool takes deposits of one token and amount.
        {isLive && ' Hourly data.'}
      </p>
      {tokens.length > 1 && (
        <div className="mt-3 overflow-x-auto">
          <RadioGroup
            name={`${protocol.id}-pool-token`}
            aria-label="Token"
            value={picked}
            onValueChange={setPicked}
          >
            {tokens.map((token) => (
              <RadioGroupItem
                key={token.symbol}
                value={token.symbol}
                className="flex items-center gap-1.5"
              >
                <img
                  src={token.icon}
                  alt=""
                  width={16}
                  height={16}
                  className="size-4 rounded-full"
                />
                {token.symbol}
              </RadioGroupItem>
            ))}
          </RadioGroup>
        </div>
      )}
      {/*
       * Every token's table sits in the same grid cell, the others hidden, so
       * the dialog keeps the tallest one's height and the columns their
       * widths while the tokens switch.
       */}
      <div className="mt-2 grid">
        {tokens.map((token) => (
          <div
            key={token.symbol}
            className={cn(
              'col-start-1 row-start-1 min-w-0',
              token.symbol !== picked && 'invisible',
            )}
          >
            <PoolsTable
              pools={pools.filter((pool) => pool.token === token.symbol)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

/** Fixed column widths, the same for every token. */
const COLUMN_WIDTHS = ['22%', '20%', '18%', '20%', '20%']

function PoolsTable({ pools }: { pools: Bn254Pool[] }) {
  return (
    <Table
      className="min-w-[680px] table-fixed"
      header={
        <>
          <colgroup>
            {COLUMN_WIDTHS.map((width, index) => (
              <col key={COLUMNS[index]?.label} style={{ width }} />
            ))}
          </colgroup>
          <TableHeader>
            <TableHeaderRow>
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
        {pools.map((pool) => (
          <PoolRow key={pool.id} pool={pool} />
        ))}
      </TableBody>
    </Table>
  )
}

function PoolRow({ pool }: { pool: Bn254Pool }) {
  return (
    <TableRow highlightId={undefined}>
      <TableCell {...PINNED_COLUMN_PROPS}>
        <span className="flex w-max items-center gap-2">
          <img
            src={pool.icon}
            alt=""
            width={20}
            height={20}
            className="size-5 rounded-full"
          />
          <span className="font-bold">
            {pool.amount} {pool.token}
          </span>
        </span>
      </TableCell>
      <TableCell align="right" className="font-bold tabular-nums">
        {pool.valueSecured !== undefined ? (
          <Bn254Number value={pool.valueSecured} format={formatUsd} />
        ) : (
          <NoDataBadge />
        )}
      </TableCell>
      <TableCell align="right" className="font-medium tabular-nums">
        <NetFlow flows={pool.flows} />
      </TableCell>
      <TableCell align="right" className="tabular-nums">
        <WithdrawnFigure flows={pool.flows} />
      </TableCell>
      <TableCell align="right" className="tabular-nums">
        <DepositedFigure flows={pool.flows} />
      </TableCell>
    </TableRow>
  )
}

interface PoolToken {
  symbol: string
  icon: string
}

/** The tokens in the order of their pools: largest value first. */
function getTokens(pools: Bn254Pool[]) {
  const tokens: PoolToken[] = []
  for (const pool of pools) {
    if (!tokens.some((token) => token.symbol === pool.token)) {
      tokens.push({ symbol: pool.token, icon: pool.icon })
    }
  }
  return tokens
}
