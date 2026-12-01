import type { GasFeesTier, GasFeesWallet } from '@l2beat/database'
import { GAS_FEES_TIERS } from '@l2beat/shared-pure'
import { useState } from 'react'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { SortingArrows } from '~/components/table/sorting/SortingArrows'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableHeaderRow,
  TableRow,
} from '~/components/table/Table'
import type {
  GasFeesWalletScores,
  GasFeesWalletTierScore,
} from '~/server/features/gas-fees/tipping/getGasFeesWalletScores'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { formatDate, formatRatio, formatShare } from '../../utils/format'
import { type LogScale, logPercent, logScaleOf } from '../../utils/logScale'
import { Eyebrow } from '../Eyebrow'
import { TIER_LABELS } from '../tipping/tiers'
import {
  SKIPPED_WALLETS,
  WALLET_SOURCES,
  type WalletSource,
} from './walletSources'

/** Below this share of reads under our tip, a wallet's option is not flagged: a few low reads are noise */
const BELOW_FLAG_SHARE = 0.05

export function WalletScorecardCard({
  scores,
  walletIcons,
}: {
  scores: GasFeesWalletScores
  walletIcons: Record<GasFeesWallet, string>
}) {
  const [sortTier, setSortTier] = useState<GasFeesTier>('fast')
  const [desc, setDesc] = useState(false)
  const sorted = [...scores.wallets].sort((a, b) => {
    const left = a.tiers[sortTier]?.medianMultiple ?? Number.POSITIVE_INFINITY
    const right = b.tiers[sortTier]?.medianMultiple ?? Number.POSITIVE_INFINITY
    return desc ? right - left : left - right
  })
  // Each tier its own decades: slow multiples run to 100,000×, which would flatten fast's
  const scales = Object.fromEntries(
    GAS_FEES_TIERS.map((tier) => [
      tier,
      logScaleOf([
        1,
        ...scores.wallets.flatMap((w) => {
          const score = w.tiers[tier]
          return score ? [score.p10Multiple, score.p90Multiple] : []
        }),
      ]),
    ]),
  ) as Record<GasFeesTier, LogScale>
  const fast = scores.wallets
    .map((w) => w.tiers.fast?.medianMultiple)
    .filter((m) => m !== undefined)
  const days = Math.max(1, Math.round((scores.to - scores.from) / 86_400))

  const sortHead = (tier: GasFeesTier) => (
    <SortingArrows
      direction={sortTier === tier ? (desc ? 'desc' : 'asc') : false}
      nextDirection={sortTier === tier && !desc ? 'desc' : 'asc'}
      onClick={() => {
        setDesc(sortTier === tier ? !desc : false)
        setSortTier(tier)
      }}
    >
      {TIER_LABELS[tier].name}
    </SortingArrows>
  )

  return (
    <PrimaryCard id="wallet-scorecard" className="flex flex-col gap-4">
      <Eyebrow>
        Wallet scorecard{DOT_SEPARATOR}Ethereum L1{DOT_SEPARATOR}
        {days >= 30 ? 'last 30 days' : `${days} days of reads`}
      </Eyebrow>
      {fast.length > 0 && (
        <h2 className="font-bold text-2xl leading-tight md:text-3xl">
          Wallets’ fast options suggested{' '}
          <span className="text-brand-deep">
            {formatSpread(Math.min(...fast), Math.max(...fast))}
          </span>{' '}
          our estimated tip, in a typical read.
        </h2>
      )}
      <p className="text-paragraph-15">
        Every 5 minutes we read what each wallet suggests and divide it by our
        estimated tip for the same tier at that moment. 1× is our estimate: 95%
        of transactions tipping it landed within the tier’s time. Above it, you
        pay more for the last few percent of speed. Below it, you may wait
        longer than the tier’s time.
      </p>
      <Table
        header={
          <TableHeader>
            <TableHeaderRow>
              <TableHead>Wallet</TableHead>
              {GAS_FEES_TIERS.map((tier) => (
                <TableHead
                  key={tier}
                  className="min-w-[170px] pl-4"
                  tooltip={`Median read over our ${TIER_LABELS[tier].name.toLowerCase()} tip (${TIER_LABELS[tier].promise}). The bar spans the 10th to 90th percentile read; the line is 1×.`}
                >
                  {sortHead(tier)}
                </TableHead>
              ))}
              <TableHead className="pl-4">Source</TableHead>
            </TableHeaderRow>
          </TableHeader>
        }
      >
        <TableBody>
          {sorted.map(({ wallet, tiers }) => {
            const source = WALLET_SOURCES[wallet]
            return (
              <TableRow
                key={wallet}
                highlightId={undefined}
                className="hover:bg-surface-secondary"
              >
                <TableCell>
                  <span className="flex items-center gap-2 font-bold">
                    <img src={walletIcons[wallet]} alt="" className="size-5" />
                    {wallet}
                  </span>
                </TableCell>
                {GAS_FEES_TIERS.map((tier) => {
                  const score = tiers[tier]
                  return (
                    <TableCell key={tier} className="pl-4 align-top">
                      <TierScore
                        score={score}
                        option={score && source.options[score.option]}
                        scale={scales[tier]}
                      />
                    </TableCell>
                  )
                })}
                <TableCell className="pl-4 align-top">
                  <a
                    href={source.url}
                    className="font-medium text-link text-sm underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {source.label}
                  </a>
                  <span className="block text-2xs text-secondary">
                    {source.kind === 'api' ? 'Polled' : 'Reimplemented'}
                    {DOT_SEPARATOR}checked {source.asOf}
                  </span>
                  {source.caveat && (
                    <span className="block max-w-[220px] whitespace-normal text-2xs text-secondary">
                      {source.caveat}
                    </span>
                  )}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      <div className="flex flex-col gap-1 text-secondary text-xs">
        <p>
          {formatDate(scores.from)} to {formatDate(scores.to)}. A wallet’s
          options are its own and make their own promises: each is shown beside
          the tier closest to it, which is not a claim that they match.
        </p>
        {SKIPPED_WALLETS.length > 0 && (
          <p>
            Not scored, as we can’t check their number:{' '}
            {SKIPPED_WALLETS.map((s, i) => (
              <span key={s.wallet}>
                {i > 0 && '; '}
                <span className="font-medium text-primary">{s.wallet}</span> (
                {s.reason})
              </span>
            ))}
            .
          </p>
        )}
        <p>
          A wallet that thinks its number is read wrong can{' '}
          <a
            href="https://github.com/l2beat/l2beat/issues"
            className="text-link underline"
            target="_blank"
            rel="noreferrer"
          >
            open an issue
          </a>
          .
        </p>
      </div>
    </PrimaryCard>
  )
}

function TierScore({
  score,
  option,
  scale,
}: {
  score: GasFeesWalletTierScore | undefined
  option: WalletSource['options'][string] | undefined
  scale: LogScale
}) {
  if (!score) return <span className="text-secondary">–</span>
  const below = score.belowShare >= BELOW_FLAG_SHARE
  return (
    <div className="flex flex-col gap-1">
      <span className="flex items-baseline gap-1.5">
        <span className="font-bold text-lg tabular-nums leading-none">
          {formatMultiple(score.medianMultiple)}
        </span>
        <span className="text-2xs">{option?.name ?? score.option}</span>
      </span>
      {option?.promise && (
        <span className="text-2xs text-secondary">
          Promises: {option.promise}
        </span>
      )}
      <RangeBar score={score} scale={scale} />
      <span className="text-2xs text-secondary tabular-nums">
        {formatMultiple(score.p10Multiple)} to{' '}
        {formatMultiple(score.p90Multiple)}
      </span>
      {below && (
        <span className="text-2xs text-warning">
          Below ours in {formatShare(score.belowShare)} of reads
        </span>
      )}
    </div>
  )
}

/** 10th to 90th percentile read on its tier's log scale, with 1× marked */
function RangeBar({
  score,
  scale,
}: {
  score: GasFeesWalletTierScore
  scale: LogScale
}) {
  const from = logPercent(scale, score.p10Multiple)
  const to = logPercent(scale, score.p90Multiple)
  return (
    <span className="relative block h-2 w-full max-w-[160px] rounded-full bg-surface-tertiary">
      <span
        className="absolute inset-y-0 rounded-full bg-brand/40"
        style={{ left: from, width: `calc(${to} - ${from})` }}
      />
      <span
        className="-translate-x-1/2 absolute top-0 size-2 rounded-full bg-brand"
        style={{ left: logPercent(scale, score.medianMultiple) }}
      />
      <span
        className="-top-0.5 -bottom-0.5 absolute w-px bg-primary"
        style={{ left: logPercent(scale, 1) }}
      />
    </span>
  )
}

/** "0.42×" below 1, where one decimal would round a real gap away */
function formatMultiple(value: number) {
  return value < 1 ? `${Number(value.toPrecision(2))}×` : formatRatio(value)
}

function formatSpread(least: number, most: number) {
  return least === most
    ? formatMultiple(most)
    : `${formatMultiple(least).replace('×', '')} to ${formatMultiple(most)}`
}
