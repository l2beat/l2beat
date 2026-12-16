import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { useState } from 'react'
import { cn } from '~/utils/cn'
import { FORS_TREES, N, TARGET_SUM } from '../../crypto/constants'
import { SIGNATURE_PARTS as PARTS, type PartId } from '../../examples'
import { KNOWN_ANSWER, useInspected, useInspectedTrace } from '../Inspected'
import { Hex, Label, Pill, WidgetFrame } from './ui'

const TINTS: Record<PartId, string> = {
  randomizer: 'bg-primary',
  fors: 'bg-brand',
  bottom: 'bg-brand/65',
  middle: 'bg-brand/45',
  top: 'bg-brand/25',
}

/** The 5,646 bytes of a signature, part by part. */
export function SignatureMap() {
  const { inspected, inspect } = useInspected()
  const trace = useInspectedTrace()
  const [selected, setSelected] = useState<PartId>('fors')
  const part = PARTS.find((p) => p.id === selected) ?? PARTS[0]
  const sig = trace.signature
  if (!part || !sig) return null
  const bytes = inspected.signature.subarray(
    part.offset,
    part.offset + part.size,
  )
  const layer =
    part.id === 'bottom' || part.id === 'middle' || part.id === 'top'
      ? sig[part.id]
      : undefined

  return (
    <WidgetFrame
      id="signature-map"
      className="scroll-mt-20"
      title={`The signature of ${inspected.label}`}
      hint="Pick a part to see where it sits and what it holds."
    >
      {inspected !== KNOWN_ANSWER && (
        <div>
          <Pill onClick={() => inspect(KNOWN_ANSWER)}>
            Back to the Spec.lean known answer
          </Pill>
        </div>
      )}
      <div className="grid gap-2 sm:grid-cols-2">
        <KeyPart
          label="P (PK.seed)"
          bytes={inspected.publicKey.subarray(0, N)}
        />
        <KeyPart label="PK.root" bytes={inspected.publicKey.subarray(N)} />
      </div>
      <div className="flex h-7 gap-px overflow-hidden rounded-md">
        {PARTS.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={p.id === selected}
            aria-label={p.name}
            onClick={() => setSelected(p.id)}
            className={cn(
              'relative min-w-1.5 cursor-pointer transition-opacity',
              TINTS[p.id],
              p.id !== selected && 'opacity-60 hover:opacity-100',
            )}
            style={{ flexGrow: p.size }}
          >
            {p.id === 'fors' &&
              Array.from({ length: FORS_TREES - 1 }, (_, i) => (
                <span
                  key={i}
                  aria-hidden
                  className="absolute inset-y-0 w-px bg-surface-primary/50"
                  style={{ left: `${((i + 1) / FORS_TREES) * 100}%` }}
                />
              ))}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-divider border-b font-medium text-[13px] uppercase">
              <th className="py-1.5 pr-4 font-medium">Part</th>
              <th className="py-1.5 pr-4 text-right font-medium">Bytes</th>
              <th className="py-1.5 text-right font-medium">Offset</th>
            </tr>
          </thead>
          <tbody>
            {PARTS.map((p) => (
              <tr
                key={p.id}
                className={cn(
                  'border-divider border-b text-label-value-14 last:border-b-0',
                  p.id === selected && 'font-semibold',
                )}
              >
                <td className="py-1.5 pr-4">
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className={cn(
                        'size-2.5 shrink-0 rounded-sm',
                        TINTS[p.id],
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setSelected(p.id)}
                      className="cursor-pointer text-left hover:underline"
                    >
                      {p.name}
                    </button>
                  </span>
                </td>
                <td className="py-1.5 pr-4 text-right tabular-nums">
                  {formatNumberWithCommas(p.size)}
                </td>
                <td className="py-1.5 text-right tabular-nums">
                  {formatNumberWithCommas(p.offset)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-2 rounded-md bg-surface-primary p-3">
        <p className="text-paragraph-14 md:text-paragraph-15">
          <span className="font-semibold">{part.name}:</span> bytes{' '}
          {formatNumberWithCommas(part.offset)} to{' '}
          {formatNumberWithCommas(part.offset + part.size - 1)}. {part.holds}
        </p>
        {layer && (
          <p className="text-paragraph-14">
            Counter {formatNumberWithCommas(layer.counter)}: the signer tried{' '}
            {formatNumberWithCommas(layer.counter + 1)} counters to find one
            whose digits sum to {TARGET_SUM}.
          </p>
        )}
        <Hex bytes={bytes} head={64} className="text-secondary" />
      </div>
    </WidgetFrame>
  )
}

function KeyPart({ label, bytes }: { label: string; bytes: Uint8Array }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-md bg-surface-primary p-2">
      <Label label="Public key" detail={label} />
      <Hex bytes={bytes} />
    </div>
  )
}
