import { useState } from 'react'
import { Checkbox } from '~/components/core/Checkbox'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { cn } from '~/utils/cn'
import { toHex } from '../../crypto/bytes'
import { keccak256 } from '../../crypto/keccak'
import { LockIcon } from '../LockIcon'
import { Verdict, WidgetFrame } from './ui'

type Bit = 0 | 1
type Bits = readonly [Bit, Bit, Bit, Bit]

interface Slot {
  skHex: string
  skShort: string
  pkHex: string
  pkShort: string
}

const BIT_INDICES = [0, 1, 2, 3] as const
const DEFAULT_FIRST: Bits = [1, 0, 1, 0]

const ENCODER = new TextEncoder()

function deriveSlot(bitIndex: number, value: Bit): Slot {
  const sk = keccak256(
    ENCODER.encode(`lamport-demo-sk:${bitIndex}:${value}`),
  ).subarray(0, 16)
  const pk = keccak256(sk).subarray(0, 16)
  const skHex = toHex(sk)
  const pkHex = toHex(pk)
  return {
    skHex,
    skShort: skHex.slice(0, 4),
    pkHex,
    pkShort: pkHex.slice(0, 4),
  }
}

const KEY_PAIRS: readonly (readonly [Slot, Slot])[] = BIT_INDICES.map((i) => [
  deriveSlot(i, 0),
  deriveSlot(i, 1),
])

function flipBit(bits: Bits, index: number): Bits {
  return bits.map((b, i) => (i === index ? ((1 - b) as Bit) : b)) as [
    Bit,
    Bit,
    Bit,
    Bit,
  ]
}

function makeSecondFrom(first: Bits): Bits {
  return [
    (1 - first[0]) as Bit,
    first[1],
    first[2],
    (1 - first[3]) as Bit,
  ] as const
}

function formatBits(bits: readonly Bit[]): string {
  return bits.join('')
}

function forgeableMessages(signed: readonly Bits[]): string[] {
  const signedSet = new Set(signed.map(formatBits))
  const exposed = BIT_INDICES.map((i) => ({
    0: signed.some((m) => m[i] === 0),
    1: signed.some((m) => m[i] === 1),
  }))

  const forged: string[] = []
  for (let mask = 0; mask < 16; mask++) {
    const candidate: Bit[] = BIT_INDICES.map(
      (i) => ((mask >> (3 - i)) & 1) as Bit,
    )
    const canForge = BIT_INDICES.every((i) => exposed[i]?.[candidate[i] ?? 0])
    if (!canForge) continue
    const label = formatBits(candidate)
    if (!signedSet.has(label)) forged.push(label)
  }
  return forged
}

/** Interactive 4-bit Lamport one-time signature showing key pairs, signing, and reuse breakdown. */
export function LamportKey() {
  const [first, setFirst] = useState<Bits>(DEFAULT_FIRST)
  const [twice, setTwice] = useState(false)
  const [second, setSecond] = useState<Bits>(() =>
    makeSecondFrom(DEFAULT_FIRST),
  )

  const signed: Bits[] = twice ? [first, second] : [first]
  const exposedBits = BIT_INDICES.filter(
    (i) => signed.some((m) => m[i] === 0) && signed.some((m) => m[i] === 1),
  )
  const forged = forgeableMessages(signed)

  return (
    <WidgetFrame
      title="Inside a Lamport signature"
      hint="A toy 4-bit Lamport key holds two random secrets per bit (one for 0, one for 1) and publishes all 8 hashes as the public key. Click any message bit to flip it, or sign a second message to see why reuse breaks security."
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <BitEditor
          label={twice ? 'Message 1' : 'Message'}
          bits={first}
          onToggle={(i) => setFirst((prev) => flipBit(prev, i))}
        />
        {twice && (
          <BitEditor
            label="Message 2"
            bits={second}
            onToggle={(i) => setSecond((prev) => flipBit(prev, i))}
          />
        )}
        <Checkbox
          name="lamportKeySecondMessage"
          checked={twice}
          onCheckedChange={(checked) => {
            if (checked === true) {
              setSecond(makeSecondFrom(first))
              setTwice(true)
            } else {
              setTwice(false)
            }
          }}
          className="bg-surface-primary"
        >
          Key signs a second message
        </Checkbox>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-separate border-spacing-y-1.5">
          <thead>
            <tr className="font-semibold text-[11px] text-primary uppercase">
              <th className="pr-2 text-left font-semibold">Bit</th>
              <th className="px-2 text-center font-semibold">Signed</th>
              <th className="px-2 text-center font-semibold">If bit is 0</th>
              <th className="pl-2 text-center font-semibold">If bit is 1</th>
            </tr>
          </thead>
          <tbody>
            {BIT_INDICES.map((i) => {
              const pair = KEY_PAIRS[i]
              if (!pair) return null
              const reveal0 = signed.some((m) => m[i] === 0)
              const reveal1 = signed.some((m) => m[i] === 1)
              const both = reveal0 && reveal1
              return (
                <tr key={i}>
                  <td className="whitespace-nowrap pr-2 font-medium text-label-value-14 text-primary tabular-nums">
                    Bit {i}
                  </td>
                  <td className="px-2 text-center font-mono font-semibold text-label-value-14 tabular-nums">
                    {both ? (
                      <span className="text-negative">0, 1</span>
                    ) : (
                      <span className="text-primary">{first[i]}</span>
                    )}
                  </td>
                  <td className="px-2">
                    <BranchPair slot={pair[0]} revealed={reveal0} />
                  </td>
                  <td className="pl-2">
                    <BranchPair slot={pair[1]} revealed={reveal1} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-label-value-13">
        <Legend className="bg-brand">Revealed secret (in signature)</Legend>
        <Legend className="bg-brand/15">
          Public key hash matched by verifier
        </Legend>
        <Legend className="bg-surface-primary">Other public key hash</Legend>
        <li className="flex items-center gap-1.5">
          <span
            aria-hidden
            className="flex size-3 items-center justify-center rounded-sm bg-surface-tertiary"
          >
            <LockIcon className="size-2 fill-current text-secondary" />
          </span>
          Locked secret
        </li>
      </ul>

      <Verdict ok={forged.length === 0}>
        <LamportVerdict
          first={first}
          second={second}
          twice={twice}
          exposedBits={exposedBits}
          forged={forged}
        />
      </Verdict>
    </WidgetFrame>
  )
}

function BitEditor({
  label,
  bits,
  onToggle,
}: {
  label: string
  bits: Bits
  onToggle: (index: number) => void
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="mr-0.5 font-medium text-label-value-14 text-primary">
        {label}
      </span>
      {BIT_INDICES.map((i) => (
        <button
          key={i}
          type="button"
          aria-label={`${label}, bit ${i} is ${bits[i]}, click to flip`}
          onClick={() => onToggle(i)}
          className={cn(
            'flex h-8 w-8 cursor-pointer items-center justify-center rounded-md bg-surface-primary font-mono font-semibold text-label-value-14 text-primary transition-colors',
            'hover:bg-surface-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
          )}
        >
          {bits[i]}
        </button>
      ))}
    </div>
  )
}

function BranchPair({ slot, revealed }: { slot: Slot; revealed: boolean }) {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5">
      <div
        title={revealed ? `Secret: 0x${slot.skHex}` : 'Secret kept hidden'}
        className={cn(
          'flex flex-col items-center justify-center rounded-md px-1.5 py-1.5 text-center',
          revealed
            ? 'bg-brand text-white'
            : 'bg-surface-tertiary text-secondary',
        )}
      >
        <span className="font-semibold text-[10px] uppercase">Secret</span>
        <span className="mt-0.5 flex h-5 items-center justify-center font-mono font-semibold text-[12px]">
          {revealed ? (
            `${slot.skShort}…`
          ) : (
            <LockIcon
              aria-label="Kept secret"
              className="size-3.5 fill-current"
            />
          )}
        </span>
        <span className="text-[10px] leading-tight">
          {revealed ? 'Revealed' : 'Hidden'}
        </span>
      </div>

      <div className="flex flex-col items-center">
        <span className="font-mono text-[10px] text-secondary">H</span>
        <ArrowRightIcon className="size-3 fill-secondary" />
      </div>

      <div
        title={`Public hash H(secret): 0x${slot.pkHex}`}
        className={cn(
          'flex flex-col items-center justify-center rounded-md px-1.5 py-1.5 text-center text-primary',
          revealed ? 'bg-brand/15' : 'bg-surface-primary',
        )}
      >
        <span className="font-semibold text-[10px] uppercase">Public</span>
        <span className="mt-0.5 flex h-5 items-center justify-center font-mono font-semibold text-[12px]">
          {slot.pkShort}…
        </span>
        <span className="text-[10px] text-secondary leading-tight">
          {revealed ? 'Matched' : 'Published'}
        </span>
      </div>
    </div>
  )
}

function LamportVerdict({
  first,
  second,
  twice,
  exposedBits,
  forged,
}: {
  first: Bits
  second: Bits
  twice: boolean
  exposedBits: readonly number[]
  forged: readonly string[]
}) {
  const firstStr = formatBits(first)
  const secondStr = formatBits(second)

  if (!twice) {
    return (
      <>
        Signed <code className="font-mono font-semibold">{firstStr}</code> by
        revealing 4 of 8 secrets (one per bit). The verifier hashes each
        revealed secret and checks that it matches the public key. Every other
        4-bit message differs on at least one bit and needs a locked secret.
      </>
    )
  }

  if (exposedBits.length === 0) {
    return (
      <>
        Both messages are{' '}
        <code className="font-mono font-semibold">{firstStr}</code>, so the same
        4 secrets are revealed and no new messages can be forged. Flip two or
        more bits of Message 2 to see how reuse exposes forgeries.
      </>
    )
  }

  if (forged.length === 0) {
    return (
      <>
        Signing <code className="font-mono font-semibold">{firstStr}</code> and{' '}
        <code className="font-mono font-semibold">{secondStr}</code> exposed
        both secrets on bit {exposedBits[0]}, which only covers those two
        messages. Flip one more bit of Message 2 and brand-new messages become
        forgeable.
      </>
    )
  }

  const shown = forged.slice(0, 6)
  const extra = forged.length - shown.length
  const bitList =
    exposedBits.length === 2
      ? `bits ${exposedBits[0]} and ${exposedBits[1]}`
      : `bits ${exposedBits.slice(0, -1).join(', ')}, and ${exposedBits[exposedBits.length - 1]}`

  return (
    <>
      <span className="font-semibold">Forged.</span> Signing{' '}
      <code className="font-mono font-semibold">{firstStr}</code> and{' '}
      <code className="font-mono font-semibold">{secondStr}</code> revealed both
      secrets on {bitList}. Anyone can now mix and match revealed secrets to
      forge{' '}
      <span className="font-semibold">
        {forged.length} new {forged.length === 1 ? 'message' : 'messages'}
      </span>{' '}
      the key never signed:{' '}
      {shown.map((m, idx) => (
        <span key={m}>
          {idx > 0 && ', '}
          <code className="font-mono font-semibold">{m}</code>
        </span>
      ))}
      {extra > 0 && `, and ${extra} more`}.
    </>
  )
}

function Legend({
  className,
  children,
}: {
  className: string
  children: string
}) {
  return (
    <li className="flex items-center gap-1.5">
      <span aria-hidden className={cn('size-3 rounded-sm', className)} />
      {children}
    </li>
  )
}
