import type { PrivacyAdversaryId } from '@l2beat/config'
import { cn } from '~/utils/cn'
import {
  getStopChange,
  type MapColumn,
  type TripMap,
} from '../trips/compareTrips'
import type { LineMapLayout } from '../trips/layoutLineMap'
import { FIRST_LANE_Y, type Rows } from '../trips/lineMapRows'
import { getReceived, WATCHERS } from '../trips/trips'
import { GhostDot, SealedDot, svgButtonProps, WatchMarkShape } from './marks'

export function StopColumn({
  column: { key, stop, number, ghost },
  map,
  rows,
  layout,
  selected,
  onSelect,
  watcher,
}: {
  column: MapColumn
  map: TripMap
  rows: Rows
  layout: LineMapLayout
  selected: boolean
  /** Left out for a stop on its way out, which nobody should land on. */
  onSelect?: () => void
  watcher: PrivacyAdversaryId | undefined
}) {
  const { x, left, right } = layout.columns.get(key) ?? {
    x: 0,
    left: 0,
    right: 0,
  }
  const before = ghost ? undefined : map.shared.get(stop.id)
  const isNew = !!map.other && !ghost && !before
  const change = before && getStopChange(stop, before)
  const uses = ghost ? getReceived(stop) : stop.gets
  const ys = uses.map((use) => rows.lanes.get(use.lane) ?? 0)
  const top = Math.min(...ys)
  const bottom = Math.max(...ys)
  const bandTop = FIRST_LANE_Y - 26
  const bandHeight = rows.lastWatcher + 14 - bandTop
  const label = ghost
    ? `Only on the ${map.other?.name.toLowerCase()}: ${stop.name}, ${stop.what}`
    : `Stop ${number}: ${stop.name}, ${stop.what}${isNew ? ', new on this trip' : ''}`

  return (
    <g
      {...(onSelect && svgButtonProps(onSelect))}
      aria-label={label}
      aria-pressed={selected}
      className="group cursor-pointer outline-none"
      data-stop={key}
    >
      <rect
        data-anchor={selected}
        x={left + 1.5}
        y={bandTop}
        width={right - left - 3}
        height={bandHeight}
        rx={8}
        className={cn(
          'fill-transparent group-focus-visible:stroke-2 group-focus-visible:stroke-brand',
          selected
            ? 'fill-brand/15'
            : cn(
                isNew && 'fill-primary/5',
                'can-hover:group-hover:fill-brand/10',
              ),
        )}
      />
      <line
        x1={x}
        x2={x}
        y1={FIRST_LANE_Y - (ghost ? 20 : 9)}
        y2={top - 9}
        className="stroke-secondary opacity-70"
        strokeDasharray="1.5 3.5"
      />
      {!ghost && (
        <text
          x={x}
          y={FIRST_LANE_Y - 13}
          textAnchor="middle"
          className="fill-primary font-medium text-[10px] tabular-nums"
        >
          {number}
        </text>
      )}
      {stop.edge && !ghost && (
        <rect
          x={x - 11.5}
          y={top - 12}
          width={23}
          height={bottom - top + 24}
          rx={10}
          className="fill-none stroke-secondary"
          strokeWidth={1.2}
          strokeDasharray="4 3"
        />
      )}
      {bottom > top && !ghost && (
        <line
          x1={x}
          x2={x}
          y1={top}
          y2={bottom}
          className="stroke-primary"
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={stop.sometimes ? '1 9' : undefined}
        />
      )}
      {uses.map((use) => {
        const y = rows.lanes.get(use.lane) ?? 0
        if (ghost) return <GhostDot key={use.lane} x={x} y={y} />
        if (use.kind === 'sealed')
          return <SealedDot key={use.lane} x={x} y={y} />
        const starts = use.kind === 'starts'
        return (
          <circle
            key={use.lane}
            cx={x}
            cy={y}
            r={starts ? 4.6 : 6.5}
            className={cn(
              'fill-surface-primary',
              starts ? 'stroke-secondary' : 'stroke-primary',
            )}
            strokeWidth={2.6}
            strokeDasharray={stop.sometimes ? '3 2.4' : undefined}
          />
        )
      })}
      {change?.gained.map((use) => (
        <circle
          key={use.lane}
          cx={x}
          cy={rows.lanes.get(use.lane)}
          r={10.5}
          className="fill-none stroke-primary"
          strokeWidth={1.3}
        />
      ))}
      {change?.lost.map((use) => (
        <GhostDot key={use.lane} x={x} y={rows.lanes.get(use.lane) ?? 0} />
      ))}
      <text
        transform={`translate(${x + 3} ${FIRST_LANE_Y - 25}) rotate(-45)`}
        className={cn(
          'text-[11.5px]',
          ghost
            ? cn(
                // Shown one at a time, or they crowd out this trip's names.
                'pointer-events-none fill-secondary line-through opacity-0 transition-opacity can-hover:group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none',
                selected && 'opacity-100',
              )
            : 'fill-primary font-bold',
        )}
      >
        {isNew && '+ '}
        {stop.name}
        <tspan dx={4} className="font-normal">
          {stop.what}
        </tspan>
      </text>
      {WATCHERS.map(({ id }) => {
        const watch = stop.watch[id]
        const was = before?.watch[id]
        const y = rows.watchers.get(id) ?? 0
        return (
          <g
            key={id}
            className={cn(
              watcher && watcher !== id && 'opacity-20',
              ghost && 'opacity-40',
            )}
          >
            {was && was.mark !== watch?.mark && (
              <g className="opacity-40">
                <WatchMarkShape
                  mark={was.mark}
                  x={x - 8}
                  y={y - 8}
                  scale={0.62}
                />
              </g>
            )}
            {watch && <WatchMarkShape mark={watch.mark} x={x} y={y} />}
          </g>
        )
      })}
      <rect
        x={left}
        y={bandTop}
        width={right - left}
        height={bandHeight}
        className="fill-transparent"
      />
    </g>
  )
}
