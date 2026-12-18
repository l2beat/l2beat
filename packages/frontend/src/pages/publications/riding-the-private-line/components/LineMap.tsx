import type { PrivacyAdversaryId } from '@l2beat/config'
import { cn } from '~/utils/cn'
import {
  getStopChange,
  type MapColumn,
  type MapLane,
  type TripMap,
} from '../trips/compareTrips'
import { type LineMapLayout, layoutLineMap } from '../trips/layoutLineMap'
import { getReceived, WATCHERS } from '../trips/trips'
import type { Segment, Trip } from '../trips/types'
import {
  PoolShape,
  SealedDot,
  svgButtonProps,
  VERDICT_FILL,
  WatchMarkShape,
} from './marks'

const NARROW = 640
const LANE_HEIGHT = 27
const WATCHER_HEIGHT = 24
/** Room above the lanes for the slanted names. */
const NAMES_HEIGHT = 148
const FIRST_LANE_Y = NAMES_HEIGHT + 22
const POOL_CAPTION_Y = FIRST_LANE_Y + 40

export const MACHINE_FILL =
  'color-mix(in oklab, var(--positive) 10%, var(--surface-primary))'

interface Props {
  map: TripMap
  /** Width of the box the map scrolls in. */
  width: number
  /** A stop, a place, `step:<n>` or `watcher:<id>`; nothing is open at first. */
  selected: string | undefined
  onSelect: (key: string) => void
  watcher: PrivacyAdversaryId | undefined
  onWatcher: (id: PrivacyAdversaryId) => void
}

/** The key of a step of the advice, as `selected` holds it. */
export function getStepKey(step: number | string) {
  return `step:${step}`
}

export function getWatcherKey(id: PrivacyAdversaryId) {
  return `watcher:${id}`
}

interface Rows {
  lanes: Map<string, number>
  lastLane: number
  phases: number
  rail: number
  watchers: Map<PrivacyAdversaryId, number>
  lastWatcher: number
  height: number
}

/** The height does not depend on the width, so it can be reserved up front. */
export function getLineMapRows(lanes: MapLane[]): Rows {
  // The steps sit right under the lanes they group, then the operator's
  // rail, then the watchers.
  const lastLane = FIRST_LANE_Y + (lanes.length - 1) * LANE_HEIGHT
  const phases = lastLane + 42
  const rail = phases + 54
  const firstWatcher = rail + 42
  const lastWatcher = firstWatcher + (WATCHERS.length - 1) * WATCHER_HEIGHT
  return {
    lanes: new Map(
      lanes.map((lane, i) => [lane.id, FIRST_LANE_Y + i * LANE_HEIGHT]),
    ),
    lastLane,
    phases,
    rail,
    watchers: new Map(
      WATCHERS.map(({ id }, i) => [id, firstWatcher + i * WATCHER_HEIGHT]),
    ),
    lastWatcher,
    height: lastWatcher + 22,
  }
}

/**
 * The line map: a lane per piece of data, a column per stop, the five
 * watchers below. The names stay put while the map scrolls under them.
 */
export function LineMap(props: Props) {
  const { map, width } = props
  const narrow = width < NARROW
  const labelWidth = narrow ? 138 : 186
  const rows = getLineMapRows(map.lanes)
  const layout = layoutLineMap(
    map.columns,
    width - labelWidth,
    narrow ? 36 : 25,
  )
  return (
    <div className="flex w-max">
      <MapLabels {...props} rows={rows} width={labelWidth} narrow={narrow} />
      <MapBody {...props} rows={rows} layout={layout} />
    </div>
  )
}

function MapLabels({
  map: { trip, other, lanes },
  rows,
  width,
  narrow,
  watcher,
  onWatcher,
}: Props & { rows: Rows; width: number; narrow: boolean }) {
  const right = width - 22
  return (
    <svg
      width={width}
      height={rows.height}
      viewBox={`0 0 ${width} ${rows.height}`}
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
            {...svgButtonProps(() => onWatcher(id))}
            aria-pressed={watcher === id}
            aria-label={`${name}: ${verdict.value}. Show where it watches.`}
            className="group cursor-pointer outline-none"
          >
            <rect
              data-anchor={getWatcherKey(id)}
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
              className={VERDICT_FILL[verdict.sentiment]}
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
}: Props & { rows: Rows; layout: LineMapLayout }) {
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
          />
        ))}
      </g>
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
          className={dimmed(!!watcher && !!column.stop.watch[watcher])}
        >
          <StopColumn
            column={column}
            map={map}
            rows={rows}
            layout={layout}
            selected={selected === column.key}
            onSelect={() => onSelect(column.key)}
            watcher={watcher}
          />
        </g>
      ))}

      <Phases
        trip={trip}
        rows={rows}
        layout={layout}
        selected={selected}
        onSelect={onSelect}
      />
    </svg>
  )
}

function StopColumn({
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
  onSelect: () => void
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
      {...svgButtonProps(onSelect)}
      aria-label={label}
      aria-pressed={selected}
      className="group cursor-pointer outline-none"
      data-stop={key}
    >
      <rect
        data-anchor={key}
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
        y1={FIRST_LANE_Y - 20}
        y2={top - 9}
        className="stroke-secondary opacity-70"
        strokeDasharray="1.5 3.5"
      />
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
          ghost ? 'fill-secondary line-through' : 'fill-primary font-bold',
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
  selected: string | undefined
  onSelect: (key: string) => void
}) {
  const top = FIRST_LANE_Y - 16
  const bottom = rows.lastLane + 16
  const highlight = (id: string) =>
    cn(
      'fill-transparent group-focus-visible:stroke-2 group-focus-visible:stroke-brand',
      selected === id ? 'fill-brand/15' : 'can-hover:group-hover:fill-brand/10',
    )
  const { pool } = layout
  return (
    <>
      <g
        {...svgButtonProps(() => onSelect('pool'))}
        aria-label="The pool"
        aria-pressed={selected === 'pool'}
        className="group cursor-pointer outline-none"
      >
        <rect
          data-anchor="pool"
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
            {...svgButtonProps(() => onSelect(machine.id))}
            aria-label={`Your machine, ${machine.caption.toLowerCase()}`}
            aria-pressed={selected === machine.id}
            className="group cursor-pointer outline-none"
          >
            <rect
              data-anchor={machine.id}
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
}: {
  segment: Segment
  map: TripMap
  rows: Rows
  layout: LineMapLayout
  /** Belongs to the compared trip. */
  faint?: boolean
}) {
  const lane = map.lanes.find((lane) => lane.id === segment.lane)
  if (!lane || (faint && !segment.to)) return null
  const at = (ref: string) => {
    if (ref === 'pool') return layout.pool.x + layout.pool.width / 2 - 9
    const machine = map.trip.machines.findIndex(({ id }) => id === ref)
    if (machine >= 0)
      return getMachineBar(layout.machines[machine === 0 ? 0 : 1])
    const column =
      (faint && layout.columns.get(`ghost-${ref}`)) || layout.columns.get(ref)
    return column?.x ?? 0
  }
  const y = rows.lanes.get(segment.lane) ?? 0
  const x1 = at(segment.from)
  const x2 = segment.to ? at(segment.to) : x1 + 6
  return (
    <g className={cn(faint && 'opacity-35')}>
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

export function LaneLine({
  lane,
  x1,
  x2,
  y,
  width = lane.standIn ? 3.2 : 4,
  partial,
}: {
  lane: { color: string; standIn?: boolean }
  x1: number
  x2: number
  y: number
  width?: number
  partial?: boolean
}) {
  return (
    <line
      x1={x1}
      x2={x2}
      y1={y}
      y2={y}
      stroke={lane.color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={lane.standIn || partial ? '1 7' : undefined}
    />
  )
}

/** Bold caps at 10.5px with 0.1em tracking. */
function getPhaseNameWidth(name: string) {
  return name.length * 8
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

/**
 * The trip's phases, each a brace over its stops. A numbered one is that step
 * of the review's advice, and a tap opens it.
 */
function Phases({
  trip,
  rows: { phases: y },
  layout,
  selected,
  onSelect,
}: {
  trip: Trip
  rows: Rows
  layout: LineMapLayout
  selected: string | undefined
  onSelect: (key: string) => void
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
        from: from - pad,
        to: to + pad,
        ...(trip.phases[id] ?? { step: undefined, name: id }),
      }
    }),
    {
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
  return braces.map(({ from, to, step, name }, i) => {
    const centre = (from + to) / 2
    const drop = lowered.has(i) ? 13 : 0
    const advice = step ? trip.advice[Number(step) - 1] : undefined
    const key = step ? getStepKey(step) : undefined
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
    if (!advice || !key) return <g key={from}>{brace}</g>
    const half = Math.max((to - from) / 2, name.length * 4) + 6
    return (
      <g
        key={from}
        {...svgButtonProps(() => onSelect(key))}
        aria-label={`Step ${step} of the review's advice: ${advice.name}`}
        aria-pressed={selected === key}
        className="group cursor-pointer outline-none"
      >
        <rect
          data-anchor={key}
          x={centre - half}
          y={y - 13}
          width={half * 2}
          height={42 + drop}
          rx={8}
          className={cn(
            'fill-transparent group-focus-visible:stroke-2 group-focus-visible:stroke-brand',
            selected === key
              ? 'fill-brand/15'
              : 'can-hover:group-hover:fill-brand/10',
          )}
        />
        {brace}
      </g>
    )
  })
}

export function GhostDot({ x, y }: { x: number; y: number }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={5.2}
      className="fill-surface-primary stroke-secondary"
      strokeWidth={1.6}
      strokeDasharray="2.4 2.2"
    />
  )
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
