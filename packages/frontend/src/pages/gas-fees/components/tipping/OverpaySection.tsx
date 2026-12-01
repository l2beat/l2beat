import {
  GAS_FEES_TIERS,
  GAS_FEES_TIP_BANDS,
  type GasFeesTier,
  UnixTime,
} from '@l2beat/shared-pure'
import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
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
import { useQueryParam } from '~/hooks/useQueryParam'
import { useTRPC } from '~/trpc/React'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { formatDate, formatGwei, formatUsd } from '../../utils/format'
import {
  compareTips,
  hoursToRead,
  type TipComparison,
} from '../../utils/overpay/compareTips'
import {
  ADDRESS,
  readSentTxs,
  resolveAddress,
  type SentTxs,
} from '../../utils/overpay/readSentTxs'
import { Eyebrow } from '../Eyebrow'
import { TIER_LABELS } from './tiers'

/** An ENS name: labels and dots, ending in a top-level name */
const ENS_NAME = /^[^\s.]+(\.[^\s.]+)+$/
/** The same year as the page's yearly figure */
const LOOKBACK_SECONDS = 365 * UnixTime.DAY
const STALE_MS = 5 * 60_000
const ROWS_SHOWN = 8
const METAMASK_GUIDE =
  'https://support.metamask.com/transactions-and-gas/gas-fees/how-to-customize-gas-settings/'

/** One address's past year of tips against our tip for a tier at the time */
export function OverpaySection({
  liveTips,
}: {
  /** Our tips now, when the live read has them */
  liveTips: Record<GasFeesTier, number> | undefined
}) {
  const trpc = useTRPC()
  // In the URL, so a check can be shared
  const [addressParam, setAddressParam] = useQueryParam('address', '', {
    replaceState: true,
  })
  const [tierParam, setTierParam] = useQueryParam('tier', 'fast', {
    replaceState: true,
  })
  const checked = isAddressInput(addressParam) ? addressParam : undefined
  const tier = toTier(tierParam)
  const [draft, setDraft] = useState(addressParam)
  const invalid = draft.trim() !== '' && !isAddressInput(draft.trim())
  const txsQuery = useQuery({
    queryKey: ['gas-fees-overpay-txs', checked?.toLowerCase()],
    queryFn: () => readOverpayTxs(checked ?? ''),
    enabled: checked !== undefined,
    staleTime: STALE_MS,
    retry: false,
  })
  const read = txsQuery.data
  const hours =
    read?.status === 'read' && !read.sent.isBlockProducer
      ? hoursToRead(read.sent.txs)
      : []
  const hourlyQuery = useQuery({
    ...trpc.gasFees.overpayHourlyTips.queryOptions({ hours }),
    enabled: hours.length > 0,
    staleTime: STALE_MS,
    retry: false,
  })
  const result = useMemo(
    () => toOverpay(read, hours.length > 0 ? hourlyQuery.data : [], tier),
    [read, hours.length, hourlyQuery.data, tier],
  )
  const isFetching = txsQuery.isFetching || hourlyQuery.isFetching

  return (
    <section className="flex flex-col gap-4 border-divider border-t pt-6">
      <div className="flex flex-col gap-1">
        <Eyebrow>Your overtipping</Eyebrow>
        <p className="text-sm">
          Paste an Ethereum address or ENS name to see what its transactions
          tipped above our estimated tip at the time.
        </p>
      </div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          const value = draft.trim()
          if (isAddressInput(value)) setAddressParam(value)
        }}
      >
        <input
          aria-label="Ethereum address or ENS name"
          aria-invalid={invalid}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="0x… or name.eth"
          spellCheck={false}
          autoComplete="off"
          className={cn(
            'h-10 min-w-0 flex-1 rounded-lg border border-divider bg-surface-primary px-3 font-mono text-primary text-sm outline-none placeholder:text-secondary focus:border-brand',
            invalid && 'border-negative focus:border-negative',
          )}
        />
        <button
          type="submit"
          disabled={!isAddressInput(draft.trim()) || isFetching}
          className="h-10 rounded-lg bg-brand px-5 font-bold text-sm text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isFetching ? 'Checking…' : 'Check'}
        </button>
      </form>
      {invalid && (
        <p className="text-negative text-sm">
          An address is 0x and 40 hex characters; a name is like vitalik.eth.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="font-medium text-sm">Compare with our</span>
        <RadioGroup
          name="gasFeesOverpayTier"
          value={tier}
          onValueChange={(value) => setTierParam(value)}
        >
          {GAS_FEES_TIERS.map((t) => (
            <RadioGroupItem key={t} value={t}>
              {TIER_LABELS[t].name}
            </RadioGroupItem>
          ))}
        </RadioGroup>
        <span className="text-secondary text-sm">
          {TIER_LABELS[tier].promise}
        </span>
      </div>
      {checked !== undefined && (
        <OverpayResult
          tier={tier}
          isLoading={!result && isFetching}
          isError={txsQuery.isError || hourlyQuery.isError}
          result={result}
          liveTipGwei={liveTips?.[tier]}
        />
      )}
    </section>
  )
}

function OverpayResult({
  tier,
  isLoading,
  isError,
  result,
  liveTipGwei,
}: {
  tier: GasFeesTier
  isLoading: boolean
  isError: boolean
  result: AddressOverpay | undefined
  liveTipGwei: number | undefined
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
  if (result.status === 'notFound') {
    return <p className="text-sm">This ENS name doesn’t point to an address.</p>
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
  return <Checked tier={tier} result={result} liveTipGwei={liveTipGwei} />
}

function Checked({
  tier,
  result,
  liveTipGwei,
}: {
  tier: GasFeesTier
  result: Extract<AddressOverpay, { status: 'checked' }>
  liveTipGwei: number | undefined
}) {
  const tierName = TIER_LABELS[tier].name.toLowerCase()
  const ourTip = `our ${tierName} tip`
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
                Our {tierName} tip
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
      {result.txs.length > ROWS_SHOWN && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="self-start font-medium text-link text-sm underline"
        >
          {showAll ? 'Show fewer' : `Show all ${result.txs.length}`}
        </button>
      )}
      <LowerTip tierName={tierName} liveTipGwei={liveTipGwei} />
      <p className="text-secondary text-xs">
        Your browser reads the transactions from{' '}
        <CustomLink href="https://eth.blockscout.com">Blockscout</CustomLink>,
        which sees the address you check. Tips are what each paid above its
        block’s base fee.
      </p>
    </div>
  )
}

function LowerTip({
  tierName,
  liveTipGwei,
}: {
  tierName: string
  liveTipGwei: number | undefined
}) {
  return (
    <div className="flex flex-col gap-1 rounded-lg bg-surface-secondary p-4 text-sm">
      <span className="font-bold">Setting a lower tip</span>
      <p>
        {liveTipGwei !== undefined
          ? `Our ${tierName} tip right now is ${formatGwei(liveTipGwei)} gwei. `
          : ''}
        In your wallet’s advanced or custom fee settings, set the priority fee
        to it before you confirm. In MetaMask, that’s{' '}
        <CustomLink href={METAMASK_GUIDE}>custom gas settings</CustomLink>.
        Other wallets name it differently.
      </p>
    </div>
  )
}

type AddressOverpay =
  | ({
      status: 'checked'
      /** The year the check covers, unix seconds */
      since: number
      /** Sent transactions read, ordinary or not */
      sentCount: number
      /** The address sent more in the year than one check reads */
      more: boolean
    } & TipComparison)
  /** Its transactions in its own blocks pay itself, so their tips aren't overpaid */
  | { status: 'blockProducer' }
  | { status: 'notFound' }

type OverpayTxs =
  | { status: 'read'; since: number; sent: SentTxs }
  | { status: 'notFound' }

async function readOverpayTxs(input: string): Promise<OverpayTxs> {
  const address = await resolveAddress(input)
  if (!address) return { status: 'notFound' }
  const since = UnixTime.now() - LOOKBACK_SECONDS
  return { status: 'read', since, sent: await readSentTxs(address, since) }
}

function toOverpay(
  read: OverpayTxs | undefined,
  hourly: Parameters<typeof compareTips>[1] | undefined,
  tier: GasFeesTier,
): AddressOverpay | undefined {
  if (!read) return undefined
  if (read.status === 'notFound') return read
  if (read.sent.isBlockProducer) return { status: 'blockProducer' }
  if (!hourly) return undefined
  return {
    status: 'checked',
    since: read.since,
    sentCount: read.sent.txs.length,
    more: read.sent.more,
    ...compareTips(read.sent.txs, hourly, tier),
  }
}

function isAddressInput(value: string) {
  return ADDRESS.test(value) || ENS_NAME.test(value)
}

function toTier(value: string): GasFeesTier {
  return GAS_FEES_TIERS.find((t) => t === value) ?? 'fast'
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
