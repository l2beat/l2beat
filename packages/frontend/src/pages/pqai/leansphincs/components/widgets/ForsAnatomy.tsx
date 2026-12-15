import { useMemo, useState } from 'react'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { formatCount } from '../../../format'
import { concatBytes, toHex } from '../../crypto/bytes'
import {
  FORS_HEIGHT,
  FORS_TREES,
  N,
  PREFIX_LEN,
  permutations,
  TREE_OPENING_SIZE,
} from '../../crypto/constants'
import { digestLeaves } from '../../crypto/digest'
import { keccak256 } from '../../crypto/keccak'
import { Field, Pill, WidgetFrame } from './ui'

const MESSAGES = [
  'Send 1 ETH to Alice',
  'Swap 500 USDC for ETH',
  'Approve Uniswap router',
  'Vote yes on proposal #42',
  'Bridge 2 ETH to Arbitrum',
]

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
    index: 15,
    cx: 462,
    label: 'Tree 15',
    rootLabel: 'R₁₅',
    bitRange: 'bits 150–159',
  },
] as const

const FORS_BYTES = FORS_TREES * TREE_OPENING_SIZE
const LEAVES_PER_TREE = 2 ** FORS_HEIGHT
const FORS_ROOTS_PERMS = permutations(PREFIX_LEN + FORS_TREES * N)
const FORS_VERIFY_PERMS = FORS_TREES * (1 + FORS_HEIGHT) + FORS_ROOTS_PERMS

/** Interactive diagram of one FORS instance: 32-byte digest -> 16 × 10-bit slices -> 16 trees -> 18-byte FORS public key. */
export function ForsAnatomy() {
  const [messageIdx, setMessageIdx] = useState(0)
  const message = MESSAGES[messageIdx] ?? MESSAGES[0] ?? 'Send 1 ETH to Alice'

  const { digest, leaves } = useMemo(() => {
    const d = keccak256(
      concatBytes(
        new TextEncoder().encode('leanSPHINCS-fors-demo:'),
        new TextEncoder().encode(message),
      ),
    )
    return { digest: d, leaves: digestLeaves(d) }
  }, [message])

  const forsFirst5Hex = toHex(digest.subarray(0, 5))
  const forsRestHex = toHex(digest.subarray(5, 20)).slice(2)
  const idxHex = toHex(digest.subarray(20, 24)).slice(2)
  const unusedHex = toHex(digest.subarray(24, 32)).slice(2)

  // First 5 bytes = 10 hex nibbles = 40 bits = exact 4 FORS trees (Trees 0–3).
  const first10Nibbles = forsFirst5Hex.slice(2).split('')
  const first40Bits = first10Nibbles.flatMap((nibble) =>
    Number.parseInt(nibble, 16).toString(2).padStart(4, '0').split(''),
  )

  return (
    <WidgetFrame
      title="How one FORS instance signs a 32-byte message digest"
      hint="Click to hash a different message. Each tree reads its own 10-bit slice from bytes 0–19 of the 32-byte Keccak-256 digest to pick one leaf (0–1,023), yet every tree still climbs to its fixed root and hashes into the exact same 18-byte FORS public key."
    >
      <div className="flex flex-wrap items-center gap-2">
        <Pill
          variant="primary"
          onClick={() => setMessageIdx((i) => (i + 1) % MESSAGES.length)}
        >
          Hash another message
        </Pill>
        <span className="font-mono text-label-value-13 text-secondary">
          “{message}”
        </span>
      </div>

      <div className="flex flex-col gap-3 rounded-md bg-surface-primary p-3">
        <Field
          label="32-byte Keccak-256 digest"
          detail={`bytes 0–19 FORS leaves${DOT_SEPARATOR}bytes 20–23 which FORS (idx)${DOT_SEPARATOR}bytes 24–31 unused`}
        >
          <code className="break-all font-mono text-[0.8125rem] leading-5">
            <span className="rounded-sm bg-brand/15 px-0.5 font-semibold text-brand">
              {forsFirst5Hex}
            </span>
            <span className="font-semibold text-brand">{forsRestHex}</span>
            <span className="font-semibold text-primary">{idxHex}</span>
            <span className="text-secondary">{unusedHex}</span>
          </code>
        </Field>

        <div className="overflow-x-auto border-divider border-t pt-2.5">
          <p className="mb-1.5 text-label-value-12 text-secondary">
            Zooming into the highlighted first 5 bytes (40 bits = Trees 0–3,
            repeated 4× across bytes 0–19):
          </p>
          <div className="grid min-w-[520px] grid-cols-[repeat(40,minmax(12px,1fr))] gap-y-1 text-center font-mono">
            {/* Row 1: 10 hex digits (each spans 4 bit columns) */}
            {first10Nibbles.map((nibble, i) => (
              <span
                key={`hex-${i}`}
                style={{ gridColumn: `${i * 4 + 1} / span 4`, gridRow: 1 }}
                className="mx-0.5 rounded-[2px] bg-surface-secondary py-0.5 font-semibold text-[11px] text-primary"
              >
                {nibble}
              </span>
            ))}
            {/* Row 2: 40 individual bits, tinted in alternating 10-bit FORS chunks */}
            {first40Bits.map((bit, i) => {
              const treeIdx = Math.floor(i / 10)
              const even = treeIdx % 2 === 0
              return (
                <span
                  key={`bit-${i}`}
                  style={{ gridColumn: i + 1, gridRow: 2 }}
                  className={
                    even
                      ? 'bg-brand py-0.5 text-[10px] text-white first:rounded-l-[2px]'
                      : 'bg-brand/55 py-0.5 text-[10px] text-white'
                  }
                >
                  {bit}
                </span>
              )
            })}
            {/* Row 3: 4 FORS leaf indices (each spans 10 bit columns) */}
            {[0, 1, 2, 3].map((treeIdx) => (
              <span
                key={`leaf-${treeIdx}`}
                style={{
                  gridColumn: `${treeIdx * 10 + 1} / span 10`,
                  gridRow: 3,
                }}
                className="mx-0.5 rounded-[2px] bg-brand/10 py-0.5 font-sans text-[10.5px] text-primary"
              >
                <span className="font-semibold">T{treeIdx}</span> →{' '}
                <span className="font-mono font-semibold text-brand">
                  #{leaves[treeIdx]}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-md bg-surface-primary p-2 md:p-3">
        <svg
          viewBox="0 0 680 310"
          className="block h-auto w-full min-w-[540px]"
          role="img"
          aria-label="Bytes 0 to 19 of the 32-byte Keccak-256 message digest split into 16 10-bit slices, each picking one leaf in one of 16 height-10 Merkle trees whose roots hash into one 18-byte FORS public key"
        >
          {/* Top FORS public key box centered over the 16 trees (cx = 268) */}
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

          {/* Clean collector bus merging the 16 roots into the FORS public key */}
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
            Keccak-256(R₀ | R₁ | … | R₁₅)
          </text>

          {/* 4 shown Merkle trees (Trees 0, 1, 2, ..., 15) aligned directly over their 10-bit slices */}
          {SHOWN_TREES.map((t) => {
            const leaf = leaves[t.index] ?? 0
            const half = 42
            const topY = 86
            const botY = 172
            const leafX =
              t.cx -
              (half - 7) +
              (leaf / (LEAVES_PER_TREE - 1)) * (2 * (half - 7))
            return (
              <g key={t.index}>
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
          })}

          {/* Ellipsis for Trees 3..14 */}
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
            12 more trees
          </text>
          <text
            x={376}
            y={162}
            textAnchor="middle"
            className="fill-secondary text-[10px]"
          >
            (Trees 3–14)
          </text>

          {/* Bottom 32-byte (256-bit) digest bar: BYTES 0-19 with exact 10-bit slices */}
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
            BYTES 0–19 (160 BITS){DOT_SEPARATOR}16 × 10-bit FORS slices
          </text>

          {/* BYTES 20-23 (28-bit idx) */}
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
            BYTES 20–23
          </text>
          <text
            x={563}
            y={262}
            textAnchor="middle"
            className="fill-secondary text-[10px]"
          >
            28-bit idx
          </text>
          <text
            x={563}
            y={276}
            textAnchor="middle"
            className="fill-secondary text-[9.5px]"
          >
            picks FORS
          </text>

          {/* BYTES 24-31 (unused) */}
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
            24–31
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
            truncated to 18 bytes
          </text>
        </svg>
      </div>

      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-label-value-13">
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="size-2.5 rounded-full bg-brand" />
          <span>Revealed leaf secret &amp; climbing path</span>
        </li>
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="size-2.5 rounded-full bg-primary" />
          <span>10 Merkle siblings per tree</span>
        </li>
      </ul>

      <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="flex flex-col gap-0.5 rounded-md bg-surface-primary p-3">
          <dt className="font-semibold text-label-value-12 text-primary uppercase">
            One tree opening
          </dt>
          <dd className="font-bold text-label-value-16 tabular-nums">
            {TREE_OPENING_SIZE} B
          </dd>
          <dd className="text-paragraph-13 text-secondary">
            1 secret ({N} B) + 10 siblings ({10 * N} B)
          </dd>
        </div>
        <div className="flex flex-col gap-0.5 rounded-md bg-surface-primary p-3">
          <dt className="font-semibold text-label-value-12 text-primary uppercase">
            All {FORS_TREES} trees
          </dt>
          <dd className="font-bold text-label-value-16 tabular-nums">
            {formatCount(FORS_BYTES)} B
          </dd>
          <dd className="text-paragraph-13 text-secondary">
            {FORS_TREES} × {TREE_OPENING_SIZE} B (56% of the signature)
          </dd>
        </div>
        <div className="flex flex-col gap-0.5 rounded-md bg-surface-primary p-3">
          <dt className="font-semibold text-label-value-12 text-primary uppercase">
            Verification work
          </dt>
          <dd className="font-bold text-label-value-16 tabular-nums">
            {FORS_VERIFY_PERMS} perms
          </dd>
          <dd className="text-paragraph-13 text-secondary">
            {FORS_TREES} × {1 + FORS_HEIGHT} tree hashes + {FORS_ROOTS_PERMS}{' '}
            root compression
          </dd>
        </div>
      </dl>
    </WidgetFrame>
  )
}
