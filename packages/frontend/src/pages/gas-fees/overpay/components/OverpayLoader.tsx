import { cn } from '~/utils/cn'
import { MAX_TXS, TXS_PER_PAGE } from '../limits'
import type { OverpayProgress } from '../useOverpayCheck'
import { ORDINARY_BELOW_GWEI } from '../utils/compareTips'

/** Bars from this tip, gwei, up to where ordinary tips end, on a log scale */
const LOWEST_GWEI = 0.001
const HIGHEST_GWEI = ORDINARY_BELOW_GWEI

/**
 * A check in progress: one bar per transaction's tip as its page arrives,
 * newest on the right, so the strip fills back in time
 */
export function OverpayLoader({ progress }: { progress: OverpayProgress }) {
  const txs = progress.stage === 'resolving' ? [] : progress.txs
  return (
    <div className="flex flex-col gap-3" role="status" aria-live="polite">
      <p className="text-sm">
        <ProgressText progress={progress} />
      </p>
      <div aria-hidden className="flex h-24 items-end gap-[2px]">
        {Array.from({ length: MAX_TXS }, (_, slot) => {
          const tx = txs[MAX_TXS - 1 - slot]
          // Every other slot on phones, so a bar stays wider than a hairline
          const phoneHidden = slot % 2 === 1 && 'max-sm:hidden'
          if (!tx) {
            return (
              <span
                key={`slot-${slot}`}
                className={cn(
                  'h-[3px] min-w-0 flex-1 rounded-full bg-brand/40 motion-safe:animate-tip-slot-wait',
                  phoneHidden,
                )}
                // A wave running right to left, the way the strip fills
                style={{ animationDelay: `${-((MAX_TXS - slot) % 40) * 40}ms` }}
              />
            )
          }
          return (
            <span
              key={`bar-${slot}`}
              className={cn(
                'min-w-0 flex-1 origin-bottom rounded-t-[1px] bg-brand motion-safe:animate-tip-bar-grow',
                phoneHidden,
              )}
              style={{
                height: `${barHeight(tx.tipGwei)}%`,
                // Each page's bars rise right to left, in the order they were sent
                animationDelay: `${((MAX_TXS - 1 - slot) % TXS_PER_PAGE) * 6}ms`,
              }}
            />
          )
        })}
      </div>
      <p className="text-secondary text-xs">
        Each bar is one transaction’s tip, taller for a higher tip, newest on
        the right.
      </p>
    </div>
  )
}

function ProgressText({ progress }: { progress: OverpayProgress }) {
  switch (progress.stage) {
    case 'resolving':
      return <>Finding the address for {progress.name}…</>
    case 'reading':
      return (
        <>
          Reading transactions from Blockscout:{' '}
          <span className="font-bold text-brand-deep tabular-nums">
            {progress.txs.length}
          </span>{' '}
          so far…
        </>
      )
    case 'comparing':
      return (
        <>
          Comparing{' '}
          <span className="font-bold text-brand-deep tabular-nums">
            {progress.txs.length}
          </span>{' '}
          tips with ours at the time…
        </>
      )
  }
}

function barHeight(tipGwei: number): number {
  const clamped = Math.min(Math.max(tipGwei, LOWEST_GWEI), HIGHEST_GWEI)
  const share =
    Math.log(clamped / LOWEST_GWEI) / Math.log(HIGHEST_GWEI / LOWEST_GWEI)
  return 6 + share * 94
}
