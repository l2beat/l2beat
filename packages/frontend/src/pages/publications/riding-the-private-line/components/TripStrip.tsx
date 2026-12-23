import type { PrivacyAdversaryId } from '@l2beat/config'
import { useRef, useState } from 'react'
import { useElementSize } from '~/hooks/useElementSize'
import { cn } from '~/utils/cn'
import { getLane, getPoolIndex, getReceived, receives } from '../trips/trips'
import type { Stop, Trip } from '../trips/types'
import {
  LaneLine,
  PoolShape,
  SealedDot,
  svgButtonProps,
  WatchMarkShape,
} from './marks'

export interface StripRow {
  id: string
  trip: Trip
  label: string
  value: string
  valueClassName?: string
  /** What the row marks: the stops that get a lane, or that a watcher sees. */
  shows: { lane: string } | { watcher: PrivacyAdversaryId }
}

const ROW_HEIGHT = 56
const HEADER_HEIGHT = 26
/** Widest a stop's tap area grows into the free space around it. */
const MAX_TAP_WIDTH = 44

/**
 * A trip reduced to one line per row, with the pool as a band through all of
 * them. Tapping a marked stop reads it out below.
 */
export function TripStrip({ rows, hint }: { rows: StripRow[]; hint: string }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const { width } = useElementSize(boxRef)
  const [picked, setPicked] = useState<{ row: string; stop: string }>()
  const row = rows.find(({ id }) => id === picked?.row)
  const stop = row?.trip.stops.find(({ id }) => id === picked?.stop)
  const height = HEADER_HEIGHT + rows.length * ROW_HEIGHT

  return (
    <div>
      <div ref={boxRef} style={{ height }}>
        {width > 0 && (
          <Strip
            rows={rows}
            width={width}
            height={height}
            picked={picked}
            onPick={(row, stop) => setPicked({ row, stop })}
          />
        )}
      </div>
      <p
        className="mt-3 min-h-[4lh] text-paragraph-14 sm:min-h-[3lh]"
        aria-live="polite"
      >
        {row && stop ? (
          <>
            <span className="font-bold">
              Stop {row.trip.stops.indexOf(stop) + 1}, {stop.name}, {stop.what}.
            </span>{' '}
            {describeStop(row, stop)}
          </>
        ) : (
          <span className="text-secondary">{hint}</span>
        )}
      </p>
    </div>
  )
}

function describeStop({ trip, shows }: StripRow, stop: Stop) {
  if ('watcher' in shows) return stop.watch[shows.watcher]?.text
  const got = getReceived(stop).map(
    (use) =>
      `${getLane(trip, use.lane).name}${use.kind === 'sealed' ? ' (sealed)' : ''}`,
  )
  return `Gets: ${got.join(', ')}.`
}

function Strip({
  rows,
  width,
  height,
  picked,
  onPick,
}: {
  rows: StripRow[]
  width: number
  height: number
  picked: { row: string; stop: string } | undefined
  onPick: (row: string, stop: string) => void
}) {
  const poolWidth = width < 520 ? 26 : 44
  const pool = { x: (width - poolWidth) * 0.58, width: poolWidth }
  const captions = [
    { x: 0, anchor: 'start', text: 'Deposit' },
    { x: pool.x + poolWidth / 2, anchor: 'middle', text: 'The pool' },
    { x: width, anchor: 'end', text: 'Withdrawal' },
  ] as const
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="group"
      aria-label="Stops along the trip"
      className="overflow-visible"
    >
      {captions.map(({ x, anchor, text }) => (
        <text
          key={text}
          x={x}
          y={11}
          textAnchor={anchor}
          className="fill-primary font-semibold text-[11px] uppercase tracking-[0.06em]"
        >
          {text}
        </text>
      ))}
      <PoolShape
        x={pool.x}
        width={pool.width}
        top={HEADER_HEIGHT - 6}
        bottom={height - 2}
        ripples={rows
          .slice(1)
          .map((_, i) => HEADER_HEIGHT + (i + 1) * ROW_HEIGHT + 10)}
      />
      {rows.map((row, i) => (
        <Row
          key={row.id}
          row={row}
          y={HEADER_HEIGHT + i * ROW_HEIGHT + 38}
          width={width}
          pool={pool}
          picked={picked?.row === row.id ? picked.stop : undefined}
          onPick={(stop) => onPick(row.id, stop)}
        />
      ))}
    </svg>
  )
}

function Row({
  row: { trip, label, value, valueClassName, shows },
  y,
  width,
  pool,
  picked,
  onPick,
}: {
  row: StripRow
  y: number
  width: number
  pool: { x: number; width: number }
  picked: string | undefined
  onPick: (stop: string) => void
}) {
  const before = getPoolIndex(trip)
  const after = trip.stops.length - before
  const poolEnd = pool.x + pool.width
  const steps = {
    before: (pool.x - 10) / (before + 0.6),
    after: (width - poolEnd - 10) / (after + 0.5),
  }
  const xs = new Map(
    trip.stops.map((stop, i) => [
      stop.id,
      i < before
        ? 6 + steps.before * (i + 1)
        : poolEnd + 10 + steps.after * (i - before + 1),
    ]),
  )
  const gap = Math.min(steps.before, steps.after)
  const at = (ref: string) => {
    if (ref === trip.machines[0]?.id) return 4
    if (ref === trip.machines[1]?.id) return poolEnd + 10
    return xs.get(ref) ?? pool.x + pool.width / 2
  }
  const end = xs.get(trip.stops[trip.stops.length - 1]?.id ?? '') ?? width
  const lane = 'lane' in shows ? getLane(trip, shows.lane) : undefined
  const isMarked = (stop: Stop) =>
    'watcher' in shows
      ? !!stop.watch[shows.watcher]
      : !!receives(stop, shows.lane)
  const markedXs = trip.stops.filter(isMarked).map(({ id }) => xs.get(id) ?? 0)

  return (
    <g>
      <text x={0} y={y - 16} className="fill-primary font-medium text-sm">
        {label}
      </text>
      <text
        x={width}
        y={y - 16}
        textAnchor="end"
        className={cn('fill-primary font-bold text-sm', valueClassName)}
      >
        {value}
      </text>
      <line
        x1={4}
        x2={end}
        y1={y}
        y2={y}
        className="stroke-surface-tertiary"
        strokeWidth={lane ? 2 : 5}
        strokeLinecap="round"
      />
      {lane &&
        trip.segments.map((segment) =>
          segment.lane === lane.id && segment.to ? (
            <LaneLine
              key={segment.from}
              lane={lane}
              x1={at(segment.from)}
              x2={at(segment.to)}
              y={y}
              width={5}
              partial={segment.style === 'partial'}
            />
          ) : null,
        )}
      {trip.stops.map((stop, i) => {
        const x = xs.get(stop.id) ?? 0
        const watch = 'watcher' in shows ? stop.watch[shows.watcher] : undefined
        const use = lane && receives(stop, lane.id)
        if (!watch && !use) {
          return (
            <circle
              key={stop.id}
              cx={x}
              cy={y}
              r={1.7}
              className="fill-secondary"
            />
          )
        }
        const tap = getTapArea(x, markedXs)
        return (
          <g
            key={stop.id}
            {...svgButtonProps(() => onPick(stop.id))}
            aria-label={`Stop ${i + 1}, ${stop.name}, ${stop.what}`}
            aria-pressed={picked === stop.id}
            className="group cursor-pointer outline-none"
          >
            <rect
              x={x - gap / 2}
              y={y - 13}
              width={gap}
              height={26}
              rx={6}
              className={cn(
                'fill-transparent group-focus-visible:stroke-2 group-focus-visible:stroke-brand',
                picked === stop.id
                  ? 'fill-brand/25'
                  : 'can-hover:group-hover:fill-brand/10',
              )}
            />
            {watch && (
              <WatchMarkShape
                mark={watch.mark}
                x={x}
                y={y}
                // A diamond is 16 wide, so neighbours stay apart.
                scale={Math.min(1.2, gap / 17)}
              />
            )}
            {use?.kind === 'sealed' && <SealedDot x={x} y={y} />}
            {use?.kind === 'reads' && (
              <circle
                cx={x}
                cy={y}
                r={Math.min(7, gap * 0.4)}
                className="fill-surface-primary stroke-primary"
                strokeWidth={2.6}
              />
            )}
            <rect
              x={tap.left}
              y={y - 14}
              width={tap.right - tap.left}
              height={32}
              className="fill-transparent"
            />
          </g>
        )
      })}
    </g>
  )
}

/** Reaches halfway to the next marked stop on each side. */
function getTapArea(x: number, markedXs: number[]) {
  const before = markedXs.filter((other) => other < x)
  const after = markedXs.filter((other) => other > x)
  return {
    left: Math.max(x - MAX_TAP_WIDTH / 2, (Math.max(...before) + x) / 2),
    right: Math.min(x + MAX_TAP_WIDTH / 2, (Math.min(...after) + x) / 2),
  }
}
