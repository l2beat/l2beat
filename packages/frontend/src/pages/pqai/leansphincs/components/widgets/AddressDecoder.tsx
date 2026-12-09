import { useState } from 'react'
import { cn } from '~/utils/cn'
import { formatCount } from '../../../format'
import { type AdrsType, decodeAdrs } from '../../crypto/address'
import { toHex } from '../../crypto/bytes'
import { addressExamples } from '../../examples'
import { useInspected } from '../Inspected'
import { Pill, WidgetFrame } from './ui'

/** One real address of each type, from the inspected signature. */
export function AddressDecoder() {
  const { trace, inspected } = useInspected()
  const examples = addressExamples(trace)
  const [selected, setSelected] = useState<AdrsType>('wotsHash')
  const example = examples.find((e) => e.type === selected) ?? examples[0]
  if (!example) return null

  const fields = decodeAdrs(example.adrs)
  const hex = toHex(example.adrs).slice(2)
  const word = (from: number, words = 1) =>
    hex.slice(from * 8, (from + words) * 8)
  const cells = [
    { label: 'Layer', hex: word(0), value: fields.layer, span: 1 },
    { label: 'Tree', hex: word(1, 3), value: fields.tree, span: 3 },
    { label: 'Type', hex: word(4), value: fields.typeCode, span: 1 },
    { label: 'Key pair', hex: word(5), value: fields.keyPair, span: 1 },
    { label: example.words[0], hex: word(6), value: fields.word2, span: 1 },
    { label: example.words[1], hex: word(7), value: fields.word3, span: 1 },
  ]

  return (
    <WidgetFrame
      title={`Addresses from ${inspected.label}`}
      hint="One real address of each type, from this signature. Pick a type to decode its 32 bytes."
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
              cell.span === 3 && 'col-span-2 md:col-span-3',
            )}
          >
            <span className="font-semibold text-label-value-12 uppercase">
              {cell.label}
            </span>
            <code className="break-all font-mono text-[0.75rem] text-secondary leading-4">
              {cell.hex}
            </code>
            <span className="font-medium text-label-value-14 tabular-nums">
              {formatCount(cell.value)}
            </span>
          </li>
        ))}
      </ul>
    </WidgetFrame>
  )
}
