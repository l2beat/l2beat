import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { cn } from '~/utils/cn'
import {
  FORS_HEIGHT,
  FORS_TREES,
  HEIGHT,
  LEAF_INDEX_BYTES,
  LOWER_HEIGHT,
  MD_BYTES,
  TREE_INDEX_BYTES,
} from '../../crypto/constants'
import { useInspected, useInspectedTrace } from '../Inspected'
import { Hex, WidgetFrame } from './ui'

interface DigestField {
  label: string
  start: number
  length: number
  value?: number
  kind: 'leaf' | 'unread' | 'index'
}

const TREE_BITS = HEIGHT - LOWER_HEIGHT // 23
const TREE_UNREAD = TREE_INDEX_BYTES * 8 - TREE_BITS // 1
const LEAF_UNREAD = LEAF_INDEX_BYTES * 8 - LOWER_HEIGHT // 3

/** The 24 read bytes (192 bits) of the 32-byte Keccak-256 digest, grouped into fields. */
export function DigestBits() {
  const { inspected } = useInspected()
  const trace = useInspectedTrace()
  const { digest, fields } = trace
  if (!digest || !fields) return null

  const bit = (p: number) => ((digest[p >> 3] ?? 0) >> (7 - (p & 7))) & 1
  const groups: DigestField[] = [
    ...fields.leaves.map((value, kappa) => ({
      label: `Tree ${kappa}`,
      start: kappa * FORS_HEIGHT,
      length: FORS_HEIGHT,
      value,
      kind: 'leaf' as const,
    })),
    {
      label: 'Unread',
      start: MD_BYTES * 8,
      length: TREE_UNREAD,
      kind: 'unread',
    },
    {
      label: 'Bottom tree',
      start: MD_BYTES * 8 + TREE_UNREAD,
      length: TREE_BITS,
      value: fields.tree,
      kind: 'index',
    },
    {
      label: 'Unread (byte 23)',
      start: (MD_BYTES + TREE_INDEX_BYTES) * 8,
      length: LEAF_UNREAD,
      kind: 'unread',
    },
    {
      label: 'Bottom leaf',
      start: (MD_BYTES + TREE_INDEX_BYTES) * 8 + LEAF_UNREAD,
      length: LOWER_HEIGHT,
      value: fields.leaf,
      kind: 'index',
    },
  ]

  return (
    <WidgetFrame
      title={`The digest of ${inspected.label}, bit by bit`}
      hint={`One 32-byte Keccak-256 hash. Bytes 0–19 hold the ${FORS_TREES} FORS leaves (10 bits each), bytes 20–23 hold the 28-bit index (with 4 unread top bits), and bytes 24–31 are unused.`}
    >
      <Hex bytes={digest} />
      <ol className="flex flex-wrap gap-1.5">
        {groups.map((g) => (
          <li
            key={g.label}
            className={cn(
              'flex flex-col gap-0.5 rounded-md px-1.5 py-1',
              g.kind === 'leaf' && 'bg-brand/15',
              g.kind === 'index' && 'bg-brand/35',
              g.kind === 'unread' && 'bg-surface-tertiary text-secondary',
            )}
          >
            <span className="flex font-mono text-xs leading-4">
              {Array.from({ length: g.length }, (_, i) => {
                const p = g.start + i
                return (
                  <span
                    key={p}
                    className={cn(
                      'w-[0.6rem] text-center',
                      p % 8 === 0 && i > 0 && 'border-primary border-l',
                    )}
                  >
                    {bit(p)}
                  </span>
                )
              })}
            </span>
            <span className="text-label-value-12 text-primary">
              <span className="font-semibold uppercase">{g.label}</span>
              {g.value !== undefined && ` ${formatNumberWithCommas(g.value)}`}
            </span>
          </li>
        ))}
      </ol>
      <p className="text-paragraph-14 md:text-paragraph-15">
        idx = {formatNumberWithCommas(fields.tree)} × {2 ** LOWER_HEIGHT} +{' '}
        {fields.leaf} = {formatNumberWithCommas(fields.idx)}, the FORS instance
        and the bottom leaf of this signature. Bytes 24–31 of the Keccak-256
        output are ignored.
      </p>
    </WidgetFrame>
  )
}
