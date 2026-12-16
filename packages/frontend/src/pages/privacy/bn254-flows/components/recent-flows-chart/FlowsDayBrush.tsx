import { clamp, UnixTime } from '@l2beat/shared-pure'
import { memo, useMemo } from 'react'
import {
  BRUSH_BAR_STEP,
  BRUSH_BAR_WIDTH,
  BRUSH_HEIGHT,
  DayBrush,
} from '~/components/day-brush/DayBrush'
import { type FlowColumn, formatPlace } from './flowMinutes'
import type { FlowsLayout } from './flowsLayout'

/** As in the chart, one too low to see is as low as can be seen */
const LOWEST_BAR = 1.5
const DAY_MINUTES = UnixTime.DAY / UnixTime.MINUTE

/** A whole number of places, for a column of one minute or two */
function getPlacesPerBar(minutes: number) {
  return minutes === 1 ? 5 : 3
}

/** The first place of the day that ends with the newest one, as the brush draws it */
export function getDayStart(newest: number, minutes: number) {
  const placesPerBar = getPlacesPerBar(minutes)
  return (
    (Math.floor(newest / placesPerBar) + 1) * placesPerBar -
    DAY_MINUTES / minutes
  )
}

/** The day's deposits and withdrawals, up and down as in the chart, to look back through */
export function FlowsDayBrush({
  columns,
  isKnown,
  layout: { minutes, before, after },
  newest,
  earliest,
  view,
  onView,
}: {
  columns: FlowColumn[]
  isKnown: (place: number) => boolean
  layout: FlowsLayout
  newest: number
  earliest: number
  view: number | undefined
  onView: (place: number | undefined) => void
}) {
  const placesPerBar = getPlacesPerBar(minutes)
  const barMinutes = placesPerBar * minutes
  const first = getDayStart(newest, minutes)
  const bars = useMemo(
    () => getBars(columns, first, placesPerBar),
    [columns, first, placesPerBar],
  )
  const incomplete = useMemo(
    () => getIncompleteBars(isKnown, first, newest, placesPerBar),
    [isKnown, first, newest, placesPerBar],
  )
  return (
    <>
      {incomplete.length > 0 && (
        <p className="mb-1 text-center font-medium text-label-value-12 text-warning">
          Data is missing where the day is shaded
        </p>
      )}
      <DayBrush
        first={first}
        // Another size of bar is another day
        key={minutes}
        length={DAY_MINUTES / minutes}
        placesPerBar={placesPerBar}
        hour={60 / minutes}
        head={newest}
        earliest={earliest}
        view={view}
        before={before}
        after={after}
        onView={onView}
        viewTime={view === undefined ? '' : formatPlace(view, minutes)}
        label={`Deposits and withdrawals in each ${barMinutes} minutes of the last 24 hours`}
        caption={`Deposits (up) and withdrawals (down) every ${barMinutes} minutes. Drag to look back`}
      >
        {(toX) => (
          <>
            {incomplete.map((bar) => (
              <rect
                key={bar}
                x={toX(bar)}
                width={BRUSH_BAR_STEP}
                height={BRUSH_HEIGHT}
                className="fill-warning/30"
              />
            ))}
            {bars.map(({ bar, direction, y, height }) => (
              <Bar
                key={`${bar}-${direction}`}
                x={toX(bar)}
                y={y}
                height={height}
                isDeposit={direction === 'deposit'}
              />
            ))}
          </>
        )}
      </DayBrush>
    </>
  )
}

/** Those that miss some of their minutes, and would look quiet without them */
function getIncompleteBars(
  isKnown: (place: number) => boolean,
  first: number,
  newest: number,
  placesPerBar: number,
) {
  const bars = new Set<number>()
  for (let place = first; place <= newest; place++) {
    if (!isKnown(place)) bars.add(Math.floor(place / placesPerBar))
  }
  return [...bars]
}

function getBars(columns: FlowColumn[], first: number, placesPerBar: number) {
  const bars = new Map<
    string,
    { bar: number; direction: FlowColumn['direction']; usd: number }
  >()
  for (const { place, direction, usd } of columns) {
    if (place < first) continue
    const bar = Math.floor(place / placesPerBar)
    const key = `${bar}-${direction}`
    const before = bars.get(key)?.usd ?? 0
    bars.set(key, { bar, direction, usd: before + usd })
  }
  const tallest = (direction: FlowColumn['direction']) =>
    Math.max(
      0,
      ...[...bars.values()]
        .filter((b) => b.direction === direction)
        .map((b) => b.usd),
    )
  const deposit = tallest('deposit')
  const withdrawal = tallest('withdrawal')
  const scale = BRUSH_HEIGHT / (deposit + withdrawal || 1)
  // With room for the lowest bars on both sides
  const zero = clamp(
    deposit * scale,
    deposit > 0 ? LOWEST_BAR : 0,
    BRUSH_HEIGHT - (withdrawal > 0 ? LOWEST_BAR : 0),
  )
  return [...bars.values()].map(({ bar, direction, usd }) => {
    const height = Math.max(LOWEST_BAR, usd * scale)
    const isDeposit = direction === 'deposit'
    return { bar, direction, height, y: isDeposit ? zero - height : zero }
  })
}

/** Memoized, so a new block draws the bars it changes, not all of them */
const Bar = memo(function Bar({
  x,
  y,
  height,
  isDeposit,
}: {
  x: number
  y: number
  height: number
  isDeposit: boolean
}) {
  return (
    <rect
      x={x}
      y={y}
      width={BRUSH_BAR_WIDTH}
      height={height}
      className={
        isDeposit ? 'fill-(--chart-deposits)' : 'fill-(--chart-withdrawals)'
      }
    />
  )
})
