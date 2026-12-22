import type { PrivacyAdversaryId } from '@l2beat/config'
import { useLayoutEffect } from 'react'
import { cn } from '~/utils/cn'
import type { TripMap } from '../trips/compareTrips'
import { type LineMapLayout, layoutLineMap } from '../trips/layoutLineMap'
import {
  FIRST_LANE_Y,
  getLineMapRows,
  LANE_HEIGHT,
  type Rows,
} from '../trips/lineMapRows'
import { type MapFrame, mix } from '../trips/mixFrames'
import { WATCHERS } from '../trips/trips'
import type { Segment } from '../trips/types'
import type { Selection } from './mapState'
import {
  LaneLine,
  PoolShape,
  SealedDot,
  svgButtonProps,
  VERDICT_FILL,
} from './marks'
import { Phases } from './Phases'
import { StopColumn } from './StopColumn'
import { type Glide, useGlide } from './useGlide'

const NARROW = 640
/** Up to a tablet's width stops are spaced for a finger. */
const TOUCH = 800
const POOL_CAPTION_Y = FIRST_LANE_Y + 40

export const MACHINE_FILL =
  'color-mix(in oklab, var(--positive) 10%, var(--surface-primary))'

interface Props {
  map: TripMap
  /** Width of the box the map scrolls in. */
  width: number
  selected: Selection | undefined
  onSelect: (target: Selection) => void
  watcher: PrivacyAdversaryId | undefined
  /** Runs before each paint, as the parts may have moved. */
  onDraw?: () => void
}

/**
 * The line map: a lane per piece of data, a column per stop, the five
 * watchers below. The names stay put while the map scrolls under them.
 */
export function LineMap(props: Props) {
  const { map, width, onDraw } = props
  const narrow = width < NARROW
  const labelWidth = narrow ? 138 : 186
  const { frame, glide } = useGlide({
    map,
    rows: getLineMapRows(map.lanes),
    layout: layoutLineMap(
      map.columns,
      width - labelWidth,
      width < TOUCH ? 36 : 25,
    ),
  })
  useLayoutEffect(() => onDraw?.())
  return (
    <div className="flex w-max">
      <MapLabels
        {...props}
        rows={frame.rows}
        glide={glide}
        width={labelWidth}
        narrow={narrow}
      />
      <MapBody {...props} {...frame} glide={glide} />
    </div>
  )
}

function MapLabels({
  map: { trip, other, lanes },
  rows,
  width,
  narrow,
  watcher,
  selected,
  onSelect,
  glide,
}: Props & {
  rows: Rows
  width: number
  narrow: boolean
  glide: Glide | undefined
}) {
  const right = width - 22
  return (
    <svg
      width={width}
      height={rows.height}
      viewBox={`0 0 ${width} ${rows.height}`}
      data-labels
      className="sticky left-0 z-10 shrink-0 bg-surface-primary"
      role="group"
      aria-label="Lines and watchers"
    >
      {lanes.map((lane) => {
        const y = rows.lanes.get(lane.id) ?? 0
        return (
          <g
            key={lane.id}
            className={cn(lane.change === 'gone' && 'opacity-60')}
            style={fadeIn(glide, glide?.from.rows.lanes.has(lane.id))}
          >
            <text
              x={right}
              y={y + 4}
              textAnchor="end"
              className={cn(
                'fill-primary font-medium text-[12.5px]',
                lane.change === 'gone' && 'line-through',
              )}
            >
              {lane.change === 'new' && '+ '}
              {lane.name}
              {lane.note && !narrow && (
                <tspan
                  dx={6}
                  className="fill-secondary font-normal text-[11px]"
                >
                  {lane.note}
                </tspan>
              )}
            </text>
            <LaneLine lane={lane} x1={width - 14} x2={width - 4} y={y} />
          </g>
        )
      })}
      <Caps x={width - 4} y={rows.phases + 3.5} anchor="end">
        {narrow ? 'Steps' : "The review's steps"}
      </Caps>
      <Caps x={width - 4} y={rows.rail + 4} anchor="end">
        {trip.operator.name}
      </Caps>
      {WATCHERS.map(({ id, name }) => {
        const y = rows.watchers.get(id) ?? 0
        const verdict = trip.verdicts[id]
        const before = other?.verdicts[id]
        const moved = before && before.sentiment !== verdict.sentiment
        return (
          <g
            key={id}
            {...svgButtonProps(() => onSelect({ type: 'watcher', id }))}
            aria-pressed={watcher === id}
            aria-label={`${name}: ${verdict.value}. Show where it watches.`}
            className="group cursor-pointer outline-none"
          >
            <rect
              data-anchor={selected?.type === 'watcher' && selected.id === id}
              x={2}
              y={y - 11}
              width={width - 2}
              height={22}
              rx={6}
              className={cn(
                'fill-transparent group-focus-visible:stroke-2 group-focus-visible:stroke-brand',
                watcher === id
                  ? 'fill-brand/15'
                  : 'can-hover:group-hover:fill-brand/10',
              )}
            />
            <circle
              cx={width - 10}
              cy={y}
              r={5.5}
              className={cn(
                'transition-colors duration-200 motion-reduce:transition-none',
                VERDICT_FILL[verdict.sentiment],
              )}
            />
            {moved && (
              <g aria-hidden="true">
                <circle
                  cx={width - 32}
                  cy={y}
                  r={4.5}
                  className={cn('opacity-40', VERDICT_FILL[before.sentiment])}
                />
                <text
                  x={width - 21}
                  y={y + 3.5}
                  textAnchor="middle"
                  className="fill-secondary text-[11px]"
                >
                  ›
                </text>
              </g>
            )}
            <text
              x={width - (moved ? 42 : 22)}
              y={y + 4}
              textAnchor="end"
              className={cn(
                'fill-primary font-medium',
                narrow ? 'text-[11px]' : 'text-xs',
              )}
            >
              {narrow && moved ? name.replace('Privileged ', '') : name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function MapBody({
  map,
  rows,
  layout,
  selected,
  onSelect,
  watcher,
  glide,
}: Props & MapFrame & { glide: Glide | undefined }) {
  const { trip, other, columns } = map
  const x = (key: string) => layout.columns.get(key)?.x ?? 0
  const dimmed = (watched: boolean) =>
    cn(
      'transition-opacity motion-reduce:transition-none',
      watcher && !watched && 'opacity-20',
    )
  const first = columns[0]
  const last = columns[columns.length - 1]
  const trackStart = first ? x(first.key) - 20 : 0
  const trackEnd = last ? x(last.key) + 14 : 0
  const railStops = trip.stops.filter((s) => s.operator === trip.operator.id)

  return (
    <svg
      width={layout.width}
      height={rows.height}
      viewBox={`0 0 ${layout.width} ${rows.height}`}
      className="shrink-0"
      role="group"
      aria-label={`Line map of the ${trip.name.toLowerCase()}, ${trip.stops.length} stops`}
    >
      {WATCHERS.map(({ id }) => {
        const y = rows.watchers.get(id) ?? 0
        const verdict = trip.verdicts[id]
        return (
          <g key={id} className={dimmed(watcher === id)} aria-hidden="true">
            <line
              x1={trackStart}
              x2={trackEnd}
              y1={y}
              y2={y}
              className="stroke-divider"
              strokeWidth={5}
              strokeLinecap="round"
            />
            <text
              x={trackEnd + 12}
              y={y + 4}
              className="fill-primary font-medium text-[11px]"
            >
              {verdict.value}
            </text>
          </g>
        )
      })}

      <Places
        map={map}
        rows={rows}
        layout={layout}
        selected={selected}
        onSelect={onSelect}
      />

      <g className={cn(watcher && 'opacity-35')}>
        {other?.segments.map((segment) => (
          <SegmentLine
            key={`${segment.lane}-${segment.from}`}
            segment={segment}
            map={map}
            rows={rows}
            layout={layout}
            faint
          />
        ))}
        {trip.segments.map((segment) => (
          <SegmentLine
            key={`${segment.lane}-${segment.from}`}
            segment={segment}
            map={map}
            rows={rows}
            layout={layout}
            glide={glide}
          />
        ))}
      </g>
      {glide && <Leaving {...glide} />}
      <PlaceCaption
        x={layout.pool.x + layout.pool.width / 2 + 4}
        // High up, clear of the padlock further down.
        y={POOL_CAPTION_Y}
        background="var(--surface-info)"
      >
        The pool
      </PlaceCaption>
      {trip.machines.map((machine, i) => (
        <PlaceCaption
          key={machine.id}
          x={layout.machines[i === 0 ? 0 : 1].x + 16}
          y={(FIRST_LANE_Y + rows.lastLane) / 2}
          background={MACHINE_FILL}
        >
          {`Your machine, ${machine.caption}`}
        </PlaceCaption>
      ))}
      {trip.pool.sealedLane && (
        <SealedDot
          x={layout.pool.x + layout.pool.width / 2}
          y={rows.lanes.get(trip.pool.sealedLane) ?? 0}
        />
      )}

      <path
        d={`M${x(railStops[0]?.id ?? '')} ${rows.rail}H${x(railStops[railStops.length - 1]?.id ?? '')}`}
        className="stroke-primary"
        strokeWidth={1.5}
      />
      {railStops.map((stop) => (
        <circle
          key={stop.id}
          cx={x(stop.id)}
          cy={rows.rail}
          r={5}
          className="fill-primary"
        />
      ))}

      {columns.map((column) => (
        <g
          key={column.key}
          style={fadeIn(glide, glide?.from.layout.columns.has(column.key))}
        >
          <g className={dimmed(!!watcher && !!column.stop.watch[watcher])}>
            <StopColumn
              column={column}
              map={map}
              rows={rows}
              layout={layout}
              selected={selected?.type === 'stop' && selected.id === column.key}
              onSelect={() =>
                onSelect({ type: 'stop', id: column.key, ghost: column.ghost })
              }
              watcher={watcher}
            />
          </g>
        </g>
      ))}

      <Phases
        trip={trip}
        y={rows.phases}
        layout={layout}
        selected={selected}
        onSelect={onSelect}
      />
    </svg>
  )
}

/** The stops and lines the last map had and this one does not, fading out. */
function Leaving({ from, to, progress }: Glide) {
  return (
    <g
      aria-hidden="true"
      className="pointer-events-none"
      style={{ opacity: 1 - progress }}
    >
      {from.map.trip.segments
        .filter((segment) => !findSegment(to.map, segment))
        .map((segment) => (
          <SegmentLine
            key={`${segment.lane}-${segment.from}`}
            segment={segment}
            {...from}
          />
        ))}
      {from.map.columns
        .filter(({ key }) => !to.layout.columns.has(key))
        .map((column) => (
          <StopColumn
            key={column.key}
            column={column}
            {...from}
            selected={false}
            onSelect={() => {}}
            watcher={undefined}
          />
        ))}
    </g>
  )
}

function fadeIn(glide: Glide | undefined, wasThere: boolean | undefined) {
  return glide && !wasThere ? { opacity: glide.progress } : undefined
}

function findSegment({ trip }: TripMap, { lane, from }: Segment) {
  return trip.segments.find((s) => s.lane === lane && s.from === from)
}

/** The user's machine on both sides and the pool between them. */
function Places({
  map: { trip },
  rows,
  layout,
  selected,
  onSelect,
}: {
  map: TripMap
  rows: Rows
  layout: LineMapLayout
  selected: Selection | undefined
  onSelect: (target: Selection) => void
}) {
  const top = FIRST_LANE_Y - 16
  const bottom = rows.lastLane + 16
  const active = selected?.type === 'place' ? selected.id : undefined
  const highlight = (id: string) =>
    cn(
      'fill-transparent group-focus-visible:stroke-2 group-focus-visible:stroke-brand',
      active === id ? 'fill-brand/15' : 'can-hover:group-hover:fill-brand/10',
    )
  const { pool } = layout
  return (
    <>
      <g
        {...svgButtonProps(() => onSelect({ type: 'place', id: 'pool' }))}
        aria-label="The pool"
        aria-pressed={active === 'pool'}
        className="group cursor-pointer outline-none"
      >
        <rect
          data-anchor={active === 'pool'}
          x={pool.x - 7}
          y={top - 8}
          width={pool.width + 14}
          height={bottom - top + 16}
          rx={10}
          className={highlight('pool')}
        />
        <PoolShape
          x={pool.x}
          width={pool.width}
          top={top}
          bottom={bottom}
          ripples={getRipples(top, bottom)}
        />
      </g>
      {trip.machines.map((machine, i) => {
        const box = layout.machines[i === 0 ? 0 : 1]
        const ys = machine.lanes.map((lane) => rows.lanes.get(lane) ?? 0)
        return (
          <g
            key={machine.id}
            {...svgButtonProps(() =>
              onSelect({ type: 'place', id: machine.id }),
            )}
            aria-label={`Your machine, ${machine.caption.toLowerCase()}`}
            aria-pressed={active === machine.id}
            className="group cursor-pointer outline-none"
          >
            <rect
              data-anchor={active === machine.id}
              x={box.x - 5}
              y={top - 8}
              width={box.width + 10}
              height={bottom - top + 16}
              rx={12}
              className={highlight(machine.id)}
            />
            <rect
              x={box.x}
              y={top}
              width={box.width}
              height={bottom - top}
              rx={10}
              style={{ fill: MACHINE_FILL }}
              className="stroke-positive"
              strokeWidth={2}
            />
            <line
              x1={getMachineBar(box)}
              x2={getMachineBar(box)}
              y1={Math.min(...ys) - 7}
              y2={Math.max(...ys) + 7}
              className="stroke-primary"
              strokeWidth={6}
            />
          </g>
        )
      })}
    </>
  )
}

/** Reads upwards, over the lanes that cross it, with a gap cut into them. */
function PlaceCaption({
  x,
  y,
  background,
  children,
}: {
  x: number
  y: number
  background: string
  children: string
}) {
  return (
    <text
      transform={`translate(${x} ${y}) rotate(-90)`}
      textAnchor="middle"
      stroke={background}
      strokeWidth={5}
      strokeLinejoin="round"
      className="pointer-events-none fill-primary font-semibold text-[10px] uppercase tracking-[0.1em] [paint-order:stroke]"
    >
      {children}
    </text>
  )
}

function SegmentLine({
  segment,
  map,
  rows,
  layout,
  faint,
  glide,
}: MapFrame & {
  segment: Segment
  /** Belongs to the compared trip. */
  faint?: boolean
  glide?: Glide
}) {
  const lane = map.lanes.find((lane) => lane.id === segment.lane)
  if (!lane || (faint && !segment.to)) return null
  const y = rows.lanes.get(segment.lane) ?? 0
  const before = glide && findSegment(glide.from.map, segment)
  let [x1, x2] = getEnds(segment, { map, layout }, faint)
  if (before) {
    // A line that now ends at another stop grows or shrinks to it.
    const start = getEnds(before, glide.from)
    const end = getEnds(segment, glide.to)
    x1 = mix(start[0], end[0], glide.progress)
    x2 = mix(start[1], end[1], glide.progress)
  }
  return (
    <g className={cn(faint && 'opacity-35')} style={fadeIn(glide, !!before)}>
      <LaneLine
        lane={lane}
        x1={x1}
        x2={x2}
        y={y}
        width={faint ? 2 : undefined}
        partial={segment.style === 'partial'}
      />
      {segment.to && !segment.goesOn && (
        <line
          x1={x2 + 10}
          x2={x2 + 10}
          y1={y - 5}
          y2={y + 5}
          stroke={lane.color}
          strokeWidth={faint ? 2 : 4}
          strokeLinecap="round"
        />
      )}
    </g>
  )
}

function getEnds(
  { from, to }: Segment,
  { map, layout }: Pick<MapFrame, 'map' | 'layout'>,
  faint?: boolean,
): [number, number] {
  const at = (ref: string) => {
    if (ref === 'pool') return layout.pool.x + layout.pool.width / 2 - 9
    const machine = map.trip.machines.findIndex(({ id }) => id === ref)
    if (machine >= 0)
      return getMachineBar(layout.machines[machine === 0 ? 0 : 1])
    const column =
      (faint && layout.columns.get(`ghost-${ref}`)) || layout.columns.get(ref)
    return column?.x ?? 0
  }
  return [at(from), to ? at(to) : at(from) + 6]
}

/** Between the lanes, clear of the pool's caption and its ladder. */
function getRipples(top: number, bottom: number) {
  const ys: number[] = []
  for (
    let y = FIRST_LANE_Y + LANE_HEIGHT / 2;
    y < bottom - 10;
    y += LANE_HEIGHT
  ) {
    if (y < top + 34 || Math.abs(y - POOL_CAPTION_Y) < 46) continue
    ys.push(y)
  }
  return ys
}

function Caps({
  x,
  y,
  anchor,
  children,
}: {
  x: number
  y: number
  anchor: 'middle' | 'end'
  children: string
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      className="fill-primary font-semibold text-[10px] uppercase tracking-[0.06em]"
    >
      {children}
    </text>
  )
}

/** Where the lanes leave the machine. */
function getMachineBar({ x, width }: { x: number; width: number }) {
  return x + width - 11
}
