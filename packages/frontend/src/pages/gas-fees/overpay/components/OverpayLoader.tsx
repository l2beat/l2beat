import { cn } from '~/utils/cn'
import { MAX_TXS, TXS_PER_PAGE } from '../limits'
import type { OverpayProgress } from '../useOverpayCheck'
import { ORDINARY_BELOW_GWEI } from '../utils/compareTips'

/** Bars from this tip, gwei, up to where ordinary tips end, on a log scale */
const LOWEST_GWEI = 0.001
const HIGHEST_GWEI = ORDINARY_BELOW_GWEI
/** A slot's height, in percent, until its transaction is read */
const WAITING_HEIGHT = 14

/**
 * A check in progress: a flat grey bar per slot, each taking its
 * transaction's tip as height when its page arrives, newest on the right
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
          // The newest transaction is the first read and the last slot
          const index = MAX_TXS - 1 - slot
          const tx = txs[index]
          return (
            <span
              key={slot}
              className={cn(
                'min-w-0 flex-1 rounded-t-[1px] motion-safe:transition-[height,background-color] motion-safe:duration-300 motion-safe:ease-out-quint',
                tx ? 'bg-brand' : 'bg-surface-tertiary',
                // Every other slot on phones, so a bar stays wider than a hairline;
                // the newest, in the last slot, stays
                slot % 2 === 0 && 'max-sm:hidden',
              )}
              style={{
                height: `${tx ? barHeight(tx.tipGwei) : WAITING_HEIGHT}%`,
                // Each page's bars take their height right to left, newest first
                transitionDelay: `${(index % TXS_PER_PAGE) * 6}ms`,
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
          tips with our estimate at the time…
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
