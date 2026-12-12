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
    title: 'PK.root (18 bytes)',
    detail:
      'Root of the height-18 top Merkle tree, paired with 18-byte P (PK.seed)',
    size: '36 B public key',
  },
  {
    id: 'hypertree',
    tag: '3-LAYER HYPERTREE',
    title: 'Top (height 18) -> Middle (height 5) -> Bottom (height 5)',
    detail:
      '$2^{28}$ bottom leaves. Standard keys prune the top tree to $2^{10}$ kept leaves plus 8 surrogates.',
    size: '3 Merkle paths (504 B)',
  },
  {
    id: 'wots',
    tag: 'ONE-TIME SIGNATURES',
    title: 'WOTS+C leaf keys (inside every tree layer)',
    detail:
      '36 hash chains of 16 positions (15 hash steps), and a 4-byte counter chosen so the 36 base-16 digits sum to 340.',
    size: '3 × 652 B = 1,956 B',
  },
  {
    id: 'fors',
    tag: 'FEW-TIME SIGNATURE',
    title: 'FORS instance (under each bottom leaf)',
    detail:
      '16 Merkle trees of 1,024 leaves each. Safely absorbs multiple random messages landing on the same bottom leaf.',
    size: '16 × 198 B = 3,168 B',
  },
  {
    id: 'digest',
    tag: 'MESSAGE + R',
    title: '32-byte digest from 1 Keccak-256 call',
    detail:
      'Bytes 0–23 pick the 28-bit index idx (which FORS instance and tree path) plus 16 FORS leaves.',
    size: '18 B randomizer R',
  },
]

const TITLES: Record<ArchitectureFocus, { title: string; hint: string }> = {
  all: {
    title: 'The full leanSPHINCS stack',
    hint: 'Verification climbs from bottom to top: hash the message into a digest, open FORS, verify three layers of WOTS+C and Merkle paths, and compare with PK.root.',
  },
  wots: {
    title: 'Where one-time keys sit in the stack',
    hint: 'Level 2 zooms into WOTS+C, the one-time signature sitting at every leaf of the three hypertree layers.',
  },
  hypertree: {
    title: 'Where the hypertree sits in the stack',
    hint: 'Level 3 zooms into the three stacked layers of Merkle trees connecting $2^{28}$ bottom leaves up to PK.root.',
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
