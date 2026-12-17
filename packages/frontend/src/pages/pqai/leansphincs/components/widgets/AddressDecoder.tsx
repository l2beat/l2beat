import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { useState } from 'react'
import { cn } from '~/utils/cn'
import { type AdrsType, decodeAdrs } from '../../crypto/address'
import { toHex } from '../../crypto/bytes'
import { addressExamples } from '../../examples'
import { useInspected, useInspectedTrace } from '../Inspected'
import { Pill, WidgetFrame } from './ui'

/** One real 22-byte compressed address of each type, from the inspected signature. */
export function AddressDecoder() {
  const { inspected } = useInspected()
  const trace = useInspectedTrace()
  const examples = addressExamples(trace)
  const [selected, setSelected] = useState<AdrsType>('wotsHash')
  const example = examples.find((e) => e.type === selected) ?? examples[0]
  if (!example) return null

  const fields = decodeAdrs(example.adrs)
  const hex = toHex(example.adrs).slice(2)
  const sliceBytes = (start: number, length: number) =>
    hex.slice(start * 2, (start + length) * 2)
  const cells = [
    {
      label: 'Layer (1 B)',
      hex: sliceBytes(0, 1),
      value: fields.layer,
      span: 1,
    },
    { label: 'Tree (8 B)', hex: sliceBytes(1, 8), value: fields.tree, span: 2 },
    {
      label: 'Type (1 B)',
      hex: sliceBytes(9, 1),
      value: fields.typeCode,
      span: 1,
    },
    {
      label: 'Key pair (4 B)',
      hex: sliceBytes(10, 4),
      value: fields.keyPair,
      span: 1,
    },
    {
      label: `${example.words[0]} (4 B)`,
      hex: sliceBytes(14, 4),
      value: fields.word2,
      span: 1,
    },
    {
      label: `${example.words[1]} (4 B)`,
      hex: sliceBytes(18, 4),
      value: fields.word3,
      span: 2,
    },
  ]

  return (
    <WidgetFrame
      title={`Addresses from ${inspected.label}`}
      hint="One real 22-byte compressed address (ADRSc) of each type, from this signature. Pick a type to inspect its six fields."
    >
      <div className="flex flex-wrap gap-1.5">
        {examples.map((e) => (
          <Pill
            key={e.type}
            selected={e.type === example.type}
            onClick={() => setSelected(e.type)}
            className="font-mono"
          >
            {e.name}
          </Pill>
        ))}
      </div>
      <p className="text-paragraph-14 md:text-paragraph-15">{example.what}</p>
      <ul className="grid grid-cols-2 gap-1.5 md:grid-cols-4">
        {cells.map((cell) => (
          <li
            key={cell.label}
            className={cn(
              'flex min-w-0 flex-col gap-0.5 rounded-md bg-surface-primary p-2',
              cell.span === 2 && 'col-span-2',
            )}
          >
            <span className="font-semibold text-label-value-12 uppercase">
              {cell.label}
            </span>
            <code className="break-all font-mono text-[0.75rem] text-secondary leading-4">
              {cell.hex}
            </code>
            <span className="font-medium text-label-value-14 tabular-nums">
              {formatNumberWithCommas(cell.value)}
            </span>
          </li>
        ))}
      </ul>
    </WidgetFrame>
  )
}
