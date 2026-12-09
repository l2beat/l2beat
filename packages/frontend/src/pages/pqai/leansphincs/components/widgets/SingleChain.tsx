import { useState } from 'react'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { cn } from '~/utils/cn'
import { LockIcon } from '../LockIcon'
import { Pill, WidgetFrame } from './ui'

const POSITIONS = [0, 1, 2, 3] as const

/** Interactive single Winternitz hash chain showing secret, revealed, and verifier-hashed positions. */
export function SingleChain() {
  const [digit, setDigit] = useState<number>(1)
  const verifierSteps = 3 - digit

  return (
    <WidgetFrame
      title="Inside one hash chain"
      hint="Pick a 2-bit digit (0 to 3) to sign. The signer reveals that position, and the verifier hashes forward the remaining steps to reach position 3 (the public key)."
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 font-medium text-label-value-14">
          Digit to sign
        </span>
        {POSITIONS.map((d) => (
          <Pill key={d} selected={digit === d} onClick={() => setDigit(d)}>
            {`d = ${d}`}
          </Pill>
        ))}
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-1.5 sm:gap-2">
        {POSITIONS.map((p, i) => {
          const isSecret = p < digit
          const isRevealed = p === digit
          const isVerifier = p > digit
          return (
            <div key={p} className="contents">
              {i > 0 && (
                <div className="flex flex-col items-center">
                  <span className="font-mono text-[10px] text-secondary">
                    H
                  </span>
                  <ArrowRightIcon className="size-3.5 fill-secondary" />
                </div>
              )}
              <div
                className={cn(
                  'flex flex-col items-center justify-center rounded-md px-1.5 py-2.5 text-center',
                  isSecret && 'bg-surface-tertiary text-secondary',
                  isRevealed && 'bg-brand text-white',
                  isVerifier && 'bg-brand/15 text-primary',
                )}
              >
                <span className="font-semibold text-[10px] uppercase">
                  {p === 0 ? 'Secret' : p === 3 ? 'Public key' : `Pos ${p}`}
                </span>
                <span className="mt-1 flex h-6 items-center justify-center font-bold text-label-value-16 tabular-nums">
                  {isSecret ? (
                    <LockIcon
                      aria-label="Kept secret"
                      className="size-3.5 fill-current"
                    />
                  ) : (
                    p
                  )}
                </span>
                <span className="mt-0.5 text-[11px] leading-tight">
                  {isSecret ? 'Hidden' : isRevealed ? 'Revealed' : 'Hashed'}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <p className="text-paragraph-14 md:text-paragraph-15">
        To sign <span className="font-semibold">d = {digit}</span>, the signer
        reveals position {digit}. The verifier runs{' '}
        <span className="font-semibold">
          {verifierSteps} {verifierSteps === 1 ? 'hash' : 'hashes'}
        </span>{' '}
        to reach position 3 and compares the result with the public key.{' '}
        {digit < 3
          ? `Notice the problem: anyone who sees position ${digit} can hash forward to forge ${digit === 2 ? 'digit 3' : `digits ${Array.from({ length: 3 - digit }, (_, k) => digit + k + 1).join(' or ')}`}, which is why WOTS+C adds the sum rule below.`
          : 'At d = 3, the signer reveals the public key end itself, so the verifier runs 0 steps and no higher digit exists on this chain.'}
      </p>
    </WidgetFrame>
  )
}
