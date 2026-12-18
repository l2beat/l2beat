import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { useMemo, useRef, useState } from 'react'
import { useResizeObserver } from '~/hooks/useResizeObserver'
import { coverBits, PROVED_LIMITS, TARGET_BITS } from '../../cover'
import type { Profile } from '../../crypto/constants'
import { formatLarge, pow2 } from '../../format'
import { InlineMarkdown } from '../InlineMarkdown'
import { Pill, Verdict, WidgetFrame } from './ui'

const PROFILE_META: Record<
  Profile,
  {
    label: string
    from: number
    to: number
    xTicks: number[]
    limit: number
    limitExp: number
    defaultExp: number
  }
> = {
  standard: {
    label: 'Standard (130.7K limit)',
    from: 13,
    to: 24,
    xTicks: [14, 16, 18, 20, 22, 24],
    limit: PROVED_LIMITS.standard,
    limitExp: Math.log2(PROVED_LIMITS.standard),
    defaultExp: 16,
  },
  automated: {
    label: 'Automated (34.0M limit)',
    from: 19,
    to: 30,
    xTicks: [20, 22, 24, 26, 28, 30],
    limit: PROVED_LIMITS.automated,
    limitExp: Math.log2(PROVED_LIMITS.automated),
    defaultExp: 24,
  },
}

const MAX_BITS = 200
const HEIGHT = 240
const LEFT = 34
const BOTTOM = 26
const TOP = 8
/** Width of one character of the 11px annotations, rounded up. */
const CHAR = 5.4
const LABEL_GAP = 6
const provedLabel = (profile: Profile) =>
  `Proved: ${TARGET_BITS} bits up to ${formatNumberWithCommas(PROFILE_META[profile].limit)}`

/** Bits of security against the cover attack as the signature count grows. */
export function LifetimeChart() {
  const ref = useRef<HTMLDivElement>(null)
  // Zero while the level is hidden, and unknown before the first layout.
  const width = useResizeObserver({ ref }).width || 640
  const [profile, setProfile] = useState<Profile>('standard')
  const meta = PROFILE_META[profile]
  const [exp, setExp] = useState(meta.defaultExp)

  const points = useMemo(() => {
    const result: { exp: number; bits: number }[] = []
    for (let e = meta.from; e <= meta.to; e += 0.25) {
      result.push({ exp: e, bits: Math.max(coverBits(2 ** e, profile), 0) })
    }
    return result
  }, [meta.from, meta.to, profile])

  const clampedExp = Math.min(Math.max(exp, meta.from), meta.to)
  const count = Math.round(2 ** clampedExp)
  const bits = useMemo(() => coverBits(count, profile), [count, profile])

  const plotWidth = Math.max(width - LEFT - 8, 100)
  const plotHeight = HEIGHT - BOTTOM - TOP
  const x = (e: number) =>
    LEFT + ((e - meta.from) / (meta.to - meta.from)) * plotWidth
  const y = (b: number) => TOP + (1 - b / MAX_BITS) * plotHeight
  const line = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.exp)},${y(p.bits)}`)
    .join(' ')
  const yTicks = [0, 40, 80, 120, 160, 200]

  // The proved label sits under its line, where the curve and the marker never
  // go. It has to end before the limit, so on a plot too narrow for that in
  // either profile it becomes a legend under the chart.
  const labelInPlot = (['standard', 'automated'] as const).every((p) => {
    const { from, to, limitExp } = PROFILE_META[p]
    const lineWidth = ((limitExp - from) / (to - from)) * plotWidth
    return provedLabel(p).length * CHAR + 2 * LABEL_GAP <= lineWidth
  })

  function switchProfile(next: Profile) {
    setProfile(next)
    setExp(PROFILE_META[next].defaultExp)
  }

  return (
    <WidgetFrame
      title="Security against the cover attack"
      hint="Single-user security bits against the FORS cover attack as the key signs more distinct messages. Switch between the two pruning profiles or drag the slider."
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {(['standard', 'automated'] as const).map((p) => (
          <Pill
            key={p}
            selected={profile === p}
            onClick={() => switchProfile(p)}
          >
            {PROFILE_META[p].label}
          </Pill>
        ))}
      </div>
      <div ref={ref} className="min-w-0">
        <svg
          width={width}
          height={HEIGHT}
          role="img"
          aria-label={`Single-user cover-attack security for the ${profile} profile, crossing ${TARGET_BITS} bits past the ${formatNumberWithCommas(meta.limit)} proved limit.`}
          className="block overflow-visible"
        >
          {yTicks.map((b) => (
            <g key={b}>
              <line
                x1={LEFT}
                x2={LEFT + plotWidth}
                y1={y(b)}
                y2={y(b)}
                className="stroke-divider"
              />
              <text
                x={LEFT - 6}
                y={y(b) + 4}
                textAnchor="end"
                className="fill-secondary text-[11px]"
              >
                {b}
              </text>
            </g>
          ))}
          {meta.xTicks.map((e) => (
            <text
              key={e}
              x={x(e)}
              y={HEIGHT - 8}
              textAnchor="middle"
              className="fill-secondary text-[11px]"
            >
              <SvgPow2 exp={e} />
            </text>
          ))}
          <line
            x1={LEFT}
            x2={x(meta.limitExp)}
            y1={y(TARGET_BITS)}
            y2={y(TARGET_BITS)}
            strokeDasharray="4 3"
            className="stroke-primary"
          />
          {labelInPlot && (
            <text
              x={LEFT + LABEL_GAP}
              y={y(TARGET_BITS) + 14}
              className="fill-primary font-medium text-[11px]"
            >
              {provedLabel(profile)}
            </text>
          )}
          <line
            x1={x(meta.limitExp)}
            x2={x(meta.limitExp)}
            y1={TOP}
            y2={TOP + plotHeight}
            strokeDasharray="4 3"
            className="stroke-primary"
          />
          <text
            x={x(meta.limitExp) + 6}
            y={TOP + 12}
            className="fill-primary font-medium text-[11px]"
          >
            Limit: {formatNumberWithCommas(meta.limit)}
          </text>
          <path
            d={line}
            fill="none"
            strokeWidth={2.5}
            className="stroke-brand"
          />
          <circle
            cx={x(clampedExp)}
            cy={y(Math.max(bits, 0))}
            r={5}
            className="fill-brand stroke-2 stroke-surface-secondary"
          />
        </svg>
        <p className="text-center text-label-value-12 text-primary">
          Signatures from one key
        </p>
        {!labelInPlot && (
          <p className="mt-2 flex items-center justify-center gap-1.5 font-medium text-[11px] text-primary leading-4">
            <svg width={20} height={2} aria-hidden className="shrink-0">
              <line
                x2={20}
                y1={1}
                y2={1}
                strokeDasharray="4 3"
                className="stroke-primary"
              />
            </svg>
            {provedLabel(profile)}
          </p>
        )}
      </div>
      <label className="flex flex-col gap-1">
        <span className="font-semibold text-label-value-12 uppercase">
          Signatures from one key:{' '}
          <InlineMarkdown>{pow2(clampedExp)}</InlineMarkdown> (
          {formatNumberWithCommas(count)})
        </span>
        <input
          type="range"
          min={meta.from}
          max={meta.to}
          step={1}
          value={clampedExp}
          onChange={(e) => setExp(Number(e.target.value))}
          className="w-full accent-brand"
        />
      </label>
      <Verdict ok={count <= meta.limit && bits >= TARGET_BITS}>
        <span className="font-semibold">
          <InlineMarkdown>{pow2(clampedExp)}</InlineMarkdown> signatures,{' '}
          {formatLarge(count)}: {bits.toFixed(1)} bits (Poisson estimate).
        </span>{' '}
        A forger needs about{' '}
        <InlineMarkdown>{pow2(Math.round(bits))}</InlineMarkdown> tries.
        {count <= meta.limit
          ? ` Within the proved ${TARGET_BITS}-bit SUF-CMA limit of ${formatNumberWithCommas(meta.limit)} signatures.`
          : ` Past ${formatNumberWithCommas(meta.limit)} signatures the Lean 4 proof no longer applies.`}
        {bits > 160 &&
          ' Above 160 bits, brute-forcing a single 20-byte hash costs less than the cover attack.'}
      </Verdict>
    </WidgetFrame>
  )
}

function SvgPow2({ exp }: { exp: number }) {
  return (
    <>
      2
      <tspan dy="-4" fontSize="8">
        {exp}
      </tspan>
      <tspan dy="4">{''}</tspan>
    </>
  )
}
