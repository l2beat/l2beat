import { useState } from 'react'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { formatCount } from '../../../format'
import {
  AUTOMATED_KEPT_HEIGHT,
  HEIGHT,
  LOWER_HEIGHT,
  N,
  STANDARD_KEPT_HEIGHT,
  TOP_HEIGHT,
} from '../../crypto/constants'
import {
  AUTOMATED_KEYGEN_PERMUTATIONS,
  FLAT_TREE_KEYGEN_PERMUTATIONS,
  KEYGEN_PERMUTATIONS,
  LOWER_TREES_SIGN_PERMUTATIONS,
  secretKeyStateBytes,
} from '../../crypto/cost'
import { Pill, WidgetFrame } from './ui'

type Mode = 'standard' | 'automated' | 'flat'

const MODES: { id: Mode; label: string }[] = [
  { id: 'standard', label: `Standard (b = ${STANDARD_KEPT_HEIGHT})` },
  { id: 'automated', label: `Automated (b = ${AUTOMATED_KEPT_HEIGHT})` },
  { id: 'flat', label: 'Flat tree (no layers)' },
]

const SURROGATES = TOP_HEIGHT - STANDARD_KEPT_HEIGHT
const STANDARD_BYTES = secretKeyStateBytes('standard')
const AUTOMATED_BYTES = secretKeyStateBytes('automated')
const FLAT_BYTES = (2 ** (HEIGHT + 1) - 1) * N

function formatBytes(bytes: number): string {
  if (bytes >= 1e9) return `~${(bytes / 1e9).toFixed(1)} GB`
  if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(1)} MB`
  return `${formatCount(bytes)} B`
}

function formatPerms(perms: number): string {
  if (perms >= 1e9) return `~${(perms / 1e9).toFixed(0)}B perms`
  if (perms >= 1e6) return `${(perms / 1e6).toFixed(1)}M perms`
  return `${formatCount(perms)} perms`
}

const STATS: Record<
  Mode,
  {
    keygen: string
    keygenNote: string
    cached: string
    cachedNote: string
    signing: string
    signingNote: string
    summary: string
  }
> = {
  standard: {
    keygen: formatPerms(KEYGEN_PERMUTATIONS),
    keygenNote: 'Tens of ms on a laptop, under a minute on a hardware wallet',
    cached: formatBytes(STANDARD_BYTES),
    cachedNote: 'Kept top subtree + 8 surrogates',
    signing: `${formatCount(LOWER_TREES_SIGN_PERMUTATIONS)} perms`,
    signingNote: 'Only 2 small lower trees built on the fly',
    summary:
      'Only the leftmost 1,024 top leaves are built at key generation. Eight SHAKE256 surrogates stand in for the skipped right side, and the middle and bottom layers sit behind WOTS+C signatures so they are only built on demand when signing.',
  },
  automated: {
    keygen: formatPerms(AUTOMATED_KEYGEN_PERMUTATIONS),
    keygenNote: 'A few seconds on a laptop, hours on a hardware wallet',
    cached: formatBytes(AUTOMATED_BYTES),
    cachedNote: 'Full height-18 top tree cached',
    signing: `${formatCount(LOWER_TREES_SIGN_PERMUTATIONS)} perms`,
    signingNote: 'Only 2 small lower trees built on the fly',
    summary:
      'The entire height-18 top tree is built at key generation with no surrogates. Signature links still isolate the 268 million bottom keys from PK.root so key generation never touches the middle or bottom layers.',
  },
  flat: {
    keygen: formatPerms(FLAT_TREE_KEYGEN_PERMUTATIONS),
    keygenNote: 'Hours on a laptop, months on a hardware wallet',
    cached: formatBytes(FLAT_BYTES),
    cachedNote: 'Every node of a height-28 tree',
    signing: '0 lower trees',
    signingNote: 'No extra WOTS+C signatures needed',
    summary:
      'In a single height-28 Merkle tree, every one of the 268,435,456 bottom leaves is hashed into PK.root. You cannot compute PK.root without computing all 268 million leaves up front.',
  },
}

/** Interactive diagram comparing a flat height-28 tree, an automated 3-layer hypertree, and a pruned standard hypertree. */
export function HypertreePruning() {
  const [mode, setMode] = useState<Mode>('standard')
  const info = STATS[mode]

  return (
    <WidgetFrame
      title="How stacking and pruning shrink key generation by 260,000×"
      hint="Switch between a single flat tree, the automated 3-layer hypertree, and the pruned standard profile to see what key generation builds versus what signing computes on demand."
    >
      <div className="flex flex-wrap gap-1.5">
        {MODES.map((m) => (
          <Pill
            key={m.id}
            selected={mode === m.id}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </Pill>
        ))}
      </div>

      <div className="overflow-x-auto rounded-md bg-surface-primary p-2 md:p-3">
        <svg
          viewBox="0 0 680 340"
          className="block h-auto w-full min-w-[520px]"
          role="img"
          aria-label={
            mode === 'flat'
              ? 'Single flat height-28 Merkle tree with all 268 million leaves built at key generation'
              : mode === 'automated'
                ? 'Three-layer hypertree: full height-18 top tree built at key generation, linked by WOTS+C signatures to one middle tree and one bottom tree built at signing'
                : 'Pruned three-layer hypertree: leftmost 1,024 leaves of the top tree built at key generation, 8 SHAKE256 surrogates replacing the skipped right side, linked by WOTS+C signatures to one middle and one bottom tree built at signing'
          }
        >
          {mode === 'flat' ? <FlatTreeSvg /> : <HypertreeSvg mode={mode} />}
        </svg>
      </div>

      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-label-value-13">
        <Legend swatchClass="border border-brand bg-brand/25">
          Built at keygen
        </Legend>
        {mode !== 'flat' && (
          <Legend swatchClass="border border-primary bg-primary/15">
            Built at signing
          </Legend>
        )}
        {mode === 'standard' && (
          <Legend swatchClass="bg-(--accent)">
            {SURROGATES} SHAKE256 surrogates
          </Legend>
        )}
        {mode !== 'flat' && (
          <Legend swatchClass="border border-divider border-dashed bg-surface-tertiary">
            Never built
          </Legend>
        )}
      </ul>

      <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <MetricTile
          label="Keygen work"
          value={info.keygen}
          note={info.keygenNote}
        />
        <MetricTile
          label="Cached tree state"
          value={info.cached}
          note={info.cachedNote}
        />
        <MetricTile
          label="Per-signature tree work"
          value={info.signing}
          note={info.signingNote}
        />
      </dl>

      <p className="text-paragraph-14 text-secondary">{info.summary}</p>
    </WidgetFrame>
  )
}

function FlatTreeSvg() {
  return (
    <g>
      <text
        x={12}
        y={152}
        className="fill-primary font-semibold text-[10px] uppercase tracking-wide"
      >
        ONE FLAT TREE
      </text>
      <text x={12} y={168} className="fill-secondary text-[11px]">
        Height {HEIGHT}
      </text>
      <text x={12} y={184} className="fill-secondary text-[11px]">
        268,435,456 leaves
      </text>

      {/* Full height-28 triangle */}
      <polygon
        points="418,30 188,296 648,296"
        className="fill-brand/15 stroke-brand"
        strokeWidth={1.75}
      />

      {/* PK.root node */}
      <circle cx={418} cy={30} r={6} className="fill-brand" />
      <text
        x={418}
        y={15}
        textAnchor="middle"
        className="fill-primary font-mono font-semibold text-[11px]"
      >
        PK.root (18 B)
      </text>

      {/* Center explanation in the wide lower half of the triangle */}
      <text
        x={418}
        y={196}
        textAnchor="middle"
        className="fill-primary font-semibold text-[12px]"
      >
        268,435,456 leaves (2²⁸)
      </text>
      <text
        x={418}
        y={218}
        textAnchor="middle"
        className="fill-secondary text-[11px]"
      >
        All hashed into PK.root at key generation
      </text>
      <text
        x={418}
        y={246}
        textAnchor="middle"
        className="fill-brand font-semibold text-[12px]"
      >
        ~148B Keccak permutations
      </text>

      {/* Bottom leaf strip */}
      <line
        x1={188}
        y1={296}
        x2={648}
        y2={296}
        className="stroke-brand"
        strokeWidth={3}
      />
      <text
        x={418}
        y={320}
        textAnchor="middle"
        className="fill-secondary text-[11px]"
      >
        Every one-time key along the bottom must be computed up front
      </text>
    </g>
  )
}

function HypertreeSvg({ mode }: { mode: 'standard' | 'automated' }) {
  const pruned = mode === 'standard'
  const activeTopX = pruned ? 194 : 284
  const activeMidX = activeTopX
  const activeBotX = activeMidX + 12

  // Geometrically exact binary-tree halving for the top tree spanning x = 176..656 (width 480, root x = 416):
  // shows the top 3 exact binary splits, followed by a dotted 5-level continuation down to the kept h = 10 subtree.
  const prunedSplits = [
    {
      parentX: 416,
      parentY: 30,
      leftX: 296,
      rightX: 536,
      y: 48,
      subLeft: 416,
      subRight: 656,
    },
    {
      parentX: 296,
      parentY: 48,
      leftX: 236,
      rightX: 356,
      y: 64,
      subLeft: 296,
      subRight: 416,
    },
    {
      parentX: 236,
      parentY: 64,
      leftX: 206,
      rightX: 266,
      y: 80,
      subLeft: 236,
      subRight: 296,
    },
  ]

  return (
    <g>
      {/* Left layer labels (x = 12..162, clear of all trees starting at x = 176) */}
      <text
        x={12}
        y={56}
        className="fill-primary font-semibold text-[10px] uppercase tracking-wide"
      >
        TOP LAYER
      </text>
      <text x={12} y={72} className="fill-secondary text-[11px]">
        1 tree{DOT_SEPARATOR}height {TOP_HEIGHT}
      </text>
      <text x={12} y={88} className="fill-secondary text-[11px]">
        {pruned ? '1,024 kept / 262,144' : '262,144 leaves'}
      </text>

      <text
        x={12}
        y={182}
        className="fill-primary font-semibold text-[10px] uppercase tracking-wide"
      >
        MIDDLE LAYER
      </text>
      <text x={12} y={198} className="fill-secondary text-[11px]">
        262,144 trees{DOT_SEPARATOR}h = {LOWER_HEIGHT}
      </text>
      <text x={12} y={214} className="fill-secondary text-[11px]">
        32 leaves each
      </text>

      <text
        x={12}
        y={274}
        className="fill-primary font-semibold text-[10px] uppercase tracking-wide"
      >
        BOTTOM LAYER
      </text>
      <text x={12} y={290} className="fill-secondary text-[11px]">
        8,388,608 trees{DOT_SEPARATOR}h = {LOWER_HEIGHT}
      </text>
      <text x={12} y={306} className="fill-secondary text-[11px]">
        2²⁸ leaves total
      </text>

      {/* --- TOP TREE (y = 24..130, x = 176..656, root = 416) --- */}
      {pruned ? (
        <>
          {/* Unbuilt right subtrees, each rooted at its own surrogate hash dot */}
          {prunedSplits.map((s) => (
            <g key={s.rightX}>
              <polygon
                points={`${s.rightX},${s.y} ${s.subLeft},130 ${s.subRight},130`}
                className="fill-surface-tertiary/70 stroke-divider"
                strokeWidth={1.1}
                strokeDasharray="3 2.5"
              />
              {/* Right branch from path node to surrogate sibling */}
              <line
                x1={s.parentX}
                y1={s.parentY}
                x2={s.rightX}
                y2={s.y}
                className="stroke-(--accent)"
                strokeWidth={1.35}
              />
              {/* Left branch along the kept path */}
              <line
                x1={s.parentX}
                y1={s.parentY}
                x2={s.leftX}
                y2={s.y}
                className="stroke-brand"
                strokeWidth={2}
              />
              <circle cx={s.leftX} cy={s.y} r={3} className="fill-brand" />
              <circle
                cx={s.rightX}
                cy={s.y}
                r={4}
                className="fill-(--accent)"
              />
            </g>
          ))}

          {/* Dotted continuation slanting down-left for the remaining 5 pruned levels (h = 15 down to h = 10) */}
          <line
            x1={206}
            y1={83}
            x2={194}
            y2={102}
            className="stroke-brand"
            strokeWidth={1.75}
            strokeDasharray="2 2.5"
          />

          {/* Kept leftmost subtree on the far left of [176, 236]: base [176, 212], apex (194, 102) */}
          <polygon
            points="194,102 176,130 212,130"
            className="fill-brand/22 stroke-brand"
            strokeWidth={1.75}
          />
          <text
            x={194}
            y={124}
            textAnchor="middle"
            className="fill-primary font-semibold text-[9.5px]"
          >
            2¹⁰
          </text>

          {/* Ellipsis dots between the kept 2^10 triangle and the 3 shown gray triangles for the 5 smaller skipped subtrees */}
          {[218, 224, 230].map((cx) => (
            <circle
              key={cx}
              cx={cx}
              cy={118}
              r={1.6}
              className="fill-(--accent)"
            />
          ))}

          {/* Callouts squarely inside the largest skipped right subtree (x = 416..656, apex 536) */}
          <text
            x={536}
            y={92}
            textAnchor="middle"
            className="fill-(--accent) font-semibold text-[10.5px]"
          >
            8 surrogates (3 shown)
          </text>
          <text
            x={536}
            y={107}
            textAnchor="middle"
            className="fill-secondary text-[10px]"
          >
            + 5 more levels down to h = 10
          </text>
          <text
            x={536}
            y={122}
            textAnchor="middle"
            className="fill-secondary text-[10px]"
          >
            261,120 leaves skipped
          </text>
        </>
      ) : (
        <>
          {/* Full height-18 top tree built at keygen */}
          <polygon
            points="416,30 176,130 656,130"
            className="fill-brand/18 stroke-brand"
            strokeWidth={1.75}
          />
          <text
            x={416}
            y={94}
            textAnchor="middle"
            className="fill-primary font-semibold text-[11.5px]"
          >
            All 262,144 leaves built at keygen
          </text>
          <text
            x={416}
            y={112}
            textAnchor="middle"
            className="fill-secondary text-[11px]"
          >
            144.7M perms{DOT_SEPARATOR}no surrogates needed
          </text>
        </>
      )}

      {/* PK.root node */}
      <circle cx={416} cy={30} r={5.5} className="fill-brand" />
      <text
        x={416}
        y={15}
        textAnchor="middle"
        className="fill-primary font-mono font-semibold text-[11px]"
      >
        PK.root (18 B)
      </text>

      {/* Active leaf in top tree */}
      <circle cx={activeTopX} cy={130} r={4.5} className="fill-brand" />

      {/* --- SIGNATURE CONNECTOR 1 (Top -> Middle) --- */}
      <SignatureArrow
        x={activeTopX}
        y1={135}
        y2={166}
        label="WOTS+C SIG"
        detail="signs middle root (not hashed into PK.root)"
      />

      {/* --- MIDDLE LAYER (y = 168..218) --- */}
      <text
        x={(activeMidX + 34 + 388) / 2}
        y={199}
        textAnchor="middle"
        className="fill-secondary font-semibold text-[14px]"
      >
        …
      </text>
      {[412, 484, 556, 628].map((cx) => (
        <GhostTree key={cx} cx={cx} top={170} bottom={218} half={24} />
      ))}

      {/* Active middle tree (built at signing) */}
      <polygon
        points={`${activeMidX},168 ${activeMidX - 34},218 ${activeMidX + 34},218`}
        className="fill-primary/12 stroke-primary"
        strokeWidth={1.75}
      />
      <circle cx={activeMidX} cy={168} r={3.5} className="fill-primary" />
      <text
        x={activeMidX}
        y={208}
        textAnchor="middle"
        className="fill-primary font-semibold text-[10.5px]"
      >
        32
      </text>
      <circle cx={activeBotX} cy={218} r={4} className="fill-primary" />

      {/* --- SIGNATURE CONNECTOR 2 (Middle -> Bottom) --- */}
      <SignatureArrow
        x={activeBotX}
        y1={223}
        y2={258}
        label="WOTS+C SIG"
        detail="signs bottom root"
      />

      {/* --- BOTTOM LAYER (y = 260..310) --- */}
      <text
        x={(activeBotX + 34 + 396) / 2}
        y={291}
        textAnchor="middle"
        className="fill-secondary font-semibold text-[14px]"
      >
        …
      </text>
      {[420, 490, 560, 630].map((cx) => (
        <GhostTree key={cx} cx={cx} top={262} bottom={310} half={24} />
      ))}

      {/* Active bottom tree (built at signing) */}
      <polygon
        points={`${activeBotX},260 ${activeBotX - 34},310 ${activeBotX + 34},310`}
        className="fill-primary/12 stroke-primary"
        strokeWidth={1.75}
      />
      <circle cx={activeBotX} cy={260} r={3.5} className="fill-primary" />
      <text
        x={activeBotX}
        y={300}
        textAnchor="middle"
        className="fill-primary font-semibold text-[10.5px]"
      >
        32
      </text>

      {/* Bottom signing note */}
      <text
        x={activeBotX}
        y={329}
        textAnchor="middle"
        className="fill-secondary text-[10.5px]"
      >
        Leaf signs FORS key (Level 4)
      </text>
    </g>
  )
}

function GhostTree({
  cx,
  top,
  bottom,
  half,
}: {
  cx: number
  top: number
  bottom: number
  half: number
}) {
  return (
    <polygon
      points={`${cx},${top} ${cx - half},${bottom} ${cx + half},${bottom}`}
      className="fill-surface-tertiary/80 stroke-divider"
      strokeWidth={1}
      strokeDasharray="3 2"
    />
  )
}

function SignatureArrow({
  x,
  y1,
  y2,
  label,
  detail,
}: {
  x: number
  y1: number
  y2: number
  label: string
  detail: string
}) {
  const mid = (y1 + y2) / 2
  return (
    <g>
      <line
        x1={x}
        y1={y1}
        x2={x}
        y2={y2 - 4}
        className="stroke-primary"
        strokeWidth={1.5}
      />
      <polygon
        points={`${x - 4},${y2 - 6} ${x + 4},${y2 - 6} ${x},${y2}`}
        className="fill-primary"
      />
      <text x={x + 12} y={mid + 4} className="text-[10.5px]">
        <tspan className="fill-(--accent) font-semibold text-[10px] uppercase tracking-wide">
          {label}
        </tspan>
        <tspan className="fill-secondary">
          {'  '}
          {detail}
        </tspan>
      </text>
    </g>
  )
}

function Legend({
  swatchClass,
  children,
}: {
  swatchClass: string
  children: React.ReactNode
}) {
  return (
    <li className="flex items-center gap-1.5">
      <span aria-hidden className={cn('size-2.5 rounded-sm', swatchClass)} />
      <span>{children}</span>
    </li>
  )
}

function MetricTile({
  label,
  value,
  note,
}: {
  label: string
  value: string
  note: string
}) {
  return (
    <div className="flex flex-col gap-0.5 rounded-md bg-surface-primary p-3">
      <dt className="font-semibold text-label-value-12 text-primary uppercase">
        {label}
      </dt>
      <dd className="font-bold text-label-value-16 tabular-nums">{value}</dd>
      <dd className="text-paragraph-13 text-secondary">{note}</dd>
    </div>
  )
}
