import { UnixTime } from '@l2beat/shared-pure'
import { memo, useMemo } from 'react'
import {
  BRUSH_BAR_WIDTH,
  BRUSH_HEIGHT,
  DayBrush,
} from '~/components/day-brush/DayBrush'
import { parseTimestamp } from '~/utils/dates'
import type { FlowColumn } from './flowMinutes'

const DAY_MINUTES = UnixTime.DAY / UnixTime.MINUTE
const BAR_MINUTES = 5

/** The first minute of the day that ends with the newest one, as the brush draws it */
export function getDayStart(newest: number) {
  return (
    Math.floor(newest / BAR_MINUTES) * BAR_MINUTES + BAR_MINUTES - DAY_MINUTES
  )
}

/** The day's deposits and withdrawals, up and down as in the chart, to look back through */
export function FlowsDayBrush({
  columns,
  newest,
  earliest,
  view,
  before,
  after,
  onView,
}: {
  columns: FlowColumn[]
  newest: number
  earliest: number
  view: number | undefined
  before: number
  after: number
  onView: (minute: number | undefined) => void
}) {
  const first = getDayStart(newest)
  const bars = useMemo(() => getBars(columns, first), [columns, first])
  return (
    <DayBrush
      first={first}
      length={DAY_MINUTES}
      placesPerBar={BAR_MINUTES}
      hour={UnixTime.HOUR / UnixTime.MINUTE}
      head={newest}
      earliest={earliest}
      view={view}
      before={before}
      after={after}
      onView={onView}
      viewTime={
        view === undefined
          ? ''
          : `${parseTimestamp(view * UnixTime.MINUTE).time} UTC`
      }
      label={`Deposits and withdrawals in each ${BAR_MINUTES} minutes of the last 24 hours`}
      caption={`Deposits (up) and withdrawals (down) every ${BAR_MINUTES} minutes. Drag to look back`}
    >
      {(toX) =>
        bars.map(({ bar, direction, y, height }) => (
          <Bar
            key={`${bar}-${direction}`}
            x={toX(bar)}
            y={y}
            height={height}
            isDeposit={direction === 'deposit'}
          />
        ))
      }
    </DayBrush>
  )
}

function getBars(columns: FlowColumn[], first: number) {
  const bars = new Map<
    string,
    { bar: number; direction: FlowColumn['direction']; usd: number }
  >()
  for (const { minute, direction, usd } of columns) {
    if (minute < first) continue
    const bar = Math.floor(minute / BAR_MINUTES)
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
  const scale = BRUSH_HEIGHT / (deposit + tallest('withdrawal') || 1)
  const zero = deposit * scale
  return [...bars.values()].map(({ bar, direction, usd }) => {
    // As in the chart, one too low to see is as low as can be seen
    const height = Math.max(1.5, usd * scale)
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
