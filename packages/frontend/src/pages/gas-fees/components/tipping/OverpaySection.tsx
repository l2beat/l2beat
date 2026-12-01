import { GAS_FEES_TIP_BANDS } from '@l2beat/shared-pure'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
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
import type { AddressOverpay } from '~/server/features/gas-fees/overpay/getAddressOverpay'
import { useTRPC } from '~/trpc/React'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { formatDate, formatGwei, formatUsd } from '../../utils/format'
import { Eyebrow } from '../Eyebrow'

const ADDRESS = /^0x[0-9a-fA-F]{40}$/
const ROWS_SHOWN = 8
const METAMASK_GUIDE =
  'https://support.metamask.com/transactions-and-gas/gas-fees/how-to-customize-gas-settings/'

/** One address's past year of tips against our fast tip at the time */
export function OverpaySection({
  fastTipGwei,
}: {
  /** Our fast tip now, when the live read has one */
  fastTipGwei: number | undefined
}) {
  const trpc = useTRPC()
  const [draft, setDraft] = useState('')
  const [address, setAddress] = useState<string>()
  const invalid = draft.trim() !== '' && !ADDRESS.test(draft.trim())
  const query = useQuery({
    ...trpc.gasFees.addressOverpay.queryOptions({ address: address ?? '' }),
    enabled: address !== undefined,
    staleTime: 5 * 60_000,
    retry: false,
  })

  return (
    <section className="flex flex-col gap-4 border-divider border-t pt-6">
      <div className="flex flex-col gap-1">
        <Eyebrow>Your overtipping</Eyebrow>
        <p className="text-sm">
          Paste an Ethereum address to see what its transactions tipped above
          our estimated fast tip at the time.
        </p>
      </div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          const value = draft.trim()
          if (ADDRESS.test(value)) setAddress(value)
        }}
      >
        <input
          aria-label="Ethereum address"
          aria-invalid={invalid}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="0x…"
          spellCheck={false}
          autoComplete="off"
          className={cn(
            'h-10 min-w-0 flex-1 rounded-lg border border-divider bg-surface-primary px-3 font-mono text-primary text-sm outline-none placeholder:text-secondary focus:border-brand',
            invalid && 'border-negative focus:border-negative',
          )}
        />
        <button
          type="submit"
          disabled={!ADDRESS.test(draft.trim()) || query.isFetching}
          className="h-10 rounded-lg bg-brand px-5 font-bold text-sm text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
        >
          {query.isFetching ? 'Checking…' : 'Check'}
        </button>
      </form>
      {invalid && (
        <p className="text-negative text-sm">
          An address is 0x and 40 hex characters. ENS names aren’t read yet.
        </p>
      )}
      {address !== undefined && (
        <OverpayResult
          isLoading={query.isFetching && !query.data}
          isError={query.isError}
          result={query.data}
          fastTipGwei={fastTipGwei}
        />
      )}
    </section>
  )
}

function OverpayResult({
  isLoading,
  isError,
  result,
  fastTipGwei,
}: {
  isLoading: boolean
  isError: boolean
  result: AddressOverpay | undefined
  fastTipGwei: number | undefined
}) {
  if (isLoading) {
    return (
      <div
        aria-hidden
        className="h-[320px] animate-pulse rounded-lg bg-surface-secondary"
      />
    )
  }
  if (isError || !result) {
    return (
      <p className="text-sm">
        We couldn’t read this address’s transactions from Blockscout. Try again
        in a minute.
      </p>
    )
  }
  if (result.status === 'blockProducer') {
    return (
      <p className="text-sm">
        This address has produced blocks. Its transactions in its own blocks pay
        the tip to itself, so we don’t count them as overtipping, as the yearly
        figure doesn’t.
      </p>
    )
  }
  if (result.txs.length === 0) {
    return (
      <p className="text-sm">
        {result.sentCount === 0
          ? `This address sent no transactions since ${formatDate(result.since)}.`
          : 'None of this address’s transactions in the past year can be compared with our estimate.'}{' '}
        <Skipped result={result} />
      </p>
    )
  }
  return <Checked result={result} fastTipGwei={fastTipGwei} />
}

function Checked({
  result,
  fastTipGwei,
}: {
  result: Extract<AddressOverpay, { status: 'checked' }>
  fastTipGwei: number | undefined
}) {
  const [showAll, setShowAll] = useState(false)
  const above = result.txs.filter((t) => t.aboveUsd > 0).length
  const oldest = result.txs.at(-1)?.timestamp ?? result.since
  const rows = showAll ? result.txs : result.txs.slice(0, ROWS_SHOWN)
  return (
    <div className="flex flex-col gap-4">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="whitespace-nowrap font-bold text-3xl text-brand-deep tabular-nums tracking-tight">
          {formatUsd(result.aboveUsd)}
        </span>
        <span className="text-sm leading-snug">
          of {formatUsd(result.tipUsd)} in tips went above our estimated fast
          tip on {above} of {result.more ? 'the latest ' : ''}
          {result.txs.length} ordinary transactions, back to{' '}
          {formatDate(oldest)}.
        </span>
      </p>
      <div className="flex flex-col gap-1 text-secondary text-xs">
        <p>
          Each tip is held to our fast tip, the highest of our three: a 95%
          chance of the next block. Our estimate is read at the start of each
          hour, and a transaction is held to the higher reading of the two
          around it. One that needed a place near the front of its block may
          have needed more.
        </p>
        {(result.more || hasSkipped(result)) && (
          <p>
            {result.more &&
              `Only the latest ${result.sentCount} transactions are read; the address sent more in the year. `}
            <Skipped result={result} />
          </p>
        )}
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableHeaderRow>
              <TableHead>Date</TableHead>
              <TableHead>Transaction</TableHead>
              <TableHead align="right">Tipped</TableHead>
              <TableHead align="right" className="pl-4">
                Our fast tip
              </TableHead>
              <TableHead align="right" className="pl-4">
                Above it
              </TableHead>
            </TableHeaderRow>
          </TableHeader>
          <TableBody>
            {rows.map((tx) => (
              <TableRow key={tx.hash} highlightId={undefined}>
                <TableCell>
                  {formatTimestamp(tx.timestamp, { mode: 'datetime' })}
                </TableCell>
                <TableCell className="pl-4">
                  <CustomLink
                    href={`https://etherscan.io/tx/${tx.hash}`}
                    className="font-mono"
                  >
                    {tx.hash.slice(0, 8)}…{tx.hash.slice(-4)}
                  </CustomLink>
                </TableCell>
                <TableCell align="right" className="pl-4 tabular-nums">
                  {formatGwei(tx.tipGwei)} gwei
                </TableCell>
                <TableCell align="right" className="pl-4 tabular-nums">
                  {formatGwei(tx.fastTipGwei)} gwei
                </TableCell>
                <TableCell
                  align="right"
                  className={cn(
                    'pl-4 font-bold tabular-nums',
                    tx.aboveUsd > 0 && 'text-brand-deep',
                  )}
                >
                  {tx.aboveUsd > 0 ? formatUsd(tx.aboveUsd) : '–'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {result.txs.length > ROWS_SHOWN && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="self-start font-medium text-link text-sm underline"
        >
          {showAll ? 'Show fewer' : `Show all ${result.txs.length}`}
        </button>
      )}
      <LowerTip fastTipGwei={fastTipGwei} />
      <p className="text-secondary text-xs">
        Transactions from{' '}
        <CustomLink href="https://eth.blockscout.com">Blockscout</CustomLink>,
        tips as what each paid above its block’s base fee.
      </p>
    </div>
  )
}

function LowerTip({ fastTipGwei }: { fastTipGwei: number | undefined }) {
  return (
    <div className="flex flex-col gap-1 rounded-lg bg-surface-secondary p-4 text-sm">
      <span className="font-bold">Setting a lower tip</span>
      <p>
        {fastTipGwei !== undefined
          ? `Our fast tip right now is ${formatGwei(fastTipGwei)} gwei. `
          : ''}
        In your wallet’s advanced or custom fee settings, set the priority fee
        to it before you confirm. In MetaMask, that’s{' '}
        <CustomLink href={METAMASK_GUIDE}>custom gas settings</CustomLink>.
        Other wallets name it differently.
      </p>
    </div>
  )
}

function hasSkipped(result: Extract<AddressOverpay, { status: 'checked' }>) {
  const s = result.skipped
  return s.highTip + s.forwarder + s.noEstimate > 0
}

function Skipped({
  result,
}: {
  result: Extract<AddressOverpay, { status: 'checked' }>
}) {
  const { highTip, forwarder, noEstimate } = result.skipped
  const parts = [
    highTip > 0 &&
      `${highTip} tipping ${GAS_FEES_TIP_BANDS.high[1]} gwei or more, which buys a place near the front of a block`,
    forwarder > 0 && `${forwarder} sent through a builder’s fee forwarder`,
    noEstimate > 0 && `${noEstimate} from hours we have no estimate for yet`,
  ].filter(Boolean)
  if (parts.length === 0) return null
  return <>Left out: {parts.join('; ')}.</>
}
