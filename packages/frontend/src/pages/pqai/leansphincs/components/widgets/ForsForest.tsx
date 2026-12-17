import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { FORS_HEIGHT, N } from '../../crypto/constants'

const LEAVES_PER_TREE = 2 ** FORS_HEIGHT

const SHOWN_TREES = [
  { index: 0, cx: 74, label: 'Tree 0', rootLabel: 'R₀', bitRange: 'bits 0–9' },
  {
    index: 1,
    cx: 182,
    label: 'Tree 1',
    rootLabel: 'R₁',
    bitRange: 'bits 10–19',
  },
  {
    index: 2,
    cx: 290,
    label: 'Tree 2',
    rootLabel: 'R₂',
    bitRange: 'bits 20–29',
  },
  {
    index: 16,
    cx: 462,
    label: 'Tree 16',
    rootLabel: 'R₁₆',
    bitRange: 'bits 160–169',
  },
] as const

type ShownTree = (typeof SHOWN_TREES)[number]

/** First 170 bits of bytes 0 to 21 of the digest split into 10-bit slices, each
 *  picking a leaf in its tree, and the 17 roots hashed into the FORS public key. */
export function ForsForest({ leaves }: { leaves: number[] }) {
  return (
    <div className="overflow-x-auto rounded-md bg-surface-primary p-2 md:p-3">
      <svg
        viewBox="0 0 680 310"
        className="block h-auto w-full min-w-[540px]"
        role="img"
        aria-label="First 170 bits of bytes 0 to 21 of the 32-byte Keccak-256 message digest split into 17 10-bit slices, each picking one leaf in one of 17 height-10 Merkle trees whose roots hash into one 20-byte FORS public key"
      >
        {/* Top FORS public key box centered over the 17 trees (cx = 268) */}
        <rect
          x={96}
          y={8}
          width={344}
          height={36}
          rx={6}
          className="fill-brand/15 stroke-brand"
          strokeWidth={1.75}
        />
        <text
          x={268}
          y={23}
          textAnchor="middle"
          className="fill-primary font-semibold text-[10.5px] uppercase tracking-wide"
        >
          FORS PUBLIC KEY ({N} B)
        </text>
        <text
          x={268}
          y={37}
          textAnchor="middle"
          className="fill-secondary text-[10px]"
        >
          Fixed value signed by Level 3’s bottom one-time key
        </text>

        {/* Clean collector bus merging the 17 roots into the FORS public key */}
        <line
          x1={74}
          y1={64}
          x2={462}
          y2={64}
          className="stroke-primary/50"
          strokeWidth={1.35}
        />
        {SHOWN_TREES.map((t) => (
          <line
            key={t.index}
            x1={t.cx}
            y1={86}
            x2={t.cx}
            y2={64}
            className="stroke-primary/50"
            strokeWidth={1.35}
          />
        ))}
        <line
          x1={268}
          y1={64}
          x2={268}
          y2={46}
          className="stroke-primary"
          strokeWidth={1.5}
        />
        <polygon points="264,50 272,50 268,44" className="fill-primary" />
        <text x={280} y={58} className="fill-secondary font-mono text-[10px]">
          th(P, FORS_ROOTS, R₀ | … | R₁₆)
        </text>

        {/* 4 shown Merkle trees (Trees 0, 1, 2, ..., 16) aligned directly over their 10-bit slices */}
        {SHOWN_TREES.map((tree) => (
          <ForsTree
            key={tree.index}
            tree={tree}
            leaf={leaves[tree.index] ?? 0}
          />
        ))}

        {/* Ellipsis for Trees 3..15 */}
        <text
          x={376}
          y={132}
          textAnchor="middle"
          className="fill-secondary font-semibold text-[14px]"
        >
          …
        </text>
        <text
          x={376}
          y={149}
          textAnchor="middle"
          className="fill-secondary text-[10px]"
        >
          13 more trees
        </text>
        <text
          x={376}
          y={162}
          textAnchor="middle"
          className="fill-secondary text-[10px]"
        >
          (Trees 3–15)
        </text>

        {/* Bottom 32-byte (256-bit) digest bar: BYTES 0-21 with exact 10-bit slices */}
        <rect
          x={20}
          y={224}
          width={496}
          height={64}
          rx={6}
          className="fill-brand/10 stroke-brand"
          strokeWidth={1.5}
        />
        {SHOWN_TREES.map((t) => {
          const leaf = leaves[t.index] ?? 0
          const bits10 = leaf.toString(2).padStart(FORS_HEIGHT, '0')
          return (
            <g key={`slice-${t.index}`}>
              <rect
                x={t.cx - 46}
                y={230}
                width={92}
                height={34}
                rx={4}
                className="fill-surface-primary stroke-brand/60"
                strokeWidth={1}
              />
              <text
                x={t.cx}
                y={243}
                textAnchor="middle"
                className="fill-secondary text-[9.5px]"
              >
                {t.bitRange}
              </text>
              <text
                x={t.cx}
                y={257}
                textAnchor="middle"
                className="fill-brand font-mono font-semibold text-[9.5px]"
              >
                {bits10}
              </text>
            </g>
          )
        })}
        <text
          x={376}
          y={251}
          textAnchor="middle"
          className="fill-secondary font-semibold text-[13px]"
        >
          …
        </text>
        <text
          x={268}
          y={280}
          textAnchor="middle"
          className="fill-primary font-semibold text-[10px] uppercase tracking-wide"
        >
          BYTES 0–21 (FIRST 170 BITS){DOT_SEPARATOR}17 × 10-bit FORS slices
        </text>

        {/* BYTES 22-26 (30-bit idx) */}
        <rect
          x={522}
          y={224}
          width={82}
          height={64}
          rx={6}
          className="fill-primary/10 stroke-primary"
          strokeWidth={1.25}
        />
        <text
          x={563}
          y={246}
          textAnchor="middle"
          className="fill-primary font-semibold text-[9.5px] uppercase tracking-wide"
        >
          BYTES 22–26
        </text>
        <text
          x={563}
          y={262}
          textAnchor="middle"
          className="fill-secondary text-[10px]"
        >
          30-bit idx
        </text>
        <text
          x={563}
          y={276}
          textAnchor="middle"
          className="fill-secondary text-[9.5px]"
        >
          picks FORS
        </text>

        {/* BYTES 27-31 (unused) */}
        <rect
          x={610}
          y={224}
          width={56}
          height={64}
          rx={6}
          className="fill-surface-tertiary stroke-divider"
          strokeWidth={1.1}
        />
        <text
          x={638}
          y={252}
          textAnchor="middle"
          className="fill-secondary font-semibold text-[9.5px] uppercase tracking-wide"
        >
          27–31
        </text>
        <text
          x={638}
          y={267}
          textAnchor="middle"
          className="fill-secondary text-[9.5px]"
        >
          unused
        </text>

        <text
          x={340}
          y={304}
          textAnchor="middle"
          className="fill-secondary text-[10px]"
        >
          Full 32-byte (256-bit) Keccak-256 message digest{DOT_SEPARATOR}not
          truncated to {N} bytes
        </text>
      </svg>
    </div>
  )
}

/** One tree, the path from its picked leaf to its root, and the arrow up from its slice. */
function ForsTree({ tree: t, leaf }: { tree: ShownTree; leaf: number }) {
  const half = 42
  const topY = 86
  const botY = 172
  const leafX =
    t.cx - (half - 7) + (leaf / (LEAVES_PER_TREE - 1)) * (2 * (half - 7))
  return (
    <g>
      {/* Tree triangle */}
      <polygon
        points={`${t.cx},${topY} ${t.cx - half},${botY} ${t.cx + half},${botY}`}
        className="fill-surface-secondary stroke-divider"
        strokeWidth={1.25}
      />

      {/* Active authentication path from picked leaf up to root */}
      <line
        x1={leafX}
        y1={botY}
        x2={t.cx}
        y2={topY}
        className="stroke-brand"
        strokeWidth={2}
      />

      {/* Small sibling ticks along the path (schematic for 10 siblings) */}
      {[0.25, 0.5, 0.75].map((frac) => {
        const px = leafX + (t.cx - leafX) * frac
        const py = botY + (topY - botY) * frac
        const dir = px <= t.cx ? 1 : -1
        return (
          <circle
            key={frac}
            cx={px + dir * 9}
            cy={py}
            r={2.3}
            className="fill-primary"
          />
        )
      })}

      {/* Root dot + label */}
      <circle cx={t.cx} cy={topY} r={3.8} className="fill-brand" />
      <text
        x={t.cx + 10}
        y={topY + 4}
        className="fill-primary font-mono font-semibold text-[10px]"
      >
        {t.rootLabel}
      </text>

      {/* Picked leaf dot */}
      <circle cx={leafX} cy={botY} r={3.8} className="fill-brand" />

      {/* Tree name + picked leaf number */}
      <text
        x={t.cx}
        y={188}
        textAnchor="middle"
        className="fill-primary font-semibold text-[10.5px]"
      >
        {t.label}
      </text>
      <text
        x={t.cx}
        y={201}
        textAnchor="middle"
        className="fill-brand font-mono font-semibold text-[10px]"
      >
        leaf #{leaf}
      </text>

      {/* Direct vertical arrow from this tree's 10-bit digest slice up to its leaf */}
      <line
        x1={t.cx}
        y1={230}
        x2={t.cx}
        y2={208}
        className="stroke-brand"
        strokeWidth={1.25}
      />
      <polygon
        points={`${t.cx - 3.5},212 ${t.cx + 3.5},212 ${t.cx},206`}
        className="fill-brand"
      />
    </g>
  )
}
