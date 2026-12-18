import { useState } from 'react'
import { Checkbox } from '~/components/core/Checkbox'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { LockIcon } from '~/icons/Lock'
import { cn } from '~/utils/cn'
import { CHAIN_TOY, forgeableCodewords } from '../../examples'
import { Verdict, WidgetFrame } from './ui'

const { target: TARGET, first: FIRST, second: SECOND } = CHAIN_TOY
const POSITIONS = [0, 1, 2, 3]

const same = (a: number[], b: number[]) => a.every((x, i) => x === b[i])
const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0)

/** Try to forge a WOTS+C signature by walking chains forward. */
export function ChainForge() {
  const [rule, setRule] = useState(true)
  const [twice, setTwice] = useState(false)
  const [forged, setForged] = useState(FIRST)

  const signed = twice ? [FIRST, SECOND] : [FIRST]
  const floor = FIRST.map((x, i) => (twice ? Math.min(x, SECOND[i] ?? x) : x))
  const total = sum(forged)
  const isSigned = signed.some((s) => same(s, forged))
  const accepted = isSigned || !rule || total === TARGET

  const step = (i: number, by: number) =>
    setForged(forged.map((x, j) => (j === i ? x + by : x)))
  const reset = () => setForged(FIRST)
  const isAtStart = same(forged, FIRST)

  return (
    <WidgetFrame
      title="Try to forge a signature"
      hint={`A toy one-time key with 8 chains whose codewords must sum to ${TARGET}. Starting from what the signature revealed, click + to hash chains forward. Moving backward would require inverting Keccak.`}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <RadioGroup
          name="chainForgeSumRule"
          variant="highlighted"
          value={rule ? 'on' : 'off'}
          onValueChange={(val) => setRule(val === 'on')}
          aria-label="Sum rule"
          className="bg-surface-primary dark:bg-surface-primary"
        >
          <RadioGroupItem value="on" className="cursor-pointer px-2.5">
            With sum rule
          </RadioGroupItem>
          <RadioGroupItem value="off" className="cursor-pointer px-2.5">
            Without sum rule
          </RadioGroupItem>
        </RadioGroup>
        <Checkbox
          name="chainForgeSecondValue"
          checked={twice}
          onCheckedChange={(checked) => {
            setTwice(checked === true)
            reset()
          }}
          className="bg-surface-primary"
        >
          Key signs a second value
        </Checkbox>
        <button
          type="button"
          disabled={isAtStart}
          onClick={reset}
          className={cn(
            'ml-auto h-8 rounded-md border border-divider px-2.5 font-medium text-label-value-13 transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
            isAtStart
              ? 'cursor-not-allowed text-secondary opacity-50'
              : 'cursor-pointer text-primary hover:bg-surface-tertiary',
          )}
        >
          Reset
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="mx-auto border-separate border-spacing-y-1">
          <thead>
            <tr className="font-semibold text-label-value-12 uppercase">
              <th className="pr-2 text-left font-semibold">Chain</th>
              <th />
              {POSITIONS.map((p) => (
                <th key={p} className="w-10 align-bottom font-semibold">
                  {p === 3 && <span className="block text-[10px]">Key</span>}
                  {p}
                </th>
              ))}
              <th />
              <th className="pl-2 text-right font-semibold">Digit</th>
            </tr>
          </thead>
          <tbody>
            {forged.map((x, i) => (
              <tr key={i}>
                <td className="pr-2 text-label-value-14 tabular-nums">{i}</td>
                <td className="pr-1">
                  <StepButton
                    label={`Chain ${i} back`}
                    disabled={x <= (floor[i] ?? 0)}
                    onClick={() => step(i, -1)}
                  >
                    −
                  </StepButton>
                </td>
                {POSITIONS.map((p) => {
                  const revealed = signed.some((s) => s[i] === p)
                  return (
                    <td key={p} className="px-0.5">
                      <span
                        className={cn(
                          'flex h-8 w-9 items-center justify-center rounded font-medium text-label-value-13',
                          p === x && 'bg-brand text-white',
                          p !== x &&
                            p < (floor[i] ?? 0) &&
                            'bg-surface-tertiary',
                          p !== x &&
                            p >= (floor[i] ?? 0) &&
                            revealed &&
                            'bg-brand/40',
                          p !== x &&
                            p >= (floor[i] ?? 0) &&
                            !revealed &&
                            'bg-brand/15',
                        )}
                      >
                        {p < (floor[i] ?? 0) ? (
                          <LockIcon
                            aria-label="Needs inverting Keccak"
                            className="size-3 fill-current text-secondary"
                          />
                        ) : p === x ? (
                          'You'
                        ) : revealed ? (
                          'Seen'
                        ) : (
                          ''
                        )}
                      </span>
                    </td>
                  )
                })}
                <td className="pl-1">
                  <StepButton
                    label={`Chain ${i} forward`}
                    disabled={x >= 3}
                    onClick={() => step(i, 1)}
                  >
                    +
                  </StepButton>
                </td>
                <td className="pl-2 text-right font-semibold text-label-value-14 tabular-nums">
                  {x}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-label-value-13">
        <Legend className="bg-brand">Your digit</Legend>
        <Legend className="bg-brand/40">Revealed by a signature</Legend>
        <Legend className="bg-brand/15">Reachable by hashing forward</Legend>
        <li className="flex items-center gap-1.5">
          <span
            aria-hidden
            className="flex size-3 items-center justify-center rounded-sm bg-surface-tertiary"
          >
            <LockIcon className="size-2 fill-current text-secondary" />
          </span>
          Needs inverting Keccak
        </li>
      </ul>
      <Verdict ok={!accepted || isSigned}>
        <VerdictText
          total={total}
          rule={rule}
          twice={twice}
          isSigned={isSigned}
          accepted={accepted}
          forgeableCount={twice && rule ? forgeableCodewords(floor, signed) : 0}
        />
      </Verdict>
    </WidgetFrame>
  )
}

function VerdictText({
  total,
  rule,
  twice,
  isSigned,
  accepted,
  forgeableCount,
}: {
  total: number
  rule: boolean
  twice: boolean
  isSigned: boolean
  accepted: boolean
  forgeableCount: number
}) {
  const sumLine = `Digits sum to ${total}${rule ? `, and must sum to ${TARGET}` : ''}.`
  if (isSigned) {
    return (
      <>
        {sumLine} This is a signature the key made.
        {twice &&
          (rule
            ? ` From the two signatures, ${forgeableCount} other codewords are reachable by hashing forward. Try to find one.`
            : ' Without the sum rule, every digit string reachable from the two signatures by hashing forward is a forgery.')}
      </>
    )
  }
  if (!accepted) {
    return twice ? (
      <>
        <span className="font-semibold">Rejected.</span> {sumLine} With two
        signatures, every chain can start from the lower of its two revealed
        positions, so keep moving chains until the digits sum to {TARGET}.
      </>
    ) : (
      <>
        <span className="font-semibold">Rejected.</span> {sumLine} Hashing a
        chain forward raised the total, and bringing it back down requires
        lowering another chain below what was revealed. The sum rule holds.
      </>
    )
  }
  if (!rule) {
    return (
      <>
        <span className="font-semibold">Forged.</span> {sumLine} Without the sum
        rule, any digit combination at or above the revealed positions is a
        valid forgery.
      </>
    )
  }
  return (
    <>
      <span className="font-semibold">Forged.</span> {sumLine} Because the key
      signed twice, every chain can start from the lower of two revealed
      positions, leaving room to hash forward into new valid codewords.
    </>
  )
}

function StepButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled: boolean
  onClick: () => void
  children: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'flex size-8 items-center justify-center rounded-md font-semibold text-label-value-16',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
        disabled
          ? 'cursor-not-allowed bg-surface-primary text-secondary opacity-50'
          : 'cursor-pointer bg-surface-primary hover:bg-surface-tertiary',
      )}
    >
      {children}
    </button>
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
