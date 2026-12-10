import { useMemo, useState } from 'react'
import { InlineMarkdown } from '../../../components/DataTable'
import { coverBits, TARGET_BITS } from '../../cover'
import { formatLarge, pow2, pow2Plain } from '../../format'
import { useWidth, Verdict, WidgetFrame } from './ui'

const FROM = 20
const TO = 36
const MAX_BITS = 250
const HEIGHT = 240
const LEFT = 34
const BOTTOM = 26
const TOP = 8
const LIMIT_EXP = 30

/** Bits of security against the cover attack as the signature count grows. */
export function LifetimeChart() {
  const [setRef, width] = useWidth<HTMLDivElement>(640)
  const [exp, setExp] = useState(LIMIT_EXP)
  const points = useMemo(() => {
    const result: { exp: number; bits: number }[] = []
    for (let e = FROM; e <= TO; e += 0.25) {
      result.push({ exp: e, bits: Math.max(coverBits(2 ** e), 0) })
    }
    return result
  }, [])
  const bits = useMemo(() => coverBits(2 ** exp), [exp])

  const plotWidth = Math.max(width - LEFT - 8, 100)
  const plotHeight = HEIGHT - BOTTOM - TOP
  const x = (e: number) => LEFT + ((e - FROM) / (TO - FROM)) * plotWidth
  const y = (b: number) => TOP + (1 - b / MAX_BITS) * plotHeight
  const line = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.exp)},${y(p.bits)}`)
    .join(' ')
  const xTicks = [20, 24, 28, 32, 36]
  const yTicks = [0, 50, 100, 150, 200]

  return (
    <WidgetFrame
      title="Security against the cover attack"
      hint="Single-key security bits against the FORS cover attack as the key signs more distinct messages. Drag the slider to inspect any point along the curve."
    >
      <div ref={setRef} className="min-w-0">
        <svg
          width={width}
          height={HEIGHT}
          role="img"
          aria-label={`Security falls by about 20 bits per doubling of signatures, crossing ${TARGET_BITS} bits just above ${pow2Plain(LIMIT_EXP)}.`}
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
          {xTicks.map((e) => (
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
            x2={x(LIMIT_EXP)}
            y1={y(TARGET_BITS)}
            y2={y(TARGET_BITS)}
            strokeDasharray="4 3"
            className="stroke-primary"
          />
          <text
            x={LEFT + 6}
            y={y(TARGET_BITS) - 6}
            className="fill-primary font-medium text-[11px]"
          >
            Proved: {TARGET_BITS} bits up to <SvgPow2 exp={LIMIT_EXP} />
          </text>
          <line
            x1={x(LIMIT_EXP)}
            x2={x(LIMIT_EXP)}
            y1={TOP}
            y2={TOP + plotHeight}
            strokeDasharray="4 3"
            className="stroke-primary"
          />
          <text
            x={x(LIMIT_EXP) + 6}
            y={TOP + 12}
            className="fill-primary font-medium text-[11px]"
          >
            The limit, <SvgPow2 exp={LIMIT_EXP} />
          </text>
          <path
            d={line}
            fill="none"
            strokeWidth={2.5}
            className="stroke-brand"
          />
          <circle
            cx={x(exp)}
            cy={y(Math.max(bits, 0))}
            r={5}
            className="fill-brand stroke-2 stroke-surface-secondary"
          />
        </svg>
        <p className="text-center text-label-value-12 text-secondary">
          Signatures from one key
        </p>
      </div>
      <label className="flex flex-col gap-1">
        <span className="font-semibold text-label-value-12 uppercase">
          Signatures from one key: <InlineMarkdown>{pow2(exp)}</InlineMarkdown>
        </span>
        <input
          type="range"
          min={FROM}
          max={TO}
          step={1}
          value={exp}
          onChange={(e) => setExp(Number(e.target.value))}
          className="w-full accent-brand"
        />
      </label>
      <Verdict ok={bits >= TARGET_BITS}>
        <span className="font-semibold">
          <InlineMarkdown>{pow2(exp)}</InlineMarkdown> signatures,{' '}
          {formatLarge(2 ** exp)}: {bits.toFixed(1)} bits.
        </span>{' '}
        A forger needs about{' '}
        <InlineMarkdown>{pow2(Math.round(bits))}</InlineMarkdown> tries.
        {exp > LIMIT_EXP && (
          <>
            {' '}
            Past <InlineMarkdown>{pow2(LIMIT_EXP)}</InlineMarkdown> signatures
            no proof applies: this is an estimate for the cover attack.
          </>
        )}
        {bits > 128 &&
          ' Above 128 bits, other attacks on the 16-byte hashes cost less than this one.'}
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
