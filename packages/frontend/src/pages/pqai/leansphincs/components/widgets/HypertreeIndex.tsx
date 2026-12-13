import { useState } from 'react'
import { cn } from '~/utils/cn'
import { InlineMarkdown } from '../../../components/DataTable'
import { formatCount } from '../../../format'
import {
  HEIGHT,
  LOWER_HEIGHT,
  STANDARD_KEPT_HEIGHT,
  TOP_HEIGHT,
} from '../../crypto/constants'
import { type Layer, otsKeyOfIndex } from '../../crypto/types'
import { pow2 } from '../../format'
import { useInspected } from '../Inspected'
import { Label, Pill, WidgetFrame } from './ui'

const LAYERS: {
  layer: Layer
  name: string
  height: number
  trees: number
  tint: string
}[] = [
  {
    layer: 'top',
    name: 'Top',
    height: TOP_HEIGHT,
    trees: 1,
    tint: 'bg-brand text-white',
  },
  {
    layer: 'middle',
    name: 'Middle',
    height: LOWER_HEIGHT,
    trees: 2 ** TOP_HEIGHT,
    tint: 'bg-brand/55 text-white',
  },
  {
    layer: 'bottom',
    name: 'Bottom',
    height: LOWER_HEIGHT,
    trees: 2 ** (TOP_HEIGHT + LOWER_HEIGHT),
    tint: 'bg-brand/25',
  },
]

/** The bits above a layer's leaf name its tree. */
const TREE_BRACKETS: { layer: Layer; name: string; bits: number }[] = [
  { layer: 'middle', name: 'Middle', bits: TOP_HEIGHT },
  { layer: 'bottom', name: 'Bottom', bits: TOP_HEIGHT + LOWER_HEIGHT },
]

/** The grid column of bit `i`: one spacer column after the top and the middle leaf. */
function column(i: number) {
  return (
    i + 1 + (i >= TOP_HEIGHT ? 1 : 0) + (i >= TOP_HEIGHT + LOWER_HEIGHT ? 1 : 0)
  )
}

/** A 28-bit index split into the one-time keys that sign on its way up. */
export function HypertreeIndex() {
  const { trace, inspected } = useInspected()
  const signatureIdx = trace.fields?.idx ?? 0
  const [random, setRandom] = useState<number>()
  const idx = random ?? signatureIdx
  const bits = idx.toString(2).padStart(HEIGHT, '0').split('')
  const topLeaf = otsKeyOfIndex('top', idx).leaf
  const inStandardSlice = topLeaf < 2 ** STANDARD_KEPT_HEIGHT

  return (
    <WidgetFrame
      title="From a 28-bit index to three one-time keys"
      hint="The 28-bit index picks one leaf on every layer (18 + 5 + 5 bits). Standard keys grind R until the first 8 bits are zero, keeping the top leaf below 1,024."
    >
      <div className="flex flex-wrap gap-2">
        <Pill
          selected={random === undefined}
          onClick={() => setRandom(undefined)}
        >
          {inspected.text
            ? 'Your signature’s index'
            : 'A real signature’s index'}
        </Pill>
        <Pill
          selected={random !== undefined}
          onClick={() => setRandom(Math.floor(Math.random() * 2 ** HEIGHT))}
        >
          Random full index
        </Pill>
      </div>
      <div className="overflow-x-auto">
        <p className="text-label-value-14">
          <span className="font-semibold">idx = {formatCount(idx)}</span> of{' '}
          <InlineMarkdown>{pow2(HEIGHT)}</InlineMarkdown>
          {inStandardSlice
            ? ' (inside the standard profile’s kept slice)'
            : ' (outside standard’s kept slice, reachable by automated keys)'}
          :
        </p>
        <div className="mt-2 grid grid-cols-[repeat(18,minmax(12px,1fr))_6px_repeat(5,minmax(12px,1fr))_6px_repeat(5,minmax(12px,1fr))] gap-x-px gap-y-1 sm:grid-cols-[repeat(18,16px)_8px_repeat(5,16px)_8px_repeat(5,16px)]">
          {LAYERS.map((l, g) => {
            const start = g === 0 ? 0 : TOP_HEIGHT + (g - 1) * LOWER_HEIGHT
            return bits.slice(start, start + l.height).map((bit, i) => (
              <span
                key={`${l.layer}-${i}`}
                style={{ gridColumn: column(start + i), gridRow: 1 }}
                className={cn(
                  'flex h-6 items-center justify-center rounded-[2px] font-mono text-[11px] sm:text-xs',
                  l.tint,
                )}
              >
                {bit}
              </span>
            ))
          })}
          {LAYERS.map((l, g) => {
            const start = g === 0 ? 0 : TOP_HEIGHT + (g - 1) * LOWER_HEIGHT
            return (
              <span
                key={l.layer}
                style={{
                  gridColumn: `${column(start)} / ${column(start + l.height - 1) + 1}`,
                  gridRow: 2,
                }}
                className="font-semibold text-label-value-12 uppercase"
              >
                {l.name} leaf
              </span>
            )
          })}
          {TREE_BRACKETS.map((b, row) => (
            <span
              key={b.layer}
              style={{
                gridColumn: `1 / ${column(b.bits - 1) + 1}`,
                gridRow: 3 + row,
              }}
              className="mt-1 border-primary border-t-2 pt-0.5"
            >
              <Label
                label={`${b.name} tree`}
                detail={formatCount(otsKeyOfIndex(b.layer, idx).tree)}
              />
            </span>
          ))}
        </div>
      </div>
      <ul className="flex flex-col gap-3">
        {LAYERS.map((l, g) => {
          const key = otsKeyOfIndex(l.layer, idx)
          const below = LAYERS[g + 1]
          const signs = below
            ? `the root of ${below.name.toLowerCase()} tree ${formatCount(otsKeyOfIndex(below.layer, idx).tree)}`
            : `the public key of the few-time signature below it, number ${formatCount(idx)}`
          return (
            <li key={l.layer} className="flex flex-col gap-1">
              <p className="text-paragraph-14">
                <span className="font-semibold">{l.name} layer:</span> tree{' '}
                {formatCount(key.tree)}{' '}
                {l.trees === 1
                  ? '(the only one)'
                  : `of ${formatCount(l.trees)}`}
                , leaf {formatCount(key.leaf)} of {formatCount(2 ** l.height)}.
                Its key signs {signs}.
              </p>
              <span className="relative h-1.5 rounded-full bg-surface-tertiary">
                <span
                  className="-translate-x-1/2 -translate-y-1/2 absolute top-1/2 h-3.5 w-1 rounded-sm bg-brand"
                  style={{
                    left: `${((key.leaf + 0.5) / 2 ** l.height) * 100}%`,
                  }}
                />
              </span>
            </li>
          )
        })}
      </ul>
    </WidgetFrame>
  )
}
