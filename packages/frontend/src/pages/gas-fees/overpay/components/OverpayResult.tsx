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
import { formatGwei, formatUsd } from '~/utils/formatFee'
import { TIER_LABELS } from '../../components/tipping/tiers'
import { formatDate } from '../../utils/format'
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
    case 'checked':
      if (check.txs.length > 0) return <Checked tier={tier} result={check} />
      return <p className="text-sm">{describeOutcome(check, tier)}</p>
    default:
      return <p className="text-sm">{describeOutcome(check, tier)}</p>
  }
}

const ERRORS = {
  blockscout: 'We couldn’t read this address’s transactions from Blockscout.',
  gweiName: 'We couldn’t look this .gwei name up.',
  estimates: 'We couldn’t load our estimates to compare the transactions with.',
}

/**
 * How a check ended, in a sentence or two: what the page shows when there is
 * no table to show, and what a screen reader hears when there is one.
 * Undefined while there is no outcome yet.
 */
export function describeOutcome(
  check: OverpayCheck,
  tier: GasFeesTier,
): string | undefined {
  switch (check.status) {
    case 'idle':
    case 'loading':
      return undefined
    case 'error':
      return `${ERRORS[check.source]} Try again in a minute.`
    case 'notFound':
      return 'This name doesn’t point to an address.'
    case 'blockProducer':
      return 'This address produces blocks too often for a check. Its transactions in its own blocks pay the tip to itself, and there are more of those blocks than one check reads, so it shows no figure for the address.'
    case 'checked':
      if (check.txs.length > 0) {
        return `${formatUsd(check.aboveUsd)} above ${describeOurTip(tier)}, of ${formatUsd(check.tipUsd)} in tips.`
      }
      return [describeNoneCompared(check), describeSkipped(check.skipped)]
        .filter(Boolean)
        .join(' ')
  }
}

function describeOurTip(tier: GasFeesTier): string {
  return `our estimated ${TIER_LABELS[tier].name.toLowerCase()} tip`
}

function Checked({
  tier,
  result,
}: {
  tier: GasFeesTier
  result: CheckedOverpay
}) {
  const tierName = TIER_LABELS[tier].name.toLowerCase()
  const ourTip = describeOurTip(tier)
  const above = result.txs.filter((t) => t.aboveUsd > 0).length
  const oldest = result.txs.at(-1)?.timestamp ?? result.since
  const skipped = describeSkipped(result.skipped)
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="flex flex-wrap items-baseline gap-x-3">
          <span className="whitespace-nowrap font-bold text-3xl text-brand-deep tabular-nums tracking-tight">
            {formatUsd(result.aboveUsd)}
          </span>
          <span className="font-bold text-lg leading-snug">above {ourTip}</span>
        </p>
        <p className="text-sm leading-snug">
          Of {formatUsd(result.tipUsd)} in tips, on {above} of{' '}
          {result.more ? 'the latest ' : ''}
          {result.txs.length} ordinary{' '}
          {result.txs.length === 1 ? 'transaction' : 'transactions'}, back to{' '}
          {formatDate(oldest)}.
        </p>
      </div>
      <ComparedTxs txs={result.txs} tierName={tierName} />
      <div className="flex flex-col gap-1 border-divider border-t pt-4 text-secondary text-xs">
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
        <p>
          Your browser reads the transactions from{' '}
          <CustomLink href="https://eth.blockscout.com">Blockscout</CustomLink>,
          which sees the address you check. Our server doesn’t: it gets only the
          hours to look up our estimates for. Tips are what each paid above its
          block’s base fee.
        </p>
      </div>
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
              <TableCell>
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
  return (
    skipped.highTip + skipped.forwarder + skipped.ownBlock + skipped.noEstimate
  )
}

function describeSkipped({
  highTip,
  forwarder,
  ownBlock,
  noEstimate,
}: TipComparison['skipped']): string | undefined {
  const parts = [
    highTip > 0 &&
      `${highTip} tipping ${ORDINARY_BELOW_GWEI} gwei or more, which buys a place near the front of a block`,
    forwarder > 0 && `${forwarder} sent through a builder’s fee forwarder`,
    ownBlock > 0 &&
      `${ownBlock} in blocks the address produced itself, where the tip came back to it`,
    noEstimate > 0 && `${noEstimate} from hours we have no estimate for yet`,
  ].filter(Boolean)
  if (parts.length === 0) return undefined
  return `Left out: ${parts.join('; ')}.`
}
