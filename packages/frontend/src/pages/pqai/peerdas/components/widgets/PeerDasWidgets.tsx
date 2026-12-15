import { useState } from 'react'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { Pill, WidgetFrame } from '../../../leansphincs/components/widgets/ui'
import {
  blobpoolBandwidth,
  computePathSteps,
  formatBinaryBytes,
  lagrangeEvaluate,
} from '../../math'

/* ============================================================================
 * Widget 0 (Level 1): Interactive Polynomial Erasure Coding Visualizer
 * ========================================================================== */

const POLY_MODES = {
  line: {
    label: 'Line (2 data → 4 points)',
    k: 2,
    formula: 'P(x) = 5 + 3x',
    points: [
      { x: 0, y: 5 },
      { x: 1, y: 8 },
      { x: 2, y: 11 },
      { x: 3, y: 14 },
    ],
    corruptY: 4,
    defaultErased: [0, 2],
  },
  parabola: {
    label: 'Parabola (3 data → 6 points)',
    k: 3,
    formula: 'P(x) = 13 − 6x + x²',
    points: [
      { x: 0, y: 13 },
      { x: 1, y: 8 },
      { x: 2, y: 5 },
      { x: 3, y: 4 },
      { x: 4, y: 5 },
      { x: 5, y: 8 },
    ],
    corruptY: 16,
    defaultErased: [0, 2, 4],
  },
} as const

type PolyModeKey = keyof typeof POLY_MODES

const SVG_W = 600
const SVG_H = 248
const PAD_L = 40
const PAD_R = 24
const PAD_T = 26
const PAD_B = 34
const PLOT_W = SVG_W - PAD_L - PAD_R
const PLOT_H = SVG_H - PAD_T - PAD_B
const Y_MAX = 18

function sampleCurvePath(
  evalFn: (x: number) => number,
  maxX: number,
  toSvgX: (x: number) => number,
  toSvgY: (y: number) => number,
): string {
  const steps = 60
  const cmds: string[] = []
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * maxX
    const y = Math.max(-2, Math.min(Y_MAX + 2, evalFn(x)))
    cmds.push(
      `${i === 0 ? 'M' : 'L'}${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`,
    )
  }
  return cmds.join(' ')
}

export function PolynomialErasureWidget() {
  const [modeKey, setModeKey] = useState<PolyModeKey>('line')
  const [erased, setErased] = useState<number[]>([0, 2])
  const [corrupted, setCorrupted] = useState(false)

  const cfg = POLY_MODES[modeKey]
  const total = cfg.points.length
  const maxX = total - 1
  const toSvgX = (x: number) => PAD_L + (x / maxX) * PLOT_W
  const toSvgY = (y: number) => PAD_T + PLOT_H - (y / Y_MAX) * PLOT_H

  const switchMode = (next: PolyModeKey) => {
    setModeKey(next)
    setErased([...POLY_MODES[next].defaultErased])
    setCorrupted(false)
  }

  const togglePoint = (idx: number) => {
    setErased((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx],
    )
  }

  const activePoints = cfg.points.map((pt, idx) =>
    corrupted && idx === total - 1 ? { x: pt.x, y: cfg.corruptY } : pt,
  )
  const kept = activePoints.filter((_, idx) => !erased.includes(idx))
  const canRecover = kept.length >= cfg.k
  const corruptedKept = corrupted && !erased.includes(total - 1)

  // Build curves to display
  const truePath = sampleCurvePath(
    (x) => lagrangeEvaluate(cfg.points.slice(0, cfg.k), x),
    maxX,
    toSvgX,
    toSvgY,
  )

  const recoveredPath =
    canRecover && !corruptedKept
      ? sampleCurvePath(
          (x) => lagrangeEvaluate(kept.slice(0, cfg.k), x),
          maxX,
          toSvgX,
          toSvgY,
        )
      : null

  // Conflicting curve when corrupted point is included in reconstruction
  const conflictPath =
    canRecover && corruptedKept
      ? sampleCurvePath(
          (x) => lagrangeEvaluate(kept.slice(-cfg.k), x),
          maxX,
          toSvgX,
          toSvgY,
        )
      : null

  // Ghost curves fanning through the surviving points when fewer than k remain
  const ghostPaths: string[] = []
  if (!canRecover) {
    const missingXs = cfg.points
      .map((p) => p.x)
      .filter((x) => !kept.some((kpt) => kpt.x === x))
    const anchorOffsets = [-5, 1, 7]
    for (const offset of anchorOffsets) {
      const synthetic: { x: number; y: number }[] = [...kept]
      for (let i = 0; i < cfg.k - kept.length; i++) {
        const mx = missingXs[i]
        if (mx === undefined) break
        const baseY = cfg.points[mx]?.y ?? 8
        synthetic.push({
          x: mx,
          y: Math.max(
            1,
            Math.min(Y_MAX - 1, baseY + offset * (i === 0 ? 1 : -0.6)),
          ),
        })
      }
      ghostPaths.push(
        sampleCurvePath(
          (x) => lagrangeEvaluate(synthetic, x),
          maxX,
          toSvgX,
          toSvgY,
        ),
      )
    }
  }

  const splitX = toSvgX(cfg.k - 0.5)

  return (
    <WidgetFrame
      title="Try it: How a polynomial turns k numbers into 2k recoverable points"
      hint="Click any point to erase or restore it. Any half of the points lock in the exact curve, while erasing more than half leaves infinitely many curves."
    >
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(POLY_MODES) as PolyModeKey[]).map((key) => (
          <Pill
            key={key}
            selected={modeKey === key}
            onClick={() => switchMode(key)}
          >
            {POLY_MODES[key].label}
          </Pill>
        ))}
        <Pill
          selected={corrupted}
          onClick={() => {
            setCorrupted((v) => !v)
            setErased((prev) => prev.filter((x) => x !== total - 1))
          }}
        >
          Corrupt last point (off-curve)
        </Pill>
      </div>

      <div className="rounded-md bg-surface-primary p-2 sm:p-3">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label="Interactive polynomial erasure coding plot"
        >
          {/* Horizontal grid lines & plain axis labels (DESIGN.md) */}
          {[0, 6, 12, 18].map((yVal) => {
            const py = toSvgY(yVal)
            return (
              <g key={yVal}>
                <line
                  x1={PAD_L}
                  y1={py}
                  x2={SVG_W - PAD_R}
                  y2={py}
                  className="stroke-divider"
                  strokeWidth={1}
                />
                <text
                  x={PAD_L - 8}
                  y={py + 4}
                  textAnchor="end"
                  className="fill-secondary font-mono text-[11px]"
                >
                  {yVal}
                </text>
              </g>
            )
          })}

          {/* Vertical divider between systematic (original) and parity (redundant) halves */}
          <line
            x1={splitX}
            y1={PAD_T - 8}
            x2={splitX}
            y2={PAD_T + PLOT_H}
            className="stroke-divider"
            strokeWidth={1}
            strokeDasharray="4 4"
          />
          <text
            x={(PAD_L + splitX) / 2}
            y={14}
            textAnchor="middle"
            className="fill-secondary font-semibold text-[10px] uppercase tracking-wider"
          >
            Systematic (raw data)
          </text>
          <text
            x={(splitX + SVG_W - PAD_R) / 2}
            y={14}
            textAnchor="middle"
            className="fill-secondary font-semibold text-[10px] uppercase tracking-wider"
          >
            Parity (extra evaluations)
          </text>

          {/* Ghost curves when fewer than k points survive */}
          {ghostPaths.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              className="stroke-negative"
              strokeWidth={1.75}
              strokeOpacity={0.55}
              strokeDasharray="5 4"
            />
          ))}

          {/* Original true curve (faint reference when unrecoverable or conflicted) */}
          {(conflictPath || !canRecover) && (
            <path
              d={truePath}
              fill="none"
              className="stroke-divider"
              strokeWidth={2}
              strokeDasharray="3 3"
            />
          )}

          {/* Reconstructed unique curve */}
          {recoveredPath && (
            <path
              d={recoveredPath}
              fill="none"
              className={erased.length > 0 ? 'stroke-positive' : 'stroke-brand'}
              strokeWidth={2.5}
            />
          )}

          {/* Conflicting curve when a corrupted point is kept */}
          {conflictPath && (
            <path
              d={conflictPath}
              fill="none"
              className="stroke-negative"
              strokeWidth={2.5}
              strokeDasharray="6 4"
            />
          )}

          {/* Points (click to erase/restore) */}
          {activePoints.map((pt, idx) => {
            const isErased = erased.includes(idx)
            const isCorruptPt = corrupted && idx === total - 1
            const cx = toSvgX(pt.x)
            const cy = toSvgY(pt.y)
            return (
              <g
                key={idx}
                onClick={() => togglePoint(idx)}
                className="cursor-pointer"
              >
                {/* Invisible hit target for easy tapping */}
                <circle cx={cx} cy={cy} r={16} fill="transparent" />
                {isErased ? (
                  <>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={7}
                      className={cn(
                        'fill-surface-primary',
                        canRecover && !corruptedKept
                          ? 'stroke-positive'
                          : 'stroke-negative',
                      )}
                      strokeWidth={2}
                      strokeDasharray="3 2"
                    />
                    <text
                      x={cx}
                      y={cy - 12}
                      textAnchor="middle"
                      className={cn(
                        'font-mono font-semibold text-[11px]',
                        canRecover && !corruptedKept
                          ? 'fill-positive'
                          : 'fill-negative',
                      )}
                    >
                      {canRecover && !corruptedKept ? `${pt.y}` : '?'}
                    </text>
                  </>
                ) : (
                  <>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={7}
                      className={
                        isCorruptPt
                          ? 'fill-negative stroke-surface-primary'
                          : idx < cfg.k
                            ? 'fill-brand stroke-surface-primary'
                            : 'fill-link stroke-surface-primary'
                      }
                      strokeWidth={2}
                    />
                    <text
                      x={cx}
                      y={cy - 12}
                      textAnchor="middle"
                      className="fill-primary font-mono font-semibold text-[11px]"
                    >
                      {pt.y}
                    </text>
                  </>
                )}
                <text
                  x={cx}
                  y={SVG_H - 10}
                  textAnchor="middle"
                  className="fill-secondary font-mono text-[11px]"
                >
                  x={pt.x}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {activePoints.map((pt, idx) => {
          const isErased = erased.includes(idx)
          return (
            <button
              key={idx}
              type="button"
              onClick={() => togglePoint(idx)}
              className={cn(
                'h-7 cursor-pointer rounded border px-2 font-mono font-semibold text-[12px] tabular-nums transition-colors',
                isErased
                  ? 'border-divider border-dashed bg-surface-secondary text-secondary'
                  : 'border-divider bg-surface-primary text-primary hover:bg-surface-tertiary',
              )}
            >
              x={pt.x}: {isErased ? 'erased' : pt.y}
            </button>
          )
        })}
      </div>

      <div className="rounded-md bg-surface-primary p-3 text-paragraph-13">
        {corruptedKept ? (
          <p>
            <strong className="text-negative">
              Off-curve point breaks codeword validity:
            </strong>{' '}
            point x={total - 1} was moved off {cfg.formula} to y={cfg.corruptY}.
            Different subsets of {cfg.k} points now reconstruct conflicting
            polynomials, which is why Job 2 (codeword binding) is essential.
          </p>
        ) : canRecover ? (
          <p>
            <strong className="text-positive">
              Unique polynomial recovered ({kept.length} of {total} points
              kept):
            </strong>{' '}
            Lagrange interpolation locks in {cfg.formula}
            {erased.length > 0
              ? ` and recovers every erased point (${erased.map((i) => `x=${i} → ${cfg.points[i]?.y}`).join(', ')}) exactly.`
              : '. Click any point above to erase it and watch it stay pinned on the curve.'}
          </p>
        ) : (
          <p>
            <strong className="text-negative">
              Unrecoverable ({kept.length} of {total} points kept, need at least{' '}
              {cfg.k}):
            </strong>{' '}
            infinitely many degree &lt; {cfg.k} polynomials pass through the
            remaining {kept.length === 1 ? 'point' : 'points'} (shown in dashed
            red), so the missing values cannot be determined.
          </p>
        )}
      </div>
    </WidgetFrame>
  )
}

/* ============================================================================
 * Widget 1: Fake Merkle Blob Attack
 * ========================================================================== */

export function FakeBlobAttackWidget() {
  const [mode, setMode] = useState<'honest' | 'fake'>('honest')
  const [withStark, setWithStark] = useState(false)
  const [sampled, setSampled] = useState<number[]>([1, 5, 10, 14])

  const toggleCol = (idx: number) => {
    setSampled((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx],
    )
  }

  const resample = () => {
    const picked = new Set<number>()
    while (picked.size < 4) {
      picked.add(Math.floor(Math.random() * 16))
    }
    setSampled([...picked].sort((a, b) => a - b))
  }

  return (
    <WidgetFrame
      title="Try it: The fake Merkle blob attack"
      hint="Switch between an honest Reed–Solomon codeword and 128 cells of random garbage, then sample columns or enable LeanDA."
    >
      <div className="flex flex-wrap items-center gap-2">
        <Pill selected={mode === 'honest'} onClick={() => setMode('honest')}>
          Honest RS blob
        </Pill>
        <Pill selected={mode === 'fake'} onClick={() => setMode('fake')}>
          Malicious garbage blob
        </Pill>
        <Pill selected={withStark} onClick={() => setWithStark((v) => !v)}>
          + LeanDA STARK check
        </Pill>
        <button
          type="button"
          onClick={resample}
          className="h-8 cursor-pointer rounded-md border border-divider bg-surface-primary px-2.5 font-medium text-label-value-13 hover:bg-surface-tertiary"
        >
          Sample 4 columns
        </button>
      </div>

      <div className="grid grid-cols-8 gap-1 sm:grid-cols-16">
        {Array.from({ length: 16 }, (_, i) => {
          const isSampled = sampled.includes(i)
          const isParity = i >= 8
          return (
            <button
              key={i}
              type="button"
              onClick={() => toggleCol(i)}
              title={`Columns ${i * 8}–${i * 8 + 7} (${isParity ? 'parity' : 'systematic'})`}
              className={cn(
                'cursor-pointer rounded border px-1 py-1.5 text-center font-mono font-semibold text-[11px] tabular-nums transition-colors',
                isParity && 'border-dashed',
                isSampled
                  ? 'border-positive bg-positive/15 text-positive'
                  : 'border-divider bg-surface-primary text-primary hover:bg-surface-tertiary',
              )}
            >
              {i * 8}
            </button>
          )
        })}
      </div>

      <p className="text-paragraph-12 text-secondary">
        {[
          'Solid border = systematic half (cells 0–63)',
          'Dashed border = parity extension (cells 64–127)',
          'Click any column to toggle sampling',
        ].join(DOT_SEPARATOR)}
      </p>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-md bg-surface-primary p-3">
          <span className="block font-semibold text-label-value-12 text-primary uppercase">
            PeerDAS sampling (Job 1)
          </span>
          {sampled.length === 0 ? (
            <p className="mt-1 font-semibold text-label-value-13 text-warning">
              Select at least one column to sample.
            </p>
          ) : (
            <>
              <p className="mt-1 font-semibold text-label-value-13 text-positive">
                {sampled.length}/{sampled.length} Merkle paths valid
              </p>
              <p className="mt-0.5 text-paragraph-13 text-secondary">
                Every sampled 2 KiB cell hashes cleanly up to the 32 B Merkle
                root
                {mode === 'fake'
                  ? ', even though the cells are unrecoverable garbage.'
                  : '.'}
              </p>
            </>
          )}
        </div>

        <div className="rounded-md bg-surface-primary p-3">
          <span className="block font-semibold text-label-value-12 text-primary uppercase">
            Recovery &amp; L1 acceptance (Job 2)
          </span>
          {mode === 'honest' ? (
            <>
              <p className="mt-1 font-semibold text-label-value-13 text-positive">
                Reconstructable from any 64 cells
              </p>
              <p className="mt-0.5 text-paragraph-13 text-secondary">
                {withStark
                  ? 'LeanDA STARK passes both RS checks (< 2^-230 cheating odds).'
                  : 'Honest codeword, though without LeanDA nodes are trusting the builder.'}
              </p>
            </>
          ) : withStark ? (
            <>
              <p className="mt-1 font-semibold text-label-value-13 text-positive">
                Attack blocked before inclusion
              </p>
              <p className="mt-0.5 text-paragraph-13 text-secondary">
                LeanDA STARK fails the Reed–Solomon checks, so the block is
                rejected even though every Merkle path was valid.
              </p>
            </>
          ) : (
            <>
              <p className="mt-1 font-semibold text-label-value-13 text-negative">
                Attack succeeds: blob unrecoverable
              </p>
              <p className="mt-0.5 text-paragraph-13 text-secondary">
                PeerDAS sampling passed, yet 64 cells cannot reconstruct the
                other 64. Turn on “+ LeanDA STARK check” to block it.
              </p>
            </>
          )}
        </div>
      </div>
    </WidgetFrame>
  )
}

/* ============================================================================
 * Widget 2: Depth-7 Cell Authentication Path Explorer
 * ========================================================================== */

function previewDigest(label: string): string {
  let h = 0x811c9dc5
  for (let i = 0; i < label.length; i++) {
    h ^= label.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  const h2 = Math.imul(h ^ 0x9e3779b9, 0x85ebca6b) >>> 0
  return `0x${h.toString(16).padStart(8, '0').slice(0, 4)}…${h2.toString(16).padStart(8, '0').slice(0, 4)}`
}

export function MerklePathWidget() {
  const [column, setColumn] = useState(42)
  const steps = computePathSteps(column)
  const binary = column.toString(2).padStart(7, '0')
  const isSystematic = column < 64

  return (
    <WidgetFrame
      title="Explore: Depth-7 cell authentication path"
      hint="Pick any column index 0–127 to trace its 7 sibling hashes and left/right bit orientation up to the 32 B Merkle root."
    >
      <div className="flex flex-wrap items-center gap-2">
        <label
          htmlFor="peerdas-col-slider"
          className="font-semibold text-label-value-13 text-primary"
        >
          Column
        </label>
        <input
          id="peerdas-col-slider"
          type="range"
          min={0}
          max={127}
          value={column}
          onChange={(e) => setColumn(Number(e.target.value))}
          className="w-44 accent-brand"
        />
        <span className="rounded bg-brand px-2 py-0.5 font-mono font-semibold text-[12px] text-white tabular-nums">
          {column} (0b{binary})
        </span>
        {[0, 63, 64, 127].map((preset) => (
          <Pill
            key={preset}
            selected={column === preset}
            onClick={() => setColumn(preset)}
          >
            {preset}
          </Pill>
        ))}
      </div>

      <p className="text-paragraph-13 text-secondary">
        <span
          className={cn(
            'mr-2 inline-block rounded px-1.5 py-0.5 font-semibold text-[11px] uppercase',
            isSystematic
              ? 'bg-positive/15 text-positive'
              : 'bg-link/15 text-link',
          )}
        >
          {isSystematic ? 'Systematic half (0–63)' : 'Parity half (64–127)'}
        </span>
        {isSystematic
          ? `Cell ${column} sits in the raw 128 KiB blob (left_root). Its level-6 sibling is right_root, the entire parity half.`
          : `Cell ${column} sits in the Reed–Solomon extension (right_root). Its level-6 sibling is left_root, the raw 128 KiB blob.`}
      </p>

      <div className="flex flex-col gap-1.5">
        {steps.map((step) => {
          const mineLabel =
            step.level === 0
              ? `leaf[${step.position}]`
              : `L${step.level}[${step.position}]`
          const sibLabel = step.isRootMerge
            ? step.sibling === 0
              ? 'left_root (0..63)'
              : 'right_root (64..127)'
            : step.level === 0
              ? `leaf[${step.sibling}]`
              : `L${step.level}[${step.sibling}]`
          const sibHash = previewDigest(`${step.level}:${step.sibling}`)

          const mineChip = (
            <span className="rounded bg-brand px-1.5 py-0.5 font-mono font-semibold text-[11.5px] text-white">
              {mineLabel}
            </span>
          )
          const sibChip = (
            <span className="rounded border border-divider border-dashed bg-surface-secondary px-1.5 py-0.5 font-mono text-[11.5px] text-primary">
              {[sibLabel, sibHash].join(DOT_SEPARATOR)}
            </span>
          )

          return (
            <div
              key={step.level}
              className="grid grid-cols-1 gap-1.5 rounded-md bg-surface-primary px-3 py-2 text-paragraph-13 sm:grid-cols-[84px_1fr_1fr] sm:items-center"
            >
              <span className="font-mono font-semibold text-[12px] text-primary tabular-nums">
                Lvl {step.level}{' '}
                <span className="font-normal text-secondary">
                  (b{step.level}={step.bit})
                </span>
              </span>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-[10px] text-secondary uppercase">
                  Left
                </span>
                {step.bit === 0 ? mineChip : sibChip}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-[10px] text-secondary uppercase">
                  Right
                </span>
                {step.bit === 1 ? mineChip : sibChip}
              </div>
            </div>
          )
        })}

        <div className="rounded-md border border-brand bg-surface-primary px-3 py-2 font-mono text-[12px] text-primary">
          <span className="mr-2 font-bold text-(--accent) uppercase">Root</span>
          {[
            'BlobCommitment = keccak256(0x18000000 || left_root || right_root) → 32 B',
            'BLOBHASH = 0x02 || root[1:]',
          ].join(DOT_SEPARATOR)}
        </div>
      </div>
    </WidgetFrame>
  )
}

/* ============================================================================
 * Widget 3: Reed-Solomon Line & Challenge Folding Playground
 * ========================================================================== */

const SECURITY_BARS = [
  {
    label: ['1 check in GF(2^128)', 'Quantum'].join(DOT_SEPARATOR),
    bits: '57.5 bits',
    pct: 25,
    tone: 'bg-negative',
    text: 'text-negative',
  },
  {
    label: ['1 check in GF(2^128)', 'Classical'].join(DOT_SEPARATOR),
    bits: '115 bits',
    pct: 50,
    tone: 'bg-warning',
    text: 'text-warning',
  },
  {
    label: ['2 checks in GF(2^128)', 'Quantum'].join(DOT_SEPARATOR),
    bits: '115 bits',
    pct: 50,
    tone: 'bg-positive',
    text: 'text-positive',
  },
  {
    label: ['2 checks in GF(2^128)', 'Classical'].join(DOT_SEPARATOR),
    bits: '230 bits',
    pct: 100,
    tone: 'bg-positive',
    text: 'text-positive',
  },
  {
    label: 'leanVM (1 check in GF(2^192))',
    bits: '179 bits',
    pct: 78,
    tone: 'bg-link',
    text: 'text-primary',
  },
] as const

export function RsPlaygroundWidget() {
  const [pts, setPts] = useState<[number, number, number, number]>([
    5, 8, 11, 14,
  ])
  const [z, setZ] = useState(17)
  const [preset, setPreset] = useState<'line' | 'corrupt' | 'both' | 'custom'>(
    'line',
  )

  const [v0, v1, v2, v3] = pts
  const a0 = v0 - 2 * v1 + v2
  const a1 = v1 - 2 * v2 + v3
  const fz = a0 + a1 * z
  const isCodeword = a0 === 0 && a1 === 0

  const applyPreset = (
    name: 'line' | 'corrupt' | 'both',
    next: [number, number, number, number],
  ) => {
    setPreset(name)
    setPts(next)
  }

  const updatePoint = (index: number, raw: string) => {
    const val = Number.parseInt(raw, 10)
    const next: [number, number, number, number] = [...pts]
    next[index] = Number.isNaN(val) ? 0 : val
    setPreset('custom')
    setPts(next)
  }

  return (
    <WidgetFrame
      title="Playground: Fold parity checks into one dot product"
      hint="Edit the 4 points of a miniature rate-1/2 blob (k = 2). Break the straight line and roll random challenges z."
    >
      <div className="flex flex-wrap items-center gap-2">
        <Pill
          selected={preset === 'line'}
          onClick={() => applyPreset('line', [5, 8, 11, 14])}
        >
          Honest line (5, 8, 11, 14)
        </Pill>
        <Pill
          selected={preset === 'corrupt'}
          onClick={() => applyPreset('corrupt', [5, 8, 11, 99])}
        >
          Corrupt v3 → 99
        </Pill>
        <Pill
          selected={preset === 'both'}
          onClick={() => applyPreset('both', [5, 20, 11, 99])}
        >
          Corrupt v1 → 20, v3 → 99
        </Pill>
        <button
          type="button"
          onClick={() => setZ(Math.floor(Math.random() * 997) + 2)}
          className="h-8 cursor-pointer rounded-md border border-divider bg-surface-primary px-2.5 font-medium text-label-value-13 hover:bg-surface-tertiary"
        >
          Roll random z
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {pts.map((val, idx) => (
          <div key={idx} className="rounded-md bg-surface-primary p-2.5">
            <label
              htmlFor={`peerdas-pt-${idx}`}
              className="block font-semibold text-label-value-12 text-primary uppercase"
            >
              v{idx} (x={idx})
            </label>
            <input
              id={`peerdas-pt-${idx}`}
              type="number"
              value={val}
              onChange={(e) => updatePoint(idx, e.target.value)}
              className="mt-1 w-full rounded border border-divider bg-surface-secondary px-2 py-1 font-bold font-mono text-[14px] text-primary tabular-nums"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-1.5 rounded-md bg-surface-primary p-3 font-mono text-[12.5px] text-primary">
        <div>
          Eq 0 (jump 1 = jump 2): α₀ = {v0} − 2·({v1}) + {v2} ={' '}
          <strong>{a0}</strong>
        </div>
        <div>
          Eq 1 (jump 2 = jump 3): α₁ = {v1} − 2·({v2}) + {v3} ={' '}
          <strong>{a1}</strong>
        </div>
        <div className="border-divider border-t pt-1.5">
          Single folded check at <strong>z = {z}</strong>: f(z) = α₀ + α₁·z = (
          {a0}) + ({a1})·({z}) = <strong>{fz}</strong>
        </div>
        <p className="font-sans text-paragraph-13">
          {isCodeword ? (
            <span className="font-semibold text-positive">
              Valid codeword: f(z) = 0 for every z (100% completeness).
            </span>
          ) : fz === 0 ? (
            <span className="font-semibold text-negative">
              Lucky root hit at z = {z}. With 2^128 choices and 2 challenges,
              that happens with probability &lt; 2^-230.
            </span>
          ) : (
            <span className="font-semibold text-positive">
              Caught: f({z}) = {fz} ≠ 0.{' '}
              <span className="font-normal text-secondary">
                {a1 !== 0
                  ? `Only 1 lucky root exists (z = ${(-a0 / a1).toFixed(2)}) out of 2^128.`
                  : 'Zero lucky roots exist, so it is caught for every z.'}
              </span>
            </span>
          )}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-semibold text-label-value-12 text-primary uppercase">
          Grinding security at full blob scale (k = 8,192)
        </span>
        {SECURITY_BARS.map((bar) => (
          <div
            key={bar.label}
            className="grid grid-cols-1 gap-1.5 text-paragraph-12 sm:grid-cols-[210px_1fr_72px] sm:items-center"
          >
            <span className="text-primary">{bar.label}</span>
            <div className="h-2.5 overflow-hidden rounded bg-surface-primary">
              <div
                className={cn('h-full rounded', bar.tone)}
                style={{ width: `${bar.pct}%` }}
              />
            </div>
            <span
              className={cn(
                'font-mono font-semibold tabular-nums sm:text-right',
                bar.text,
              )}
            >
              {bar.bits}
            </span>
          </div>
        ))}
      </div>
    </WidgetFrame>
  )
}

/* ============================================================================
 * Widget 4: Blob-to-Block Batch & Dependency Inspector
 * ========================================================================== */

const BATCH_SCENARIOS = {
  single: {
    label: 'Single 2-blob rollup tx',
    txs: ['Tx A (Base batcher): [root_1, root_2], pays 262,144 blob gas'],
    deps: ['(0x12, root_1, vk)', '(0x12, root_2, vk)'],
    batch:
      '1 LeanDA STARK over [root_1, root_2] with challenges (z0, z1) derived from the batch hash.',
    cl: 'bid.blob_commitments = [root_1, root_2] (2 unique roots), header.blob_gas_used = 262,144.',
  },
  multi: {
    label: '3 rollups in 1 LeanDA batch',
    txs: [
      'Tx A (Base): [root_1, root_2]',
      'Tx B (Arbitrum): [root_3, root_4, root_5]',
      'Tx C (Taiko): [root_6, root_7]',
    ],
    deps: ['7 per-blob LEANDA_SCHEME triples across 3 transactions'],
    batch:
      '1 LeanDA STARK covers all 7 blobs (> MAX_BLOBS_PER_TX = 6), folded into 1 EIP-8288 block aggregate STARK.',
    cl: 'bid.blob_commitments = 7 unique roots (any order), header.blob_gas_used = 917,504.',
  },
  dedup: {
    label: '2 txs sharing 1 blob root',
    txs: [
      'Tx A: [root_1, root_2], pays 262,144 blob gas',
      'Tx B: [root_1] (reuses root_1), pays 131,072 blob gas',
    ],
    deps: [
      'Deduplicated claim set: {(0x12, root_1, vk), (0x12, root_2, vk)}, one claim satisfies both txs',
    ],
    batch:
      '1 LeanDA STARK over [root_1, root_2] (only 2 extended blobs proved).',
    cl: 'bid.blob_commitments = [root_1, root_2]. Only 2 unique CL entries are stored, while header.blob_gas_used is 393,216 for 3 tx references.',
  },
} as const

type ScenarioKey = keyof typeof BATCH_SCENARIOS

export function BatchInspectorWidget() {
  const [scenario, setScenario] = useState<ScenarioKey>('single')
  const s = BATCH_SCENARIOS[scenario]

  return (
    <WidgetFrame
      title="Inspector: How blobs map to dependencies and block aggregation"
      hint="Choose a block scenario to trace commitments from EIP-8141 frame transactions through LeanDA batching to the CL bid."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(BATCH_SCENARIOS) as ScenarioKey[]).map((key) => (
          <Pill
            key={key}
            selected={scenario === key}
            onClick={() => setScenario(key)}
          >
            {BATCH_SCENARIOS[key].label}
          </Pill>
        ))}
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-md bg-surface-primary p-3">
          <span className="block font-semibold text-(--accent) text-label-value-12 uppercase">
            1. EIP-8141 frame transactions
          </span>
          <ul className="mt-1.5 flex flex-col gap-1 text-paragraph-13">
            {s.txs.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-md bg-surface-primary p-3">
          <span className="block font-semibold text-(--accent) text-label-value-12 uppercase">
            2. EIP-8288 dependencies
          </span>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {s.deps.map((d) => (
              <code
                key={d}
                className="rounded bg-surface-secondary px-1.5 py-0.5 font-mono text-[11.5px]"
              >
                {d}
              </code>
            ))}
          </div>
        </div>

        <div className="rounded-md bg-surface-primary p-3">
          <span className="block font-semibold text-(--accent) text-label-value-12 uppercase">
            3. LeanDA batch STARK
          </span>
          <p className="mt-1.5 text-paragraph-13">{s.batch}</p>
        </div>

        <div className="rounded-md bg-surface-primary p-3">
          <span className="block font-semibold text-(--accent) text-label-value-12 uppercase">
            4. CL bid &amp; blob gas
          </span>
          <p className="mt-1.5 text-paragraph-13">{s.cl}</p>
        </div>
      </div>
    </WidgetFrame>
  )
}

/* ============================================================================
 * Widget 5: Sparse Blobpool Bandwidth & the 64-Cell Cliff
 * ========================================================================== */

export function BandwidthCliffWidget() {
  const [blobs, setBlobs] = useState(6)
  const [cells, setCells] = useState(16)

  const bw = blobpoolBandwidth(blobs, cells)
  const maxBytes = Math.max(bw.kzgTotalBytes, bw.pqTotalBytes)

  const kzgDataPct = (bw.dataBytes / maxBytes) * 100
  const kzgProofPct = (bw.kzgProofBytes / maxBytes) * 100
  const pqDataPct = (bw.dataBytes / maxBytes) * 100
  const pqProofPct = (bw.pqProofBytes / maxBytes) * 100

  return (
    <WidgetFrame
      title="Calculator: Sparse Blobpool bandwidth & the 64-cell cliff"
      hint="Drag “Cells fetched per blob” across 64 to watch Merkle paths drop to 0 B once reconstruction kicks in."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-md bg-surface-primary p-3">
          <div className="flex justify-between font-semibold text-label-value-13">
            <label htmlFor="peerdas-blobs-slider">Blobs in transaction</label>
            <span className="font-mono tabular-nums">
              {blobs} {blobs === 1 ? 'blob' : 'blobs'}
            </span>
          </div>
          <input
            id="peerdas-blobs-slider"
            type="range"
            min={1}
            max={6}
            value={blobs}
            onChange={(e) => setBlobs(Number(e.target.value))}
            className="mt-2 w-full accent-brand"
          />
        </div>

        <div className="rounded-md bg-surface-primary p-3">
          <div className="flex justify-between font-semibold text-label-value-13">
            <label htmlFor="peerdas-cells-slider">
              Cells fetched / blob (1–128)
            </label>
            <span className="font-mono tabular-nums">
              {cells} {cells === 1 ? 'cell' : 'cells'}
            </span>
          </div>
          <input
            id="peerdas-cells-slider"
            type="range"
            min={1}
            max={128}
            value={cells}
            onChange={(e) => setCells(Number(e.target.value))}
            className="mt-2 w-full accent-brand"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="rounded-md bg-surface-primary p-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-label-value-13">
            <span className="font-semibold text-primary">
              {['Today', 'KZG (eth/70)'].join(DOT_SEPARATOR)}
            </span>
            <span className="font-mono font-semibold tabular-nums">
              {formatBinaryBytes(bw.kzgTotalBytes)}{' '}
              <span className="font-normal text-secondary">
                ({formatBinaryBytes(bw.dataBytes)} cells +{' '}
                {formatBinaryBytes(bw.kzgProofBytes)} proofs)
              </span>
            </span>
          </div>
          <div className="mt-2 flex h-3.5 overflow-hidden rounded bg-surface-secondary">
            <div
              className="h-full bg-link"
              style={{ width: `${kzgDataPct}%` }}
            />
            <div
              className="h-full bg-brand"
              style={{ width: `${kzgProofPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-md bg-surface-primary p-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-label-value-13">
            <span className="flex items-center gap-2 font-semibold text-primary">
              {['EIP-8479', 'PQ PeerDAS (eth/76)'].join(DOT_SEPARATOR)}
              <span
                className={cn(
                  'rounded px-1.5 py-0.5 font-semibold text-[11px] uppercase tabular-nums',
                  bw.deltaBytes <= 0
                    ? 'bg-positive/15 text-positive'
                    : 'bg-warning/15 text-warning',
                )}
              >
                {bw.deltaBytes <= 0
                  ? `${bw.deltaPct.toFixed(1)}% vs KZG (smaller)`
                  : `+${bw.deltaPct.toFixed(1)}% vs KZG`}
              </span>
            </span>
            <span className="font-mono font-semibold tabular-nums">
              {formatBinaryBytes(bw.pqTotalBytes)}{' '}
              <span className="font-normal text-secondary">
                ({formatBinaryBytes(bw.dataBytes)} cells +{' '}
                {formatBinaryBytes(bw.pqProofBytes)} paths)
              </span>
            </span>
          </div>
          <div className="mt-2 flex h-3.5 overflow-hidden rounded bg-surface-secondary">
            <div
              className="h-full bg-link"
              style={{ width: `${pqDataPct}%` }}
            />
            <div
              className="h-full bg-brand"
              style={{ width: `${pqProofPct}%` }}
            />
          </div>
        </div>
      </div>

      <p className="text-paragraph-13 text-secondary">
        {bw.pathsOmitted ? (
          <>
            <strong className="text-primary">
              Path omission active (≥ 64 cells):
            </strong>{' '}
            <code>authentication_paths</code> is empty (0 B). The receiver
            reconstructs all 256 KiB per blob and verifies the 32 B Merkle root
            directly, saving {formatBinaryBytes(bw.kzgProofBytes)} compared to
            KZG.
          </>
        ) : (
          <>
            <strong className="text-primary">
              Paths required (&lt; 64 cells):
            </strong>{' '}
            Cannot reconstruct yet, so each 2 KiB cell carries its 224 B Merkle
            path (+{formatBinaryBytes(bw.deltaBytes)} vs KZG). Drag to{' '}
            <strong className="text-primary">64</strong> to see the cliff.
          </>
        )}
      </p>
    </WidgetFrame>
  )
}
