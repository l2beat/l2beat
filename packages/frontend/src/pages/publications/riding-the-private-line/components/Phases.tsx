import { cn } from '~/utils/cn'
import type { LineMapLayout } from '../trips/layoutLineMap'
import type { Trip } from '../trips/types'
import type { Selection } from './mapState'
import { svgButtonProps } from './marks'

/**
 * The trip's phases, each a brace over its stops. A numbered one is that step
 * of the review's advice, and a tap opens it.
 */
export function Phases({
  trip,
  y,
  layout,
  selected,
  onSelect,
}: {
  trip: Trip
  y: number
  layout: LineMapLayout
  selected: Selection | undefined
  onSelect: (target: Selection) => void
}) {
  const groups: { id: string; from: number; to: number }[] = []
  for (const stop of trip.stops) {
    const x = layout.columns.get(stop.id)?.x ?? 0
    const current = groups[groups.length - 1]
    if (current?.id === stop.phase) current.to = x
    else groups.push({ id: stop.phase, from: x, to: x })
  }
  const single = Math.max(14, Math.min(layout.step * 0.34, 20))
  const braces = [
    ...groups.map(({ id, from, to }) => {
      const pad = from === to ? single : 9
      return {
        id,
        from: from - pad,
        to: to + pad,
        ...(trip.phases[id] ?? { step: undefined, name: id }),
      }
    }),
    {
      id: 'pool',
      from: layout.pool.x,
      to: layout.pool.x + layout.pool.width,
      step: trip.pool.step,
      name: 'Wait',
    },
  ]
  // A name too wide for its gap drops a line, clear of its neighbour.
  const lowered = new Set<number>()
  let previousRight = Number.NEGATIVE_INFINITY
  for (const [i, { from, to, name }] of [...braces.entries()].sort(
    ([, a], [, b]) => a.from - b.from,
  )) {
    const centre = (from + to) / 2
    const half = getPhaseNameWidth(name) / 2
    if (centre - half < previousRight + 6) lowered.add(i)
    else previousRight = centre + half
  }
  return braces.map(({ id, from, to, step, name }, i) => {
    const centre = (from + to) / 2
    const drop = lowered.has(i) ? 13 : 0
    const advice = step ? trip.advice[Number(step) - 1] : undefined
    const active = selected?.type === 'step' && selected.id === id
    const brace = (
      <>
        <path
          d={`M${from} ${y - 5}v10M${from} ${y}H${to}M${to} ${y - 5}v10`}
          className="fill-none stroke-primary"
          strokeWidth={2}
          strokeLinecap="round"
        />
        {step && (
          <>
            <circle cx={centre} cy={y} r={8.5} className="fill-primary" />
            <text
              x={centre}
              y={y + 3.7}
              textAnchor="middle"
              className="fill-primary-invert font-bold text-[10.5px]"
            >
              {step}
            </text>
          </>
        )}
        <text
          x={centre}
          y={y + 22 + drop}
          textAnchor="middle"
          className="fill-primary font-bold text-[10.5px] uppercase tracking-[0.1em]"
        >
          {name}
        </text>
      </>
    )
    if (!advice || !step) return <g key={id}>{brace}</g>
    const half = Math.max((to - from) / 2, name.length * 4) + 6
    return (
      <g
        key={id}
        {...svgButtonProps(() =>
          onSelect({ type: 'step', id, number: Number(step) }),
        )}
        aria-label={`Step ${step} of the review's advice: ${advice.name}`}
        aria-pressed={active}
        className="group cursor-pointer outline-none"
      >
        <rect
          data-anchor={active}
          x={centre - half}
          y={y - 13}
          width={half * 2}
          height={42 + drop}
          rx={8}
          className={cn(
            'fill-transparent group-focus-visible:stroke-2 group-focus-visible:stroke-brand',
            active ? 'fill-brand/15' : 'can-hover:group-hover:fill-brand/10',
          )}
        />
        {brace}
      </g>
    )
  })
}

/** Bold caps at 10.5px with 0.1em tracking. */
function getPhaseNameWidth(name: string) {
  return name.length * 8
}
