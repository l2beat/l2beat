import { UnixTime } from '@l2beat/shared-pure'
import {
  type KeyboardEvent,
  type MouseEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useElementSize } from '~/hooks/useElementSize'
import { useEventCallback } from '~/hooks/useEventCallback'
import { useEventListener } from '~/hooks/useEventListener'
import { useIsOnScreen } from '~/hooks/useIsOnScreen'
import { useNowUntil } from '~/hooks/useNowUntil'
import { useOnClickOutside } from '~/hooks/useOnClickOutside'
import { usePrefersReducedMotion } from '~/hooks/usePrefersReducedMotion'
import { useThemeTokens } from '~/hooks/useThemeTokens'
import { useImages } from '~/pages/blobs/components/live-blobs/hooks'
import { PointerTooltip } from '~/pages/blobs/components/live-blobs/PointerTooltip'
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { parseTimestamp } from '~/utils/dates'
import { prepareCanvas } from '~/utils/prepareCanvas'
import { BN254_RECENT_MINUTES } from '../../bn254Advisory'
import { formatCount, formatUsd } from '../../formatFigures'
import type { LiveBn254State } from '../../useLiveBn254Tracker'
import { Bn254Number } from '../Bn254Number'
import { DirectionSwatch } from './DirectionSwatch'
import { FlowMinuteTooltip } from './FlowMinuteTooltip'
import {
  type FlowColumn,
  type FlowFilter,
  type FlowTotal,
  getFlowMinutes,
} from './flowMinutes'
import { getTimeScale, RecentFlowsScene } from './recentFlowsScene'
import { useServerClock } from './useServerClock'

const NARROW = 600
const NARROW_MINUTES = 15
/** Where a minute in the middle has no room for the tooltip on either side */
const NO_SIDE_ROOM = 680
const TOOLTIP_WIDTH = 356
/** Between the tooltip and its minute */
const TOOLTIP_GAP = 8
/** Time alone moves the drawing by about a pixel a second */
const IDLE_REDRAW_MS = 250
/** Blocks are twelve seconds apart, and a poll as much after one */
const LATE_SECONDS = 90
/** Longer than between two polls. Without new ones the chart would leave its totals behind */
const MAX_AHEAD_SECONDS = 20

interface Pointed {
  minute: number
  /** Stays after the pointer leaves, so its links can be reached */
  isPinned: boolean
}

/** The recent flows as they come in: a column a minute, as tall as its value */
export function RecentFlowsChart({
  flows,
  filter,
  tracker,
  read,
}: {
  /** Newest first, of both directions whatever the filter */
  flows: RecentBn254Flow[]
  filter: FlowFilter
  tracker: LiveBn254Tracker
  read: Extract<LiveBn254State, { status: 'live' }>['read']
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const plotRef = useRef<HTMLDivElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const [scene] = useState(() => new RecentFlowsScene())
  const [pointed, setPointed] = useState<Pointed>()
  const { width, height } = useElementSize(boxRef)
  const isOnScreen = useIsOnScreen(boxRef)
  const reducedMotion = usePrefersReducedMotion()
  const theme = useThemeTokens()
  const images = useImages(tracker.protocols.map((p) => p.icon))
  const getServerTime = useServerClock(read)

  const head = tracker.head.timestamp
  const listedFrom = tracker.recentFlowsFrom
  const minutes = width < NARROW ? NARROW_MINUTES : BN254_RECENT_MINUTES
  const isBelow = width < NO_SIDE_ROOM
  const readAt = Math.max(head, read.at)
  const lateAtMs = read.deviceMs + (head + LATE_SECONDS - read.at) * 1000
  const deviceMs = useNowUntil(lateAtMs)
  const isLate = deviceMs !== undefined && deviceMs > lateAtMs
  const shown = useMemo(
    () =>
      getFlowMinutes(
        flows.filter((f) => filter === 'all' || f.direction === filter),
        { now: readAt, listedFrom, minutes },
      ),
    [flows, filter, readAt, listedFrom, minutes],
  )
  // A minute leaves the chart, or a reorg its flows, while it is pointed at
  const pointedColumns = shown.columns.filter(
    (c) => c.minute === pointed?.minute,
  )
  const tooltip = pointedColumns.length > 0 ? pointed : undefined

  // With reduced motion the drawing stands still between two reads, and so do its minutes
  const getNow = () =>
    reducedMotion
      ? readAt
      : Math.max(head, Math.min(getServerTime(), readAt + MAX_AHEAD_SECONDS))
  const draw = useEventCallback(() => {
    const ctx =
      canvasRef.current && prepareCanvas(canvasRef.current, width, height)
    if (!ctx) return false
    return scene.draw(ctx, {
      width,
      height,
      t: performance.now() / 1000,
      now: getNow(),
      head,
      listedFrom,
      minutes,
      columns: shown.columns,
      filter,
      pointed: tooltip?.minute,
      reducedMotion,
      theme,
      getIcon: (id) =>
        images.get(tracker.protocols.find((p) => p.id === id)?.icon ?? ''),
    })
  })

  // biome-ignore lint/correctness/useExhaustiveDependencies: each of these is a new picture
  useEffect(() => {
    if (!isOnScreen || width === 0) return
    scene.setFlows(flows, performance.now() / 1000)
    let frame = 0
    let timeout: ReturnType<typeof setTimeout> | undefined
    const tick = () => {
      const isMoving = draw()
      if (reducedMotion) return
      if (isMoving) frame = requestAnimationFrame(tick)
      else {
        timeout = setTimeout(() => {
          frame = requestAnimationFrame(tick)
        }, IDLE_REDRAW_MS)
      }
    }
    tick()
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timeout)
    }
  }, [
    draw,
    scene,
    isOnScreen,
    width,
    height,
    reducedMotion,
    flows,
    shown,
    read.deviceMs,
    tooltip?.minute,
    theme,
    images,
  ])

  // Under the plot it can be below the screen
  const pinnedMinute = tooltip?.isPinned ? tooltip.minute : undefined
  useEffect(() => {
    if (pinnedMinute === undefined || !isBelow) return
    detailsRef.current?.scrollIntoView({
      block: 'nearest',
      behavior: reducedMotion ? 'instant' : 'smooth',
    })
  }, [pinnedMinute, isBelow, reducedMotion])

  const clear = () => setPointed(undefined)
  /** From inside the tooltip the focus would be lost with it */
  const close = () => {
    if (rootRef.current?.contains(document.activeElement)) {
      plotRef.current?.focus({ preventScroll: true })
    }
    clear()
  }
  // Its minute left the chart, or has no flows: it would open by itself with the first one
  const isPinGone = pointed?.isPinned === true && !tooltip
  useEffect(() => {
    if (!isPinGone) return
    setPointed(undefined)
    // The focus was inside the details
    if (document.activeElement === document.body) {
      plotRef.current?.focus({ preventScroll: true })
    }
  }, [isPinGone])
  useOnClickOutside(rootRef, clear)
  useEventListener('keydown', (event) => {
    if (event.key === 'Escape' && tooltip) close()
  })

  // The whole height answers for a minute, so one with a few dollars is as easy to point at as a full one
  function pointAt(event: MouseEvent<HTMLDivElement>) {
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left
    const time = getTimeScale(width, minutes, getNow()).toTime(x)
    return UnixTime.toStartOf(time, 'minute')
  }

  function onClick(event: MouseEvent<HTMLDivElement>) {
    const minute = pointAt(event)
    const isSame = tooltip?.isPinned && tooltip.minute === minute
    setPointed(isSame ? undefined : { minute, isPinned: true })
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const step =
      event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (step === 0) return
    event.preventDefault()
    const all = [...new Set(shown.columns.map((c) => c.minute))].sort(
      (a, b) => a - b,
    )
    const index = tooltip ? all.indexOf(tooltip.minute) + step : all.length - 1
    const minute = all[Math.min(all.length - 1, Math.max(0, index))]
    if (minute === undefined) return
    setPointed({ minute, isPinned: true })
  }

  const directions =
    filter === 'all' ? (['deposit', 'withdrawal'] as const) : [filter]
  const time = tooltip && getTimeScale(width, minutes, getNow())
  // Either side of the minute in the middle has room for it
  const tooltipWidth = time
    ? Math.min(
        TOOLTIP_WIDTH,
        Math.floor((width - time.minuteWidth) / 2 - TOOLTIP_GAP),
      )
    : TOOLTIP_WIDTH
  const details = tooltip && (
    <FlowMinuteTooltip
      minute={tooltip.minute}
      columns={pointedColumns}
      onClose={tooltip.isPinned ? close : undefined}
      protocols={tracker.protocols}
    />
  )
  return (
    <div ref={rootRef} className="group mb-2 flex flex-col gap-2">
      <div className="flex min-h-5 flex-wrap items-baseline gap-x-6 gap-y-1">
        {/* The width decides how many minutes there are */}
        {width > 0 && (
          <>
            <div
              className={
                isBelow
                  ? 'flex w-full items-baseline justify-between gap-6'
                  : 'contents'
              }
            >
              <span className="text-label-value-14">
                Last {shown.minutes} min
              </span>
              {/* Where there is no tooltip that shows it */}
              {isBelow && !tooltip?.isPinned && shown.columns.length > 0 && (
                <span className="text-label-value-12 group-has-[[role=application]:focus-visible]:hidden">
                  Select a minute for details
                </span>
              )}
              {/* The plot's own label says it to a screen reader */}
              {shown.columns.length > 0 && (
                <span
                  aria-hidden
                  className="order-last ml-auto hidden text-label-value-12 group-has-[[role=application]:focus-visible]:block"
                >
                  Arrow keys browse the minutes
                </span>
              )}
            </div>
            {directions.map((direction) => (
              <Total
                key={direction}
                direction={direction}
                total={shown.totals[direction]}
              />
            ))}
            {isLate && (
              <span className="font-medium text-label-value-14 text-warning">
                Feed delayed, last block seen at {parseTimestamp(head).time} UTC
              </span>
            )}
          </>
        )}
      </div>
      <div ref={boxRef} className="relative h-[340px] md:h-[380px]">
        <div
          ref={plotRef}
          role="application"
          aria-label={`Deposits and withdrawals in each of the last ${shown.minutes} minutes. Use the left and right arrow keys to go through the minutes.`}
          tabIndex={shown.columns.length > 0 ? 0 : -1}
          className="absolute inset-0 touch-pan-y rounded-md focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
          style={{ cursor: tooltip ? 'pointer' : undefined }}
          onPointerMove={(event) => {
            if (event.pointerType !== 'mouse' || tooltip?.isPinned) return
            setPointed({ minute: pointAt(event), isPinned: false })
          }}
          onPointerLeave={() => {
            if (!tooltip?.isPinned) clear()
          }}
          onClick={onClick}
          onKeyDown={onKeyDown}
        >
          <canvas ref={canvasRef} className="block size-full" />
        </div>
        {width > 0 && shown.columns.length === 0 && (
          <p className="pointer-events-none absolute inset-x-0 top-12 text-center text-paragraph-15">
            No {filter === 'all' ? 'flows' : `${filter}s`} in the last{' '}
            {shown.minutes} min.
          </p>
        )}
        {tooltip && time && !isBelow && (
          <PointerTooltip
            x={time.toX(tooltip.minute) + time.minuteWidth / 2}
            y={0}
            gap={time.minuteWidth / 2 + TOOLTIP_GAP}
            containerWidth={width}
            interactive={tooltip.isPinned}
            className="max-w-none"
          >
            {/* Less the padding and the border */}
            <div style={{ width: tooltipWidth - 26 }}>{details}</div>
          </PointerTooltip>
        )}
        <p className="sr-only" aria-live="polite">
          {tooltip?.isPinned && describeMinute(tooltip.minute, pointedColumns)}
        </p>
      </div>
      {/* There is no room beside a minute, and over the plot it would hide others */}
      {tooltip?.isPinned && isBelow && (
        <div
          ref={detailsRef}
          className="scroll-my-3 rounded-lg border border-divider p-3 font-medium text-paragraph-13 dark:bg-header-secondary"
        >
          {details}
        </div>
      )}
    </div>
  )
}

function describeMinute(minute: number, columns: FlowColumn[]) {
  const sums = columns.map(
    (c) =>
      `${c.direction === 'deposit' ? 'deposits' : 'withdrawals'} ${formatUsd(c.usd)} (${formatCount(c.count)})`,
  )
  return `${parseTimestamp(minute).time} UTC: ${sums.join(', ')}`
}

function Total({
  direction,
  total,
}: {
  direction: RecentBn254Flow['direction']
  total: FlowTotal
}) {
  return (
    <span className="flex w-full items-baseline gap-2 text-label-value-14 sm:w-auto">
      <span className="flex items-baseline gap-2 font-medium">
        <span className="flex self-center">
          <DirectionSwatch direction={direction} />
        </span>
        {direction === 'deposit' ? 'Deposits' : 'Withdrawals'}
      </span>
      <span className="font-bold text-label-value-16 tabular-nums">
        <Bn254Number value={total.usd} format={formatUsd} />
      </span>
      <span className="tabular-nums">({formatCount(total.count)})</span>
    </span>
  )
}
