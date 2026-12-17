import { useState } from 'react'
import { LockIcon } from '~/icons/Lock'
import { cn } from '~/utils/cn'
import { CHAIN_LENGTH } from '../../crypto/constants'
import { Pill, WidgetFrame } from './ui'

const MAX_POS = CHAIN_LENGTH - 1
const POSITIONS = Array.from({ length: CHAIN_LENGTH }, (_, i) => i)
const PRESETS = [0, 4, 9, 12, 15] as const

/** Interactive 16-position Winternitz hash chain showing secret, revealed, and verifier-hashed positions. */
export function SingleChain() {
  const [digit, setDigit] = useState<number>(9)
  const verifierSteps = MAX_POS - digit

  return (
    <WidgetFrame
      title="Inside one 16-position hash chain"
      hint="Pick a 4-bit digit (0 to 15) to sign. The signer reveals that position, and the verifier hashes forward the remaining steps to reach position 15 (the public key end)."
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 font-medium text-label-value-14">
          Digit to sign
        </span>
        {PRESETS.map((d) => (
          <Pill key={d} selected={digit === d} onClick={() => setDigit(d)}>
            {`d = ${d}`}
          </Pill>
        ))}
      </div>

      <label className="flex items-center gap-3">
        <span className="shrink-0 font-semibold text-label-value-12 uppercase">
          d = {digit}
        </span>
        <input
          type="range"
          min={0}
          max={MAX_POS}
          step={1}
          value={digit}
          aria-label="Digit to sign"
          onChange={(e) => setDigit(Number(e.target.value))}
          className="w-full accent-brand"
        />
      </label>

      <div className="grid grid-cols-8 gap-1 sm:grid-cols-16">
        {POSITIONS.map((p) => {
          const isSecret = p < digit
          const isRevealed = p === digit
          const isVerifier = p > digit
          return (
            <button
              key={p}
              type="button"
              onClick={() => setDigit(p)}
              aria-pressed={isRevealed}
              title={
                p === 0
                  ? 'Position 0 (chain start secret)'
                  : p === MAX_POS
                    ? `Position ${MAX_POS} (public key end)`
                    : `Position ${p}`
              }
              className={cn(
                'flex cursor-pointer flex-col items-center justify-center rounded-md px-1 py-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                isSecret &&
                  'bg-surface-tertiary text-primary hover:bg-surface-tertiary/80',
                isRevealed && 'bg-brand text-white',
                isVerifier && 'bg-brand/15 text-primary hover:bg-brand/25',
              )}
            >
              <span className="flex h-5 items-center justify-center font-bold text-label-value-13 tabular-nums">
                {isSecret ? (
                  <LockIcon
                    aria-label={`Position ${p}, kept secret`}
                    className="size-3 fill-current"
                  />
                ) : (
                  p
                )}
              </span>
              <span className="mt-0.5 text-[9px] uppercase leading-tight">
                {p === 0
                  ? 'Sk'
                  : p === MAX_POS
                    ? 'Pk'
                    : isRevealed
                      ? 'Sig'
                      : isVerifier
                        ? 'H'
                        : String(p)}
              </span>
            </button>
          )
        })}
      </div>

      <p className="text-paragraph-14 md:text-paragraph-15">
        To sign <span className="font-semibold">d = {digit}</span>, the signer
        hashes the secret start {digit} {digit === 1 ? 'time' : 'times'} and
        reveals position {digit}. The verifier runs{' '}
        <span className="font-semibold">
          {verifierSteps} {verifierSteps === 1 ? 'hash' : 'hashes'}
        </span>{' '}
        to reach position {MAX_POS} and compares it against the public key.{' '}
        {digit < MAX_POS
          ? `Anyone who sees position ${digit} can hash forward to forge any higher digit (${digit + 1} through ${MAX_POS}), which is why WOTS+C adds the fixed sum rule below.`
          : `At d = ${MAX_POS}, the signer reveals the public end itself, so the verifier runs 0 steps and no higher digit exists on this chain.`}
      </p>
    </WidgetFrame>
  )
}
