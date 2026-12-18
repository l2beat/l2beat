import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { useState } from 'react'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { toHex } from '../../crypto/bytes'
import {
  CHAIN_LENGTH,
  COUNTER_LEN,
  FORS_HEIGHT,
  FORS_TREES,
  LEAF_INDEX_BYTES,
  MD_BYTES,
  N,
  SIG_SIZE,
  STANDARD_KEPT_HEIGHT,
  TARGET_SUM,
  TOP_HEIGHT,
  TREE_INDEX_BYTES,
  TREE_OPENING_SIZE,
  V,
} from '../../crypto/constants'
import type { ForsTreeTrace, LayerTrace, VerifyTrace } from '../../crypto/trace'
import { type Layer, layerHeight } from '../../crypto/types'
import { SIGNATURE_PARTS as PARTS, type PartId } from '../../examples'
import { KNOWN_ANSWER, useInspected, useInspectedTrace } from '../Inspected'
import { DigitStrip } from './DigitStrip'
import { Field, Hex, Label, Pill, WidgetFrame } from './ui'

const SHORT_NAMES: Record<PartId, string> = {
  randomizer: 'R',
  fors: 'FORS',
  bottom: 'Bottom',
  middle: 'Middle',
  top: 'Top',
}

function shortHex(bytes: Uint8Array | null, n = 4): string {
  if (!bytes) return '-'
  const full = toHex(bytes)
  if (bytes.length <= n * 2) return full
  return `${full.slice(0, 2 + n * 2)}…${full.slice(-n * 2)}`
}

/** Interactive graphical tree trace + byte map of a 6,772-byte signature. */
export function SignatureMap() {
  const { inspected, inspect } = useInspected()
  const trace = useInspectedTrace()
  const [selected, setSelected] = useState<PartId>('bottom')
  const [forsTree, setForsTree] = useState(0)
  const [chainIndex, setChainIndex] = useState(0)

  const part = PARTS.find((p) => p.id === selected) ?? PARTS[0]
  const sig = trace.signature
  const fields = trace.fields
  if (!part || !sig || !fields) return null

  const layerById = (id: Layer) => trace.layers.find((l) => l.layer === id)
  const bottom = layerById('bottom')
  const middle = layerById('middle')
  const top = layerById('top')

  const topLeaf = top?.key.leaf ?? fields.idx >>> 10
  const midLeaf = middle?.key.leaf ?? (fields.idx >>> 5) & 31
  const botLeaf = bottom?.key.leaf ?? fields.leaf

  return (
    <WidgetFrame
      id="signature-map"
      className="scroll-mt-20"
      title={`The signature of ${inspected.label}`}
      hint="Follow the real signature climbing bottom-up through FORS and all three Merkle trees to PK.root. Click any tree, FORS triangle, or byte slice to inspect it."
    >
      {inspected !== KNOWN_ANSWER && (
        <div>
          <Pill onClick={() => inspect(KNOWN_ANSWER)}>
            Back to the Spec.lean known answer
          </Pill>
        </div>
      )}

      {/* Proportional 6,772-byte signature bar */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <Label
            label="Signature bytes"
            detail={`${formatNumberWithCommas(SIG_SIZE)} B`}
          />
          <span className="text-label-value-12 text-secondary tabular-nums">
            {formatNumberWithCommas(trace.totals.permutations)} verify
            permutations
          </span>
        </div>
        <div className="flex h-6 gap-0.5 overflow-hidden rounded-md">
          {PARTS.map((p) => {
            const active = p.id === selected
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                aria-label={p.name}
                onClick={() => setSelected(p.id)}
                className={cn(
                  'relative min-w-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset',
                  active ? 'bg-brand' : 'bg-surface-tertiary hover:bg-divider',
                )}
                style={{ flexGrow: p.size }}
              >
                {p.id === 'fors' &&
                  Array.from({ length: FORS_TREES - 1 }, (_, i) => (
                    <span
                      key={i}
                      aria-hidden
                      className={cn(
                        'absolute inset-y-0 w-px',
                        active ? 'bg-white/40' : 'bg-surface-primary/70',
                      )}
                      style={{ left: `${((i + 1) / FORS_TREES) * 100}%` }}
                    />
                  ))}
              </button>
            )
          })}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PARTS.map((p) => {
            const active = p.id === selected
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(p.id)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 font-medium text-label-value-12 tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                  active
                    ? 'bg-brand text-white'
                    : 'bg-surface-primary text-primary hover:bg-surface-tertiary',
                )}
              >
                <span>{SHORT_NAMES[p.id]}</span>
                <span className={active ? 'text-white' : 'text-primary'}>
                  {formatNumberWithCommas(p.size)} B
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Main graphical tree trace SVG */}
      <div className="overflow-x-auto rounded-md bg-surface-primary p-2 sm:p-3">
        <HypertreeTraceSvg
          trace={trace}
          selected={selected}
          selectedForsTree={forsTree}
          topLeaf={topLeaf}
          midLeaf={midLeaf}
          botLeaf={botLeaf}
          onSelectPart={setSelected}
          onSelectForsTree={(t) => {
            setSelected('fors')
            setForsTree(t)
          }}
        />
      </div>

      {/* Legend matching Level 3 MerklePath */}
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-label-value-12">
        <LegendItem className="bg-brand">Computed by verifier</LegendItem>
        <LegendItem className="bg-primary">Carried in signature</LegendItem>
        <LegendItem className="bg-surface-tertiary">Untouched nodes</LegendItem>
        <LegendItem className="bg-positive">PK.root match</LegendItem>
      </ul>

      {/* Selected stage deep-dive inspector */}
      <div className="flex flex-col gap-3 rounded-md border border-divider bg-surface-primary p-3">
        <Label
          label={`Inspecting: ${part.name}`}
          detail={`bytes ${formatNumberWithCommas(part.offset)}–${formatNumberWithCommas(part.offset + part.size - 1)} (${formatNumberWithCommas(part.size)} B)`}
        />

        {selected === 'randomizer' && (
          <RandomizerDetail
            randomizer={sig.randomizer}
            message={inspected.message}
            publicKey={inspected.publicKey}
            trace={trace}
            topLeaf={topLeaf}
            midLeaf={midLeaf}
            botLeaf={botLeaf}
          />
        )}

        {selected === 'fors' && (
          <ForsDetail
            trees={trace.fors}
            forsPk={trace.forsPublicKey}
            selectedTree={forsTree}
            onSelectTree={setForsTree}
            baseOffset={part.offset}
          />
        )}

        {(selected === 'bottom' ||
          selected === 'middle' ||
          selected === 'top') && (
          <LayerDetail
            layer={layerById(selected)}
            offset={part.offset}
            chainIndex={chainIndex}
            onSelectChain={setChainIndex}
          />
        )}

        <details className="rounded bg-surface-secondary px-2.5 py-2">
          <summary className="cursor-pointer select-none font-medium text-label-value-12 text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            Raw hex for this slice ({formatNumberWithCommas(part.size)} B)
          </summary>
          <div className="mt-2 max-h-44 overflow-y-auto rounded bg-surface-primary p-2">
            <Hex
              bytes={inspected.signature.subarray(
                part.offset,
                part.offset + part.size,
              )}
            />
          </div>
        </details>
      </div>
    </WidgetFrame>
  )
}

function LegendItem({
  className,
  children,
}: {
  className: string
  children: string
}) {
  return (
    <li className="flex items-center gap-1.5 text-primary">
      <span
        aria-hidden
        className={cn('size-2.5 shrink-0 rounded-full', className)}
      />
      <span>{children}</span>
    </li>
  )
}

/** Full 4-tier graphical SVG of the leanSPHINCS hypertree + 17 FORS trees. */
function HypertreeTraceSvg({
  trace,
  selected,
  selectedForsTree,
  topLeaf,
  midLeaf,
  botLeaf,
  onSelectPart,
  onSelectForsTree,
}: {
  trace: VerifyTrace
  selected: PartId
  selectedForsTree: number
  topLeaf: number
  midLeaf: number
  botLeaf: number
  onSelectPart: (part: PartId) => void
  onSelectForsTree: (tree: number) => void
}) {
  const fields = trace.fields
  const sig = trace.signature
  if (!fields || !sig) return null

  const bottom = trace.layers.find((l) => l.layer === 'bottom')
  const middle = trace.layers.find((l) => l.layer === 'middle')
  const top = trace.layers.find((l) => l.layer === 'top')

  // Strict 3-column layout inside 800px width:
  // Left labels: x = 24..186
  // Center trees: x = 196..616 (center 406, width 420)
  // Right labels: x = 630..776
  const centerX = 406

  // Top tree geometry (h=20)
  const topLeft = 206
  const topRight = 606
  const topApexX = centerX
  const topApexY = 54
  const topBaseY = 120
  const keptEndX = 314
  const isPrunedHit = topLeaf < 2 ** STANDARD_KEPT_HEIGHT
  const topLeafX = isPrunedHit
    ? topLeft +
      8 +
      (topLeaf / (2 ** STANDARD_KEPT_HEIGHT - 1)) * (keptEndX - topLeft - 16)
    : topLeft +
      8 +
      (topLeaf / (2 ** TOP_HEIGHT - 1)) * (topRight - topLeft - 16)

  // Build 6-step schematic climb inside the top triangle (representing 20 levels)
  const topClimbPoints: { x: number; y: number; sibX: number }[] = []
  const topSteps = 6
  for (let i = 0; i <= topSteps; i++) {
    const t = i / topSteps
    const y = topBaseY - t * (topBaseY - topApexY)
    const halfSpan = (1 - t) * ((topRight - topLeft) / 2)
    const bit = (topLeaf >>> (i * 3)) & 1
    const rawX =
      topLeafX +
      t * (topApexX - topLeafX) +
      (i > 0 && i < topSteps ? (bit ? 7 : -7) * (1 - t) : 0)
    const x =
      i === topSteps
        ? topApexX
        : Math.max(
            topApexX - halfSpan + 6,
            Math.min(topApexX + halfSpan - 6, rawX),
          )
    const sibOffset = (bit ? -1 : 1) * Math.max(10, 20 * (1 - t))
    topClimbPoints.push({ x, y, sibX: x + sibOffset })
  }

  // Real 32-leaf binary tree geometry for Middle and Bottom layers
  const binLeft = 196
  const binWidth = 420
  const binSpacing = binWidth / 32
  const binX = (z: number, j: number) =>
    binLeft + (j + 0.5) * 2 ** z * binSpacing

  const midBaseY = 260
  const midStepY = 13
  const midApexY = midBaseY - 5 * midStepY
  const midApexX = binX(5, 0)
  const midLeafX = binX(0, midLeaf)

  const botBaseY = 392
  const botStepY = 13
  const botApexY = botBaseY - 5 * botStepY
  const botApexX = binX(5, 0)
  const botLeafX = binX(0, botLeaf)

  // 17 FORS mini triangles
  const forsPkX = centerX
  const forsPkY = 446
  const forsYTop = 482
  const forsYBase = 522
  const forsStartX = 28
  const forsSlot = 43.8

  return (
    <svg
      viewBox="0 0 800 606"
      className="h-auto w-full min-w-[580px] select-none"
      role="group"
      aria-label="Interactive graphical trace of the leanSPHINCS signature through FORS and all three hypertree layers to PK.root"
    >
      {/* ── APEX: PK.root ── */}
      <g>
        <line
          x1={topApexX}
          y1={topApexY}
          x2={topApexX}
          y2={30}
          className={cn(
            'stroke-2',
            trace.valid ? 'stroke-positive' : 'stroke-negative',
          )}
        />
        <rect
          x={topApexX - 138}
          y={6}
          width={276}
          height={24}
          rx={5}
          className={trace.valid ? 'fill-positive' : 'fill-negative'}
        />
        <text
          x={topApexX}
          y={22}
          textAnchor="middle"
          className={cn(
            'font-mono font-semibold text-[11px]',
            trace.valid ? 'fill-white dark:fill-black' : 'fill-white',
          )}
        >
          PK.root {shortHex(trace.expectedRoot, 4)}{' '}
          {trace.valid ? '✓ MATCH' : '✗ MISMATCH'}
        </text>
      </g>

      {/* ── TIER 1: TOP TREE (h=20) ── */}
      <g
        role="button"
        tabIndex={0}
        aria-label={`Inspect Top tree, height 20, leaf ${formatNumberWithCommas(topLeaf)}, 1,204 bytes`}
        aria-pressed={selected === 'top'}
        onClick={() => onSelectPart('top')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelectPart('top')
          }
        }}
        className="group cursor-pointer focus:outline-none"
      >
        <rect
          x={12}
          y={40}
          width={776}
          height={106}
          rx={6}
          className={cn(
            'transition-colors group-focus-visible:stroke-2 group-focus-visible:stroke-primary',
            selected === 'top'
              ? 'fill-brand/8 stroke-2 stroke-brand'
              : 'stroke fill-surface-secondary/55 stroke-divider hover:fill-surface-secondary',
          )}
        />
        {/* Left tier label */}
        <text
          x={24}
          y={60}
          className="fill-primary font-semibold text-[11px] uppercase"
        >
          Top tree
        </text>
        <text x={24} y={76} className="fill-secondary text-[11px]">
          h = 20{DOT_SEPARATOR}1,048,576 leaves
        </text>
        <text x={24} y={92} className="fill-primary font-mono text-[11px]">
          leaf #{formatNumberWithCommas(topLeaf)}
        </text>
        <text x={24} y={108} className="fill-primary text-[10px]">
          20 siblings{DOT_SEPARATOR}1,204 B
        </text>
        {top && (
          <text x={24} y={124} className="fill-primary font-mono text-[10px]">
            c = {formatNumberWithCommas(top.counter)}
          </text>
        )}

        {/* Right tier info */}
        <text
          x={776}
          y={60}
          textAnchor="end"
          className="fill-primary font-semibold text-[10px] uppercase"
        >
          Computed root
        </text>
        <text
          x={776}
          y={76}
          textAnchor="end"
          className="fill-primary font-mono text-[10.5px]"
        >
          {shortHex(top?.root ?? null, 4)}
        </text>
        <text
          x={776}
          y={104}
          textAnchor="end"
          className="fill-secondary text-[10px]"
        >
          {isPrunedHit ? '1,024 kept + 10 surrogates' : 'all 1,048,576 kept'}
        </text>
        <text
          x={776}
          y={119}
          textAnchor="end"
          className="fill-secondary text-[9.5px]"
        >
          schematic (not to scale)
        </text>

        {/* Top tree triangle */}
        <polygon
          points={`${topApexX},${topApexY} ${topLeft},${topBaseY} ${topRight},${topBaseY}`}
          className="stroke fill-surface-tertiary/70 stroke-divider"
        />
        {isPrunedHit && (
          <>
            {/* Kept left slice */}
            <polygon
              points={`${topApexX},${topApexY} ${topLeft},${topBaseY} ${keptEndX},${topBaseY}`}
              className="stroke fill-brand/12 stroke-brand/35"
            />
            {/* Kept / pruned labels positioned cleanly outside the upper triangle slopes */}
            <text
              x={336}
              y={74}
              textAnchor="end"
              className="fill-primary font-medium text-[9.5px]"
            >
              1,024 kept
            </text>
            <text
              x={476}
              y={74}
              textAnchor="start"
              className="fill-secondary text-[9.5px]"
            >
              pruned surrogates
            </text>
          </>
        )}

        {/* Active climb path + sibling dots */}
        <polyline
          points={topClimbPoints.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          className="stroke-2 stroke-brand"
        />
        {topClimbPoints.map((p, i) => (
          <g key={i}>
            {i < topSteps && (
              <>
                <line
                  x1={p.x}
                  y1={p.y}
                  x2={p.sibX}
                  y2={p.y}
                  className="stroke stroke-primary/60"
                />
                <circle cx={p.sibX} cy={p.y} r={2.8} className="fill-primary" />
              </>
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={i === topSteps ? 4.5 : 3.2}
              className={
                i === topSteps && trace.valid ? 'fill-positive' : 'fill-brand'
              }
            />
          </g>
        ))}
      </g>

      {/* ── TIER 2: MIDDLE TREE (real 32-leaf binary tree, h=5) ── */}
      <g
        role="button"
        tabIndex={0}
        aria-label={`Inspect Middle tree, height 5, leaf ${midLeaf}, 904 bytes`}
        aria-pressed={selected === 'middle'}
        onClick={() => onSelectPart('middle')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelectPart('middle')
          }
        }}
        className="group cursor-pointer focus:outline-none"
      >
        <rect
          x={12}
          y={178}
          width={776}
          height={96}
          rx={6}
          className={cn(
            'transition-colors group-focus-visible:stroke-2 group-focus-visible:stroke-primary',
            selected === 'middle'
              ? 'fill-brand/8 stroke-2 stroke-brand'
              : 'stroke fill-surface-secondary/55 stroke-divider hover:fill-surface-secondary',
          )}
        />
        <text
          x={24}
          y={198}
          className="fill-primary font-semibold text-[11px] uppercase"
        >
          Middle tree
        </text>
        <text x={24} y={214} className="fill-secondary text-[11px]">
          h = 5{DOT_SEPARATOR}32 leaves
        </text>
        <text x={24} y={230} className="fill-primary font-mono text-[11px]">
          tree #{formatNumberWithCommas(middle?.key.tree ?? 0)}, leaf #{midLeaf}
        </text>
        <text x={24} y={246} className="fill-primary text-[10px]">
          5 siblings{DOT_SEPARATOR}904 B
        </text>
        {middle && (
          <text x={24} y={262} className="fill-primary font-mono text-[10px]">
            c = {formatNumberWithCommas(middle.counter)}
          </text>
        )}

        <text
          x={776}
          y={198}
          textAnchor="end"
          className="fill-primary font-semibold text-[10px] uppercase"
        >
          Middle root
        </text>
        <text
          x={776}
          y={214}
          textAnchor="end"
          className="fill-primary font-mono text-[10.5px]"
        >
          {shortHex(middle?.root ?? null, 4)}
        </text>

        <BinaryTree32
          leaf={midLeaf}
          baseY={midBaseY}
          stepY={midStepY}
          xAt={binX}
        />
      </g>

      {/* ── TIER 3: BOTTOM TREE (real 32-leaf binary tree, h=5) ── */}
      <g
        role="button"
        tabIndex={0}
        aria-label={`Inspect Bottom tree, height 5, leaf ${botLeaf}, 904 bytes`}
        aria-pressed={selected === 'bottom'}
        onClick={() => onSelectPart('bottom')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelectPart('bottom')
          }
        }}
        className="group cursor-pointer focus:outline-none"
      >
        <rect
          x={12}
          y={310}
          width={776}
          height={96}
          rx={6}
          className={cn(
            'transition-colors group-focus-visible:stroke-2 group-focus-visible:stroke-primary',
            selected === 'bottom'
              ? 'fill-brand/8 stroke-2 stroke-brand'
              : 'stroke fill-surface-secondary/55 stroke-divider hover:fill-surface-secondary',
          )}
        />
        <text
          x={24}
          y={330}
          className="fill-primary font-semibold text-[11px] uppercase"
        >
          Bottom tree
        </text>
        <text x={24} y={346} className="fill-secondary text-[11px]">
          h = 5{DOT_SEPARATOR}32 leaves
        </text>
        <text x={24} y={362} className="fill-primary font-mono text-[11px]">
          tree #{formatNumberWithCommas(bottom?.key.tree ?? fields.tree)}, leaf
          #{botLeaf}
        </text>
        <text x={24} y={378} className="fill-primary text-[10px]">
          5 siblings{DOT_SEPARATOR}904 B
        </text>
        {bottom && (
          <text x={24} y={394} className="fill-primary font-mono text-[10px]">
            c = {formatNumberWithCommas(bottom.counter)}
          </text>
        )}

        <text
          x={776}
          y={330}
          textAnchor="end"
          className="fill-primary font-semibold text-[10px] uppercase"
        >
          Bottom root
        </text>
        <text
          x={776}
          y={346}
          textAnchor="end"
          className="fill-primary font-mono text-[10.5px]"
        >
          {shortHex(bottom?.root ?? null, 4)}
        </text>

        <BinaryTree32
          leaf={botLeaf}
          baseY={botBaseY}
          stepY={botStepY}
          xAt={binX}
        />
      </g>

      {/* ── TIER 4: 17 FORS TREES (h=10 each) ── */}
      <g>
        <g
          role="button"
          tabIndex={0}
          aria-label="Inspect 17 FORS trees, height 10 each, 3,740 bytes"
          aria-pressed={selected === 'fors'}
          onClick={() => onSelectPart('fors')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onSelectPart('fors')
            }
          }}
          className="group cursor-pointer focus:outline-none"
        >
          <rect
            x={12}
            y={442}
            width={776}
            height={112}
            rx={6}
            className={cn(
              'transition-colors group-focus-visible:stroke-2 group-focus-visible:stroke-primary',
              selected === 'fors'
                ? 'fill-brand/8 stroke-2 stroke-brand'
                : 'stroke fill-surface-secondary/55 stroke-divider hover:fill-surface-secondary',
            )}
          />
        </g>

        {/* FORS PK hub dot at top edge, clear of all labels */}
        <circle cx={forsPkX} cy={forsPkY} r={4.5} className="fill-brand" />

        {/* 17 mini triangles fanning cleanly into FORS PK */}
        {trace.fors.map((t) => {
          const cx = forsStartX + t.tree * forsSlot + forsSlot / 2
          const half = 16
          const isPicked = selected === 'fors' && selectedForsTree === t.tree
          const leafX = cx - half + 3 + (t.leafIndex / 1023) * (half * 2 - 6)
          return (
            <g
              key={t.tree}
              role="button"
              tabIndex={0}
              aria-label={`Inspect FORS tree ${t.tree}, leaf ${t.leafIndex}`}
              aria-pressed={isPicked}
              onClick={(e) => {
                e.stopPropagation()
                onSelectForsTree(t.tree)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelectForsTree(t.tree)
                }
              }}
              className="group cursor-pointer focus:outline-none"
            >
              {/* Fan line from tree root to FORS PK */}
              <line
                x1={cx}
                y1={forsYTop}
                x2={forsPkX}
                y2={forsPkY + 3}
                className={cn(
                  isPicked ? 'stroke-2 stroke-brand' : 'stroke stroke-brand/35',
                )}
              />
              {/* Triangle body */}
              <polygon
                points={`${cx},${forsYTop} ${cx - half},${forsYBase} ${cx + half},${forsYBase}`}
                className={cn(
                  'group-focus-visible:stroke-2 group-focus-visible:stroke-primary',
                  isPicked
                    ? 'fill-brand/20 stroke-2 stroke-brand'
                    : 'stroke fill-surface-tertiary/80 stroke-divider hover:stroke-brand/60',
                )}
              />
              {/* Climbing path inside mini tree */}
              <line
                x1={leafX}
                y1={forsYBase}
                x2={cx}
                y2={forsYTop}
                className="stroke-[1.5] stroke-brand"
              />
              {/* Revealed secret dot at base */}
              <circle
                cx={leafX}
                cy={forsYBase}
                r={2.6}
                className="fill-primary"
              />
              {/* Root dot at apex */}
              <circle cx={cx} cy={forsYTop} r={2.3} className="fill-brand" />
              {/* Label */}
              <text
                x={cx}
                y={534}
                textAnchor="middle"
                className={cn(
                  'font-mono text-[9.5px]',
                  isPicked ? 'fill-primary font-bold' : 'fill-secondary',
                )}
              >
                T{t.tree}
              </text>
            </g>
          )
        })}

        {/* FORS footer label cleanly below the 17 triangles, zero overlap with fan lines */}
        <text
          x={24}
          y={548}
          className="pointer-events-none fill-primary font-semibold text-[10.5px] uppercase"
        >
          17 FORS trees (h = 10{DOT_SEPARATOR}1,024 leaves each{DOT_SEPARATOR}
          3,740 B)
        </text>
        <text
          x={776}
          y={548}
          textAnchor="end"
          className="pointer-events-none fill-secondary text-[10px]"
        >
          click any triangle to inspect its 10-sibling climb
        </text>
      </g>

      {/* ── BASE TIER: R | P | PK.root | FRAME | m → Digest ── */}
      <g
        role="button"
        tabIndex={0}
        aria-label="Inspect randomizer R and message digest, 20 bytes"
        aria-pressed={selected === 'randomizer'}
        onClick={() => onSelectPart('randomizer')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelectPart('randomizer')
          }
        }}
        className="group cursor-pointer focus:outline-none"
      >
        <rect
          x={12}
          y={564}
          width={776}
          height={36}
          rx={6}
          className={cn(
            'transition-colors group-focus-visible:stroke-2 group-focus-visible:stroke-primary',
            selected === 'randomizer'
              ? 'fill-brand/8 stroke-2 stroke-brand'
              : 'stroke fill-surface-secondary/55 stroke-divider hover:fill-surface-secondary',
          )}
        />
        {/* R badge (carried in signature) */}
        <rect
          x={22}
          y={572}
          width={136}
          height={20}
          rx={4}
          className="fill-primary"
        />
        <text
          x={90}
          y={585.5}
          textAnchor="middle"
          className="fill-primary-invert font-mono font-semibold text-[10px]"
        >
          R {shortHex(sig.randomizer, 3)}
        </text>
        <text x={166} y={586} className="text-[10.5px]">
          <tspan className="fill-secondary">| P | PK.root | FRAME | m → </tspan>
          <tspan className="fill-primary font-mono font-semibold">
            Digest {shortHex(trace.digest, 4)}
          </tspan>
        </text>
        <text
          x={776}
          y={586}
          textAnchor="end"
          className="fill-primary font-mono text-[10px]"
        >
          idx {formatNumberWithCommas(fields.idx)}
          {DOT_SEPARATOR}17 FORS leaves{DOT_SEPARATOR}R: 20 B
        </text>
      </g>

      {/* ── WOTS+C BRIDGES (painted after tiers so connectors sit cleanly on top) ── */}
      <WotsBridge
        fromX={midApexX}
        fromY={midApexY}
        toX={topLeafX}
        toY={topBaseY}
        midY={162}
        pillX={centerX}
        label={`Middle root ${shortHex(middle?.root ?? null, 3)}`}
        wotsNote={
          top ? `WOTS+C (c=${formatNumberWithCommas(top.counter)})` : 'WOTS+C'
        }
      />
      <WotsBridge
        fromX={botApexX}
        fromY={botApexY}
        toX={midLeafX}
        toY={midBaseY}
        midY={292}
        pillX={centerX}
        label={`Bottom root ${shortHex(bottom?.root ?? null, 3)}`}
        wotsNote={
          middle
            ? `WOTS+C (c=${formatNumberWithCommas(middle.counter)})`
            : 'WOTS+C'
        }
      />
      <WotsBridge
        fromX={forsPkX}
        fromY={forsPkY}
        toX={botLeafX}
        toY={botBaseY}
        midY={424}
        pillX={centerX}
        label={`FORS PK ${shortHex(trace.forsPublicKey, 3)}`}
        wotsNote={
          bottom
            ? `WOTS+C (c=${formatNumberWithCommas(bottom.counter)})`
            : 'WOTS+C'
        }
      />
    </svg>
  )
}

/** Draws a real height-5 (32-leaf) binary Merkle tree with exact active path and 5 siblings. */
function BinaryTree32({
  leaf,
  baseY,
  stepY,
  xAt,
}: {
  leaf: number
  baseY: number
  stepY: number
  xAt: (z: number, j: number) => number
}) {
  const yAt = (z: number) => baseY - z * stepY
  const role = (z: number, j: number): 'path' | 'sibling' | 'other' => {
    const onPath = leaf >>> z
    if (j === onPath) return 'path'
    if (z < 5 && j === (onPath ^ 1)) return 'sibling'
    return 'other'
  }

  const edges: { z: number; j: number; isPath: boolean }[] = []
  const nodes: { z: number; j: number; r: 'path' | 'sibling' | 'other' }[] = []

  for (let z = 0; z <= 5; z++) {
    const count = 1 << (5 - z)
    for (let j = 0; j < count; j++) {
      const r = role(z, j)
      nodes.push({ z, j, r })
      if (z < 5) {
        edges.push({ z, j, isPath: r === 'path' || r === 'sibling' })
      }
    }
  }

  return (
    <g>
      {/* Background edges first */}
      {edges
        .filter((e) => !e.isPath)
        .map(({ z, j }) => (
          <line
            key={`bg-${z}-${j}`}
            x1={xAt(z, j)}
            y1={yAt(z)}
            x2={xAt(z + 1, j >>> 1)}
            y2={yAt(z + 1)}
            className="stroke stroke-divider"
          />
        ))}
      {/* Highlighted path & sibling edges on top */}
      {edges
        .filter((e) => e.isPath)
        .map(({ z, j }) => {
          const isActive = role(z, j) === 'path'
          return (
            <line
              key={`hi-${z}-${j}`}
              x1={xAt(z, j)}
              y1={yAt(z)}
              x2={xAt(z + 1, j >>> 1)}
              y2={yAt(z + 1)}
              className={
                isActive
                  ? 'stroke-2 stroke-brand'
                  : 'stroke-[1.5] stroke-primary/65'
              }
            />
          )
        })}
      {/* Nodes */}
      {nodes.map(({ z, j, r }) => (
        <circle
          key={`n-${z}-${j}`}
          cx={xAt(z, j)}
          cy={yAt(z)}
          r={r === 'other' ? (z === 0 ? 2 : 2.2) : z === 5 ? 4 : 3.2}
          className={cn(
            r === 'path' && 'fill-brand',
            r === 'sibling' && 'fill-primary',
            r === 'other' && 'fill-surface-tertiary',
          )}
        />
      ))}
    </g>
  )
}

/** Orthogonal WOTS+C connector showing a lower root being signed into an upper leaf. */
function WotsBridge({
  fromX,
  fromY,
  toX,
  toY,
  midY,
  pillX,
  label,
  wotsNote,
}: {
  fromX: number
  fromY: number
  toX: number
  toY: number
  midY: number
  pillX: number
  label: string
  wotsNote: string
}) {
  return (
    <g className="pointer-events-none">
      <path
        d={`M ${fromX} ${fromY} L ${fromX} ${midY} L ${toX} ${midY} L ${toX} ${toY}`}
        fill="none"
        className="stroke-2 stroke-brand"
      />
      {/* WOTS+C pill fixed in the center lane, clear of left and right labels */}
      <rect
        x={pillX - 66}
        y={midY - 9}
        width={132}
        height={18}
        rx={4}
        className="fill-primary"
      />
      <text
        x={pillX}
        y={midY + 3.5}
        textAnchor="middle"
        className="fill-primary-invert font-mono font-semibold text-[9.5px]"
      >
        {wotsNote}
      </text>
      {/* Signed hash label in the right lane */}
      <text
        x={776}
        y={midY + 3.5}
        textAnchor="end"
        className="fill-primary font-medium font-mono text-[10px]"
      >
        ↑ {label}
      </text>
    </g>
  )
}

/** Zoomed-in SVG climb for a single Merkle path (FORS h=10, Bottom/Middle h=5, Top h=20). */
function MerkleClimbSvg({
  leafIndex,
  siblings,
  leafLabel,
  rootLabel,
  prunedFromHeight,
}: {
  leafIndex: number
  siblings: Uint8Array[]
  leafLabel: string
  rootLabel: string
  prunedFromHeight?: number
}) {
  const height = siblings.length
  const rowH = 22
  const padTop = 18
  const padBottom = 18
  const svgH = padTop + height * rowH + padBottom
  const midX = 435

  return (
    <div className="flex flex-col gap-2">
      <div className="overflow-x-auto rounded bg-surface-secondary p-2">
        <svg
          viewBox={`0 0 700 ${svgH}`}
          className="h-auto w-full min-w-[480px] select-none"
          role="img"
          aria-label={`Height-${height} Merkle climb for leaf ${leafIndex}`}
        >
          {siblings.map((sib, z) => {
            // z=0 is bottom (leaf level), z=height-1 is just below root
            const yCurr = padTop + (height - z) * rowH
            const yParent = padTop + (height - z - 1) * rowH
            const isRightChild = ((leafIndex >>> z) & 1) === 1
            const curX = isRightChild ? midX + 34 : midX - 34
            const sibX = isRightChild ? midX - 34 : midX + 34
            const parentX =
              z === height - 1
                ? midX
                : ((leafIndex >>> (z + 1)) & 1) === 1
                  ? midX + 34
                  : midX - 34
            const isSurrogate =
              prunedFromHeight !== undefined && z >= prunedFromHeight

            return (
              <g key={z}>
                {/* Active edge from current node up to parent */}
                <line
                  x1={curX}
                  y1={yCurr}
                  x2={parentX}
                  y2={yParent}
                  className="stroke-2 stroke-brand"
                />
                {/* Sibling edge from signature sibling up to parent */}
                <line
                  x1={sibX}
                  y1={yCurr}
                  x2={parentX}
                  y2={yParent}
                  className="stroke-[1.5] stroke-primary/65"
                />
                {/* Active node */}
                <circle cx={curX} cy={yCurr} r={3.5} className="fill-brand" />
                {/* Sibling node */}
                <circle cx={sibX} cy={yCurr} r={3.5} className="fill-primary" />

                {/* Left/right level label */}
                <text
                  x={14}
                  y={yCurr + 4}
                  className="fill-secondary font-mono text-[11px]"
                >
                  h{z} ({isRightChild ? 'sib L' : 'sib R'})
                  {isSurrogate ? `${DOT_SEPARATOR}surrogate` : ''}
                </text>

                {/* Sibling hex next to its dot */}
                <text
                  x={isRightChild ? sibX - 10 : sibX + 10}
                  y={yCurr + 4}
                  textAnchor={isRightChild ? 'end' : 'start'}
                  className="fill-primary font-mono text-[11px]"
                >
                  {shortHex(sib, 4)}
                </text>

                {/* Leaf label on z=0 */}
                {z === 0 && (
                  <text
                    x={isRightChild ? curX + 10 : curX - 10}
                    y={yCurr + 4}
                    textAnchor={isRightChild ? 'start' : 'end'}
                    className="fill-primary font-mono font-semibold text-[11px]"
                  >
                    {leafLabel}
                  </text>
                )}
              </g>
            )
          })}

          {/* Root dot painted last so edges terminate cleanly behind it */}
          <circle cx={midX} cy={padTop} r={4.5} className="fill-brand" />
          <text
            x={midX + 12}
            y={padTop + 4}
            className="fill-primary font-mono font-semibold text-[11px]"
          >
            {rootLabel}
          </text>
        </svg>
      </div>

      <details className="rounded bg-surface-secondary px-2.5 py-2">
        <summary className="cursor-pointer select-none font-medium text-label-value-12 text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
          All {height} authentication siblings (full {N}-byte hex)
        </summary>
        <ol className="mt-2 flex flex-col gap-1 font-mono text-label-value-12">
          {siblings.map((sib, z) => {
            const isRightChild = ((leafIndex >>> z) & 1) === 1
            const isSurrogate =
              prunedFromHeight !== undefined && z >= prunedFromHeight
            return (
              <li
                key={z}
                className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 rounded bg-surface-primary px-2 py-1"
              >
                <span className="font-semibold text-primary">
                  h{z} ({isRightChild ? 'sibling left' : 'sibling right'}
                  {isSurrogate ? ', surrogate' : ''})
                </span>
                <Hex bytes={sib} />
              </li>
            )
          })}
        </ol>
      </details>
    </div>
  )
}

function RandomizerDetail({
  randomizer,
  message,
  publicKey,
  trace,
  topLeaf,
  midLeaf,
  botLeaf,
}: {
  randomizer: Uint8Array
  message: Uint8Array
  publicKey: Uint8Array
  trace: VerifyTrace
  topLeaf: number
  midLeaf: number
  botLeaf: number
}) {
  const fields = trace.fields
  const digest = trace.digest
  if (!fields || !digest) return null

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-2 sm:grid-cols-3">
        <Field label="R" detail={`bytes 0–${N - 1} in signature`}>
          <Hex bytes={randomizer} head={10} />
        </Field>
        <Field label="Message" detail="40 B">
          <Hex bytes={message} head={10} />
        </Field>
        <Field label="P (PK.seed)" detail={`${N} B`}>
          <Hex bytes={publicKey.subarray(0, N)} head={10} />
        </Field>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="rounded bg-surface-secondary p-2">
          <Label label="Digest bytes 0–21" detail="170 bits → 17 FORS picks" />
          <div className="mt-1">
            <Hex bytes={digest.subarray(0, MD_BYTES)} head={11} />
          </div>
        </div>
        <div className="rounded bg-surface-secondary p-2">
          <Label label="Digest bytes 22–26" detail="30-bit idx" />
          <div className="mt-1">
            <Hex
              bytes={digest.subarray(
                MD_BYTES,
                MD_BYTES + TREE_INDEX_BYTES + LEAF_INDEX_BYTES,
              )}
            />
          </div>
          <p className="mt-1 text-label-value-12 text-secondary tabular-nums">
            top {formatNumberWithCommas(topLeaf)}
            {DOT_SEPARATOR}mid {midLeaf}
            {DOT_SEPARATOR}bot {botLeaf}
          </p>
        </div>
        <div className="rounded bg-surface-secondary p-2">
          <Label label="Digest bytes 27–31" detail="5 bytes unused" />
          <div className="mt-1">
            <Hex
              bytes={digest.subarray(
                MD_BYTES + TREE_INDEX_BYTES + LEAF_INDEX_BYTES,
              )}
              className="text-secondary"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <Label
          label={`${FORS_TREES} picked FORS leaves`}
          detail="10 bits each, 0–1,023"
        />
        <div className="grid grid-cols-4 gap-1 sm:grid-cols-8">
          {fields.leaves.map((leaf, i) => (
            <div
              key={i}
              className="rounded bg-surface-secondary px-2 py-1 text-center font-mono text-label-value-12 tabular-nums"
            >
              <span className="text-secondary">T{i}:</span> {leaf}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ForsDetail({
  trees,
  forsPk,
  selectedTree,
  onSelectTree,
  baseOffset,
}: {
  trees: ForsTreeTrace[]
  forsPk: Uint8Array | null
  selectedTree: number
  onSelectTree: (tree: number) => void
  baseOffset: number
}) {
  const active = trees[selectedTree] ?? trees[0]
  if (!active) return null
  const treeOffset = baseOffset + active.tree * TREE_OPENING_SIZE

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label
          label="Select FORS tree"
          detail={`${TREE_OPENING_SIZE} B each = ${N} B secret + ${FORS_HEIGHT} × ${N} B siblings`}
        />
        <div className="grid grid-cols-4 gap-1 sm:grid-cols-8">
          {trees.map((t) => {
            const isSelected = t.tree === active.tree
            return (
              <button
                key={t.tree}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectTree(t.tree)}
                className={cn(
                  'cursor-pointer rounded px-2 py-1 text-center font-mono text-label-value-12 tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                  isSelected
                    ? 'bg-brand font-semibold text-white'
                    : 'bg-surface-secondary text-primary hover:bg-surface-tertiary',
                )}
              >
                T{t.tree}:{t.leafIndex}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid gap-2 rounded bg-surface-secondary p-2.5 sm:grid-cols-2">
        <Field
          label={`Tree ${active.tree} secret`}
          detail={`leaf ${active.leafIndex}${DOT_SEPARATOR}bytes ${formatNumberWithCommas(treeOffset)}–${formatNumberWithCommas(treeOffset + N - 1)}`}
        >
          <Hex bytes={active.secret} />
        </Field>
        <Field label="Leaf hash" detail="th (FORS_TREE), 1 perm">
          <Hex bytes={active.leafHash} />
        </Field>
        <Field
          label={`Tree ${active.tree} root`}
          detail={`after ${FORS_HEIGHT} siblings`}
        >
          <Hex bytes={active.root} />
        </Field>
        {forsPk && (
          <Field
            label="FORS PK"
            detail={`hash of all ${FORS_TREES} tree roots`}
          >
            <Hex bytes={forsPk} />
          </Field>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Label
          label={`Tree ${active.tree} climb (h = ${FORS_HEIGHT})`}
          detail={`bytes ${formatNumberWithCommas(treeOffset + N)}–${formatNumberWithCommas(treeOffset + TREE_OPENING_SIZE - 1)}`}
        />
        <MerkleClimbSvg
          leafIndex={active.leafIndex}
          siblings={active.path}
          leafLabel={`leaf #${active.leafIndex}`}
          rootLabel={`Tree ${active.tree} root ${shortHex(active.root, 4)}`}
        />
      </div>
    </div>
  )
}

function LayerDetail({
  layer,
  offset,
  chainIndex,
  onSelectChain,
}: {
  layer?: LayerTrace
  offset: number
  chainIndex: number
  onSelectChain: (index: number) => void
}) {
  if (!layer) return null

  const height = layerHeight(layer.layer)
  const chainsOffset = offset + COUNTER_LEN
  const pathOffset = chainsOffset + V * N
  const pathSize = height * N
  const signsLabel =
    layer.layer === 'bottom'
      ? 'FORS PK'
      : layer.layer === 'middle'
        ? 'Bottom root'
        : 'Middle root'

  const activeChain = Math.min(chainIndex, V - 1)
  const digit = layer.digits[activeChain] ?? 0
  const stepsToWalk = CHAIN_LENGTH - 1 - digit
  const chainStartOffset = chainsOffset + activeChain * N
  const sigChainVal = layer.chainValues[activeChain]
  const chainEndVal = layer.chainEnds?.[activeChain]

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-1.5 sm:grid-cols-3">
        <div className="rounded bg-surface-secondary px-2.5 py-1.5">
          <Label label="Counter" detail="4 B" />
          <p className="text-label-value-12 text-primary tabular-nums">
            bytes {formatNumberWithCommas(offset)}–
            {formatNumberWithCommas(offset + COUNTER_LEN - 1)}
          </p>
        </div>
        <div className="rounded bg-surface-secondary px-2.5 py-1.5">
          <Label label={`${V} WOTS+C chains`} detail={`${V * N} B`} />
          <p className="text-label-value-12 text-primary tabular-nums">
            bytes {formatNumberWithCommas(chainsOffset)}–
            {formatNumberWithCommas(pathOffset - 1)}
          </p>
        </div>
        <div className="rounded bg-surface-secondary px-2.5 py-1.5">
          <Label
            label="Merkle path"
            detail={`${height} × ${N} B = ${pathSize} B`}
          />
          <p className="text-label-value-12 text-primary tabular-nums">
            bytes {formatNumberWithCommas(pathOffset)}–
            {formatNumberWithCommas(pathOffset + pathSize - 1)}
          </p>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Field label={`Signs (${signsLabel})`} detail={`${N} B input`}>
          <Hex bytes={layer.message} />
        </Field>
        <Field
          label="Encoding"
          detail={`counter ${formatNumberWithCommas(layer.counter)} (${formatNumberWithCommas(layer.counter + 1)} tries)`}
        >
          <Hex bytes={layer.encoding} />
        </Field>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label
          label={`${V} codeword digits`}
          detail={`${layer.digitSum === TARGET_SUM ? `sum ${layer.digitSum}, as required` : `sum ${layer.digitSum} (target ${TARGET_SUM})`}${DOT_SEPARATOR}click a digit to inspect its chain`}
        />
        <DigitStrip
          digits={layer.digits}
          selected={activeChain}
          onSelect={onSelectChain}
        />
        {sigChainVal && (
          <div className="grid gap-2 rounded bg-surface-secondary p-2.5 sm:grid-cols-2">
            <Field
              label={`Chain ${activeChain} in signature`}
              detail={`position ${digit}/15${DOT_SEPARATOR}bytes ${formatNumberWithCommas(chainStartOffset)}–${formatNumberWithCommas(chainStartOffset + N - 1)}`}
            >
              <Hex bytes={sigChainVal} />
            </Field>
            {chainEndVal && (
              <Field
                label={`Chain ${activeChain} end`}
                detail={`after ${stepsToWalk} hash step${stepsToWalk === 1 ? '' : 's'} to 15`}
              >
                <Hex bytes={chainEndVal} />
              </Field>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Label
          label={`Merkle climb (h = ${height})`}
          detail={`bytes ${formatNumberWithCommas(pathOffset)}–${formatNumberWithCommas(pathOffset + pathSize - 1)}`}
        />
        <MerkleClimbSvg
          leafIndex={layer.key.leaf}
          siblings={layer.path}
          leafLabel={`WOTS leaf #${formatNumberWithCommas(layer.key.leaf)}`}
          rootLabel={`${layer.layer === 'top' ? 'Computed root' : `${layer.layer[0]?.toUpperCase()}${layer.layer.slice(1)} root`} ${shortHex(layer.root, 4)}`}
          prunedFromHeight={
            layer.layer === 'top' && layer.key.leaf < 2 ** STANDARD_KEPT_HEIGHT
              ? STANDARD_KEPT_HEIGHT
              : undefined
          }
        />
      </div>
    </div>
  )
}
