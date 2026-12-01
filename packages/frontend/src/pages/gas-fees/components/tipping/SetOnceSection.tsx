import type { GasFeesTier, GasFeesWallet } from '@l2beat/database'
import { useState } from 'react'
import { CopyButton } from '~/components/CopyButton'
import type { BaseFeeAdvice } from '~/server/features/gas-fees/tipping/baseFeeSnapshot'
import type {
  SetOnceOption,
  SetOnceSpeed,
  SetOnceTips,
} from '~/server/features/gas-fees/tipping/toSetOnceTips'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import {
  formatDate,
  formatGwei,
  formatPeriod,
  formatUsd,
} from '../../utils/format'
import { Eyebrow } from '../Eyebrow'
import type { LiveTips } from './useLiveTips'

const SPEEDS: Record<
  SetOnceSpeed,
  { name: string; lands: string; tier: GasFeesTier }
> = {
  nextBlock: { name: 'Next block', lands: 'in the next block', tier: 'fast' },
  twoBlocks: {
    name: 'Within 2 blocks',
    lands: 'within 24 seconds',
    tier: 'medium',
  },
  minute: { name: 'Within a minute', lands: 'within a minute', tier: 'slow' },
}

/** Each wallet's name for the option on a tier, as its fee screen shows it */
const WALLET_OPTIONS: Record<GasFeesWallet, Record<GasFeesTier, string>> = {
  MetaMask: { slow: 'Low', medium: 'Market', fast: 'Aggressive' },
  Rabby: { slow: 'Slow', medium: 'Normal', fast: 'Fast' },
  Ambire: { slow: 'Slow', medium: 'Medium', fast: 'Fast' },
}

export function SetOnceSection({
  setOnce,
  baseFee,
  live,
  walletIcons,
}: {
  setOnce: SetOnceTips | undefined
  baseFee: BaseFeeAdvice
  live: LiveTips
  walletIcons: Record<GasFeesWallet, string>
}) {
  const [selected, setSelected] = useState<SetOnceSpeed>('nextBlock')
  if (!setOnce) {
    return (
      <section className="flex flex-col gap-2 border-divider border-t pt-6">
        <Eyebrow>Set it once</Eyebrow>
        <p className="text-secondary text-sm">
          No complete days of mempool data in the past 90 days.
        </p>
      </section>
    )
  }
  const option =
    setOnce.options.find((o) => o.speed === selected) ?? setOnce.options[0]
  return (
    <section className="flex flex-col gap-4 border-divider border-t pt-6">
      <div className="flex flex-col gap-2">
        <Eyebrow infoLabel="About set-once tips" info={<RuleInfo />}>
          Set it once{DOT_SEPARATOR}
          {formatPeriod(setOnce.period)}
        </Eyebrow>
        <h3 className="font-bold text-xl leading-tight md:text-2xl">
          Or save one tip in your wallet and leave it
        </h3>
        <p className="text-paragraph-15">
          You always pay the base fee the block asks, never your max, so a fixed
          tip with a high max base fee stays safe as fees move. When demand
          spikes, a low tip can wait: use your wallet’s Speed up.{' '}
          <span className="text-secondary">
            Shares are what transactions tipping 1× to 1.26× as much got. They
            would have held; they may not hold next week.
          </span>
        </p>
      </div>
      <div
        role="radiogroup"
        aria-label="Speed to set"
        className="grid grid-cols-1 gap-3 md:grid-cols-3"
      >
        {setOnce.options.map((o) => (
          <OptionCard
            key={o.speed}
            option={o}
            selected={o.speed === selected}
            onSelect={() => setSelected(o.speed)}
            live={live}
            walletIcons={walletIcons}
          />
        ))}
      </div>
      <MaxBaseFee baseFee={baseFee} />
      {option?.tipGwei !== undefined && (
        <WalletSteps
          tipGwei={option.tipGwei}
          maxBaseFeeGwei={baseFee.maxBaseFeeGwei}
          walletIcons={walletIcons}
        />
      )}
    </section>
  )
}

function OptionCard({
  option,
  selected,
  onSelect,
  live,
  walletIcons,
}: {
  option: SetOnceOption
  selected: boolean
  onSelect: () => void
  live: LiveTips
  walletIcons: Record<GasFeesWallet, string>
}) {
  const speed = SPEEDS[option.speed]
  const { tipGwei, worstDay } = option
  const longest = option.windows.at(-1)
  return (
    // A div, not a button: the copy button sits inside
    <div
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
      className={cn(
        'flex cursor-pointer flex-col gap-3 rounded-lg border-2 p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand',
        selected ? 'border-brand' : 'border-divider hover:border-secondary',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <Eyebrow>{speed.name}</Eyebrow>
        <span className="text-2xs text-secondary">
          {Math.round(option.windowShare * 100)}% each window{DOT_SEPARATOR}
          {Math.round(option.worstDayShare * 100)}% worst day
        </span>
      </div>
      {tipGwei === undefined ? (
        <p className="font-bold text-sm">
          No round tip up to 2 gwei held this.{' '}
          <span className="font-normal text-secondary">
            Below, how 2 gwei did. Use your wallet’s market option.
          </span>
        </p>
      ) : (
        <div className="flex flex-col">
          <span className="text-2xs text-secondary">Priority fee</span>
          <span className="flex items-baseline gap-1.5">
            <span className="font-bold text-3xl tabular-nums tracking-tight">
              {formatGwei(tipGwei)}
            </span>
            <span className="font-medium text-sm">gwei</span>
            <CopyButton
              toCopy={formatGwei(tipGwei)}
              copyText="Copy priority fee"
              className="self-center p-1 text-secondary"
              iconClassName="size-3.5"
            />
          </span>
          {longest && (
            <span className="text-sm">
              Would have landed {speed.lands} for{' '}
              <strong className="font-bold">{formatRate(longest.share)}</strong>{' '}
              of transactions
            </span>
          )}
        </div>
      )}
      <table className="w-full text-left text-xs tabular-nums">
        <thead>
          <tr className="text-2xs uppercase">
            {option.windows.map((w) => (
              <th key={w.days} className="pr-2 font-semibold">
                {w.days}D
              </th>
            ))}
            <th className="font-semibold">Worst day</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            {option.windows.map((w) => (
              <td key={w.days} className="pr-2">
                {formatRate(w.share)}
              </td>
            ))}
            <td>
              {worstDay ? (
                <>
                  {formatRate(worstDay.share)}
                  <span className="text-secondary">
                    {' '}
                    {formatDate(worstDay.timestamp)}
                  </span>
                </>
              ) : (
                '–'
              )}
            </td>
          </tr>
        </tbody>
      </table>
      <p className="text-2xs text-secondary">
        Over 90 days: next block {formatRate(option.shares.nextBlock)}
        {DOT_SEPARATOR}24 s {formatRate(option.shares.twoBlocks)}
        {DOT_SEPARATOR}1 min {formatRate(option.shares.minute)}
      </p>
      {tipGwei !== undefined && (
        <Savings
          tipGwei={tipGwei}
          tier={speed.tier}
          live={live}
          walletIcons={walletIcons}
        />
      )}
    </div>
  )
}

/** Against what wallets suggest right now: we keep no history of their suggestions */
function Savings({
  tipGwei,
  tier,
  live,
  walletIcons,
}: {
  tipGwei: number
  tier: GasFeesTier
  live: LiveTips
  walletIcons: Record<GasFeesWallet, string>
}) {
  if (live.status !== 'live') return null
  const { usdPerGwei } = live.estimate
  const wallets = live.wallets.filter((w) => w.tier === tier)
  if (wallets.length === 0) return null
  return (
    <div className="flex flex-col gap-1 border-divider border-t pt-2">
      <span className="text-2xs text-secondary">
        Per ERC-20 transfer, against wallets right now
      </span>
      <ul className="flex flex-col gap-0.5 text-xs">
        {wallets.map((w) => {
          const usd = (w.tipGwei - tipGwei) * usdPerGwei
          return (
            <li key={w.wallet} className="flex items-center gap-1.5">
              <img src={walletIcons[w.wallet]} alt="" className="size-3.5" />
              <span>
                {w.wallet} {WALLET_OPTIONS[w.wallet][tier]}
              </span>
              <span className="ml-auto tabular-nums">
                {Math.abs(usd) < 0.00005 ? (
                  'about the same'
                ) : usd > 0 ? (
                  <>
                    <span className="font-bold">{formatUsd(usd)}</span> less
                  </>
                ) : (
                  <span className="text-secondary">{formatUsd(-usd)} more</span>
                )}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function MaxBaseFee({ baseFee }: { baseFee: BaseFeeAdvice }) {
  const { maxBaseFeeGwei, ...s } = baseFee
  const twenty = s.above.find((a) => a.gwei === 20)
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-2 rounded-lg bg-surface-secondary p-3 md:grid-cols-[auto_minmax(0,1fr)]">
      <div className="flex flex-col">
        <span className="text-2xs text-secondary">Max base fee</span>
        <span className="flex items-baseline gap-1.5">
          <span className="font-bold text-3xl tabular-nums tracking-tight">
            {maxBaseFeeGwei}
          </span>
          <span className="font-medium text-sm">gwei</span>
          <CopyButton
            toCopy={String(maxBaseFeeGwei)}
            copyText="Copy max base fee"
            className="self-center p-1 text-secondary"
            iconClassName="size-3.5"
          />
        </span>
      </div>
      <div className="flex flex-col gap-1 text-sm">
        <p>
          A cap, not a price: you pay the block’s base fee, a median of{' '}
          {formatGwei(s.medianGwei)} gwei. Too low a cap is what stalls a
          transaction. In the {s.days} days to {formatDate(s.asOf)} the base fee
          peaked at {formatGwei(s.maxGwei)} gwei on {formatDate(s.maxDay)}, so
          at {maxBaseFeeGwei} nothing would have waited.
          {twenty && (
            <>
              {' '}
              At 20 gwei, a transaction would have waited in{' '}
              {formatRate(twenty.blocks / s.blocks)} of blocks, up to{' '}
              {twenty.longestMinutes} minutes in a row.
            </>
          )}
        </p>
        <p className="text-2xs text-secondary">
          Read once on {formatDate(s.asOf)}, not yet updated daily.
        </p>
      </div>
    </div>
  )
}

function WalletSteps({
  tipGwei,
  maxBaseFeeGwei,
  walletIcons,
}: {
  tipGwei: number
  maxBaseFeeGwei: number
  walletIcons: Record<GasFeesWallet, string>
}) {
  const tip = formatGwei(tipGwei)
  // Rabby and Ambire take a max fee, not a max base fee: the cap plus the tip
  const maxFee = String(Number((maxBaseFeeGwei + tipGwei).toFixed(6)))
  const steps: {
    wallet: GasFeesWallet
    kind: string
    path: React.ReactNode
    note: string
  }[] = [
    {
      wallet: 'MetaMask',
      kind: 'Saved as your default',
      path: (
        <>
          Network fee ✎ → Advanced → Max base fee <V>{maxBaseFeeGwei}</V>,
          Priority fee <V>{tip}</V> → Save
        </>
      ),
      note: 'Kept for this account on Ethereum until you pick another option, such as Market. Do it once per account.',
    },
    {
      wallet: 'Rabby',
      kind: 'Per transaction',
      path: (
        <>
          Gas → Custom → Gas Price <V>{maxFee}</V>, Max Priority Fee{' '}
          <V>{tip}</V>
        </>
      ),
      note: 'Rabby keeps a custom value for an hour, then goes back to your last option.',
    },
    {
      wallet: 'Ambire',
      kind: 'Per transaction',
      path: (
        <>
          Network fee → Custom → Max fee per gas <V>{maxFee}</V>, Max priority
          fee <V>{tip}</V> → Save
        </>
      ),
      note: 'Only when the fee is paid in ETH. Ambire saves the speed you pick, not custom values.',
    },
  ]
  return (
    <div className="flex flex-col gap-2">
      <Eyebrow>How to set it</Eyebrow>
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {steps.map((s) => (
          <li key={s.wallet} className="flex flex-col gap-1 text-sm">
            <span className="flex items-center gap-1.5 font-bold">
              <img src={walletIcons[s.wallet]} alt="" className="size-4" />
              {s.wallet}
              <span className="font-semibold text-2xs text-brand-deep uppercase tracking-wider">
                {s.kind}
              </span>
            </span>
            <span>{s.path}</span>
            <span className="text-2xs text-secondary">{s.note}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** A value to type into a wallet */
function V({ children }: { children: React.ReactNode }) {
  return <strong className="font-bold tabular-nums">{children} gwei</strong>
}

function RuleInfo() {
  return (
    <>
      Each speed takes the cheapest of 0.01, 0.02, 0.03, 0.05, 0.1, 0.2, 0.3,
      0.5, 1 and 2 gwei that kept its share over the last 7, 30 and 90 days and
      on its worst day, recomputed daily from Flashbots mempool data. Within 2
      blocks counts blocks timestamped within 24 seconds of a transaction being
      seen. The mempool data starts at 0.01 gwei, so nothing lower is tested.
    </>
  )
}

/** One decimal, as a share like 96.6% vs 97.4% is the difference that matters here */
function formatRate(share: number): string {
  const percent = share * 100
  if (percent > 99.9 && percent < 100) return '>99.9%'
  if (percent > 0 && percent < 1) return `${Number(percent.toPrecision(2))}%`
  return `${percent.toFixed(1)}%`
}
