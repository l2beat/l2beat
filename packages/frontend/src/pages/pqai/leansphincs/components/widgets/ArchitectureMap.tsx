import { cn } from '~/utils/cn'
import { InlineMarkdown } from '../../../components/DataTable'
import type { ArchitectureFocus } from '../../content/types'
import { WidgetFrame } from './ui'

interface StackLayer {
  id: Exclude<ArchitectureFocus, 'all'> | 'pk' | 'digest'
  tag: string
  title: string
  detail: string
  size: string
}

const LAYERS: StackLayer[] = [
  {
    id: 'pk',
    tag: 'PUBLIC KEY',
    title: 'PK.root (16 bytes)',
    detail: 'Root of the single top Merkle tree, paired with 16-byte PK.seed',
    size: '32 B public key',
  },
  {
    id: 'hypertree',
    tag: '3-LAYER HYPERTREE',
    title: 'Top (height 10) -> Middle (height 8) -> Bottom (height 8)',
    detail:
      '$2^{26}$ bottom leaves. Each upper tree certifies the root of the tree below it.',
    size: '3 Merkle paths (416 B)',
  },
  {
    id: 'wots',
    tag: 'ONE-TIME SIGNATURES',
    title: 'WOTS+C leaf keys (inside every tree layer)',
    detail:
      '64 hash chains of 4 positions (3 hash steps), and a 4-byte counter chosen so the 64 digits of the hashed message and counter sum to 128.',
    size: '3 × 1,028 B = 3,084 B',
  },
  {
    id: 'fors',
    tag: 'FEW-TIME SIGNATURE',
    title: 'FORS instance (under each bottom leaf)',
    detail:
      '24 Merkle trees of 1,024 leaves each. Safely signs ~16 random messages per leaf.',
    size: '24 × 176 B = 4,224 B',
  },
  {
    id: 'digest',
    tag: 'MESSAGE + R',
    title: '34-byte digest from Keccak-256',
    detail:
      'Picks the 26-bit index idx (which FORS instance and tree path) plus 24 FORS leaves.',
    size: '16 B randomizer R',
  },
]

const TITLES: Record<ArchitectureFocus, { title: string; hint: string }> = {
  all: {
    title: 'The full leanSPHINCS stack',
    hint: 'Verification climbs from the bottom to the top: hash the message into a digest, open FORS, verify three layers of WOTS+C and Merkle paths, and compare with PK.root.',
  },
  wots: {
    title: 'Where one-time keys sit in the stack',
    hint: 'Level 2 zooms into WOTS+C, the one-time signature sitting at every leaf of the three hypertree layers.',
  },
  hypertree: {
    title: 'Where the hypertree sits in the stack',
    hint: 'Level 3 zooms into the three stacked layers of Merkle trees connecting $2^{26}$ bottom leaves up to PK.root.',
  },
  fors: {
    title: 'Where FORS sits in the stack',
    hint: 'Level 4 zooms into the few-time FORS layer sitting beneath each bottom leaf, which absorbs multiple messages landing on the same leaf.',
  },
}

/** Flat architecture stack diagram of leanSPHINCS, optionally highlighting the active level's layer. */
export function ArchitectureMap({ focus }: { focus: ArchitectureFocus }) {
  const meta = TITLES[focus]
  return (
    <WidgetFrame title={meta.title} hint={meta.hint}>
      <ol className="flex flex-col gap-1.5">
        {LAYERS.map((layer) => {
          const highlighted = focus === layer.id
          const muted = focus !== 'all' && !highlighted
          return (
            <li
              key={layer.id}
              className={cn(
                'flex flex-col gap-1 rounded-md border-l-4 px-3 py-2.5 transition-colors',
                highlighted
                  ? 'border-brand bg-(--accent)/10'
                  : focus === 'all' && layer.id === 'pk'
                    ? 'border-primary bg-surface-primary'
                    : 'border-divider bg-surface-primary',
                muted && 'opacity-70',
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                <span className="flex items-center gap-2">
                  <span
                    className={cn(
                      'font-semibold text-label-value-12 uppercase',
                      highlighted ? 'text-brand' : 'text-(--accent)',
                    )}
                  >
                    {layer.tag}
                  </span>
                  {highlighted && (
                    <span className="rounded bg-brand px-1.5 py-0.5 font-semibold text-[10px] text-white uppercase">
                      This level
                    </span>
                  )}
                </span>
                <span className="font-medium text-label-value-12 text-secondary tabular-nums">
                  {layer.size}
                </span>
              </div>
              <span className="font-semibold text-label-value-14">
                <InlineMarkdown>{layer.title}</InlineMarkdown>
              </span>
              <span className="text-paragraph-13 text-secondary">
                <InlineMarkdown>{layer.detail}</InlineMarkdown>
              </span>
            </li>
          )
        })}
      </ol>
    </WidgetFrame>
  )
}
