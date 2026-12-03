import type { GasFeesTier } from '@l2beat/shared-pure'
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
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { TIER_LABELS } from '../../components/tipping/tiers'
import { formatDate, formatGwei, formatUsd } from '../../utils/format'
import type { CheckedOverpay, OverpayCheck } from '../useOverpayCheck'
import {
  type ComparedTx,
  ORDINARY_BELOW_GWEI,
  type TipComparison,
} from '../utils/compareTips'
import { OverpayLoader } from './OverpayLoader'

const ROWS_SHOWN = 8

export function OverpayResult({
  tier,
  check,
}: {
  tier: GasFeesTier
  check: OverpayCheck
}) {
  switch (check.status) {
    case 'idle':
      return null
    case 'loading':
      return <OverpayLoader progress={check.progress} />
    case 'error':
      return (
        <p className="text-sm">
          We couldn’t read this address’s transactions from Blockscout. Try
          again in a minute.
        </p>
      )
    case 'notFound':
      return (
        <p className="text-sm">This ENS name doesn’t point to an address.</p>
      )
    case 'blockProducer':
      return (
        <p className="text-sm">
          This address has produced blocks. Its transactions in its own blocks
          pay the tip to itself, so we don’t count them as overtipping, as the
          yearly figure doesn’t.
        </p>
      )
    case 'checked':
      if (check.txs.length > 0) return <Checked tier={tier} result={check} />
      return (
        <p className="text-sm">
          {describeNoneCompared(check)} {describeSkipped(check.skipped)}
        </p>
      )
  }
}

function Checked({
  tier,
  result,
}: {
  tier: GasFeesTier
  result: CheckedOverpay
}) {
  const tierName = TIER_LABELS[tier].name.toLowerCase()
  const ourTip = `our estimated ${tierName} tip`
  const above = result.txs.filter((t) => t.aboveUsd > 0).length
  const oldest = result.txs.at(-1)?.timestamp ?? result.since
  const skipped = describeSkipped(result.skipped)
  return (
    <div className="flex flex-col gap-4">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="whitespace-nowrap font-bold text-3xl text-brand-deep tabular-nums tracking-tight">
          {formatUsd(result.aboveUsd)}
        </span>
        <span className="text-sm leading-snug">
          of {formatUsd(result.tipUsd)} in tips went above {ourTip} on {above}{' '}
          of {result.more ? 'the latest ' : ''}
          {result.txs.length} ordinary transactions, back to{' '}
          {formatDate(oldest)}.
        </span>
      </p>
      <div className="flex flex-col gap-1 text-secondary text-xs">
        <p>
          Each tip is held to {ourTip}: {TIER_LABELS[tier].promise}. Our
          estimate is read at the start of each hour, and a transaction is held
          to the higher reading of the two around it. One that had to land
          sooner, or near the front of its block, may have needed more.
        </p>
        {(result.more || skipped) && (
          <p>
            {result.more &&
              `Only the latest ${result.txs.length + countSkipped(result.skipped)} transactions are read; the address may have sent more in the year. `}
            {skipped}
          </p>
        )}
      </div>
      <ComparedTxs txs={result.txs} tierName={tierName} />
      <p className="text-secondary text-xs">
        Your browser reads the transactions from{' '}
        <CustomLink href="https://eth.blockscout.com">Blockscout</CustomLink>,
        which sees the address you check. Tips are what each paid above its
        block’s base fee.
      </p>
    </div>
  )
}

function ComparedTxs({
  txs,
  tierName,
}: {
  txs: ComparedTx[]
  tierName: string
}) {
  const [showAll, setShowAll] = useState(false)
  const rows = showAll ? txs : txs.slice(0, ROWS_SHOWN)
  return (
    <>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableHeaderRow>
              <TableHead>Date</TableHead>
              <TableHead>Transaction</TableHead>
              <TableHead align="right">Tipped</TableHead>
              <TableHead align="right" className="pl-4">
                Our {tierName} estimate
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
                  {formatGwei(tx.ourTipGwei)} gwei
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
      {txs.length > ROWS_SHOWN && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="self-start font-medium text-link text-sm underline"
        >
          {showAll ? 'Show fewer' : `Show all ${txs.length}`}
        </button>
      )}
    </>
  )
}

function describeNoneCompared(result: CheckedOverpay): string {
  const read = countSkipped(result.skipped)
  if (read === 0) {
    return `This address sent no transactions since ${formatDate(result.since)}.`
  }
  if (result.more) {
    return `None of this address’s latest ${read} transactions can be compared with our estimate; it may have sent more in the year.`
  }
  return 'None of this address’s transactions in the past year can be compared with our estimate.'
}

function countSkipped(skipped: TipComparison['skipped']): number {
  return skipped.highTip + skipped.forwarder + skipped.noEstimate
}

function describeSkipped({
  highTip,
  forwarder,
  noEstimate,
}: TipComparison['skipped']): string | undefined {
  const parts = [
    highTip > 0 &&
      `${highTip} tipping ${ORDINARY_BELOW_GWEI} gwei or more, which buys a place near the front of a block`,
    forwarder > 0 && `${forwarder} sent through a builder’s fee forwarder`,
    noEstimate > 0 && `${noEstimate} from hours we have no estimate for yet`,
  ].filter(Boolean)
  if (parts.length === 0) return undefined
  return `Left out: ${parts.join('; ')}.`
}
