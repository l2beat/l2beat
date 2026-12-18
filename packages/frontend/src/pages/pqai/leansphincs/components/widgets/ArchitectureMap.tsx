import { cn } from '~/utils/cn'
import type { ArchitectureFocus } from '../../content/types'
import { InlineMarkdown } from '../InlineMarkdown'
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
    title: 'PK.root (20 bytes)',
    detail:
      'Root of the height-20 top Merkle tree, paired with 20-byte P (PK.seed)',
    size: '40 B public key',
  },
  {
    id: 'hypertree',
    tag: '3-LAYER HYPERTREE',
    title: 'Top (height 20) → Middle (height 5) → Bottom (height 5)',
    detail:
      '$2^{30}$ bottom leaves. Standard keys prune the top tree to $2^{10}$ kept leaves plus 10 surrogates.',
    size: '3 Merkle paths (600 B)',
  },
  {
    id: 'wots',
    tag: 'ONE-TIME SIGNATURES',
    title: 'WOTS+C leaf keys (inside every tree layer)',
    detail:
      '40 hash chains of 16 positions (15 hash steps), and a 4-byte counter chosen so the 40 base-16 digits sum to 375.',
    size: '3 × 804 B = 2,412 B',
  },
  {
    id: 'fors',
    tag: 'FEW-TIME SIGNATURE',
    title: 'FORS instance (under each bottom leaf)',
    detail:
      '17 Merkle trees of 1,024 leaves each. Safely absorbs multiple random messages landing on the same bottom leaf.',
    size: '17 × 220 B = 3,740 B',
  },
  {
    id: 'digest',
    tag: 'MESSAGE + R',
    title: '32-byte digest from 1 Keccak-256 call',
    detail:
      'Bytes 0–26 pick the 30-bit index idx (which FORS instance and tree path) plus 17 FORS leaves.',
    size: '20 B randomizer R',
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
    hint: 'Level 3 zooms into the three stacked layers of Merkle trees connecting $2^{30}$ bottom leaves up to PK.root.',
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
      {/* On phones the layers join into one block split by dividers, with no grey gaps. */}
      <ol className="flex flex-col max-md:divide-y max-md:divide-divider max-md:overflow-hidden max-md:rounded-md md:gap-1.5">
        {LAYERS.map((layer) => {
          const highlighted = focus === layer.id
          const muted = focus !== 'all' && !highlighted
          return (
            <li
              key={layer.id}
              className={cn(
                'flex flex-col gap-1 px-3 py-2.5 transition-colors md:rounded-md',
                highlighted ? 'bg-brand/10' : 'bg-surface-primary',
                muted && 'opacity-70',
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                <span className="flex items-center gap-2">
                  <span className="font-semibold text-label-value-12 uppercase">
                    {layer.tag}
                  </span>
                  {highlighted && (
                    <span className="rounded bg-brand px-1.5 py-0.5 font-semibold text-[10px] text-white uppercase">
                      This level
                    </span>
                  )}
                </span>
                <span className="font-medium text-label-value-12 text-primary tabular-nums">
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
