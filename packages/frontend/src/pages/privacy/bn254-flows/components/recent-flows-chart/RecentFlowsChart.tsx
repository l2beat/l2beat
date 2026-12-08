import { slotAt, UnixTime } from '@l2beat/shared-pure'
import { useQuery } from '@tanstack/react-query'
import {
  type KeyboardEvent,
  type MouseEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  ChainClockContext,
  createChainClock,
} from '~/components/chain-clock/chainClock'
import { NextBlock } from '~/components/chain-clock/NextBlock'
import { Skeleton } from '~/components/core/Skeleton'
import { useElementSize } from '~/hooks/useElementSize'
import { useEventCallback } from '~/hooks/useEventCallback'
import { useEventListener } from '~/hooks/useEventListener'
import { useIsOnScreen } from '~/hooks/useIsOnScreen'
import { useNowUntil } from '~/hooks/useNowUntil'
import { useOnClickOutside } from '~/hooks/useOnClickOutside'
import { usePrefersReducedMotion } from '~/hooks/usePrefersReducedMotion'
import { useThemeTokens } from '~/hooks/useThemeTokens'
import {
  Legend,
  LegendValue,
} from '~/pages/blobs/components/live-blobs/blocks/BeltFrame'
import { useBeltScroll } from '~/pages/blobs/components/live-blobs/blocks/useBeltScroll'
import { useImages } from '~/pages/blobs/components/live-blobs/hooks'
import { PointerTooltip } from '~/pages/blobs/components/live-blobs/PointerTooltip'
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { useTRPC } from '~/trpc/React'
import { cn } from '~/utils/cn'
import { formatRange, parseTimestamp } from '~/utils/dates'
import { prepareCanvas } from '~/utils/prepareCanvas'
import { BN254_RECENT_MINUTES, getRecentChartFrom } from '../../bn254Advisory'
import { formatCount, formatUsd } from '../../formatFigures'
import type { LiveBn254State } from '../../useLiveBn254Tracker'
import { Bn254Number } from '../Bn254Number'
import { DirectionSwatch } from './DirectionSwatch'
import { FlowMinuteTooltip } from './FlowMinuteTooltip'
import { FlowsDayBrush, getDayStart } from './FlowsDayBrush'
import {
  type FlowColumn,
  type FlowFilter,
  type FlowTotal,
  formatPlace,
  getFlowMinutes,
  getTotals,
  toPlace,
} from './flowMinutes'
import { layoutFlows, placeAt, rackLeft } from './flowsLayout'
import { RecentFlowsScene } from './recentFlowsScene'

const TOOLTIP_WIDTH = 356
/** Where neither side of a minute in the middle has this much room, it covers some */
const MIN_TOOLTIP_WIDTH = 304
/** Between the tooltip and its minute */
const TOOLTIP_GAP = 8
/** How far from the middle of a rack still points at it, where racks are narrow */
const REACH = 14
/** Blocks are twelve seconds apart, and a poll as much after one */
const LATE_SECONDS = 90
/** Well before the live flows, which go back half an hour, leave a gap after the day's */
const DAY_STALE_MS = 20 * UnixTime.MINUTE * 1000

interface Pointed {
  place: number
  /** Stays after the pointer leaves, so its links can be reached */
  isPinned: boolean
}

/** The recent flows as they come in: a column a minute or two, as tall as its value */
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
  const [scene] = useState(() => new RecentFlowsScene())
  const [clock] = useState(createChainClock)
  const [pointed, setPointed] = useState<Pointed>()
  /** A timestamp, as another width can number the places by other minutes */
  const [asked, setAsked] = useState<number>()
  const [held, setHeld] = useState<number>()
  const { width, height } = useElementSize(boxRef)
  const isOnScreen = useIsOnScreen(boxRef)
  const reducedMotion = usePrefersReducedMotion()
  const theme = useThemeTokens()
  const images = useImages(tracker.protocols.map((p) => p.icon))
  const trpc = useTRPC()
  const { data: day, isPending: isDayPending } = useQuery({
    ...trpc.privacy.bn254DayFlows.queryOptions(),
    enabled: isOnScreen,
    staleTime: DAY_STALE_MS,
    refetchInterval: DAY_STALE_MS,
  })

  const head = tracker.head.timestamp
  clock.correct(slotAt(head))
  const layout = useMemo(() => layoutFlows(width, height), [width, height])
  const { minutes } = layout
  const newest = toPlace(head, minutes)
  const lateAtMs = read.deviceMs + (head + LATE_SECONDS - read.at) * 1000
  const deviceMs = useNowUntil(lateAtMs)
  const isLate = deviceMs !== undefined && deviceMs > lateAtMs

  // The day moves on under a view of its oldest minutes
  const earliest = day
    ? Math.min(getDayStart(newest, minutes) + layout.before, newest)
    : newest
  const clampView = (place: number | undefined) => {
    if (place === undefined) return undefined
    const clamped = Math.max(Math.round(place), earliest)
    return clamped < newest ? clamped : undefined
  }
  const view = clampView(
    asked === undefined ? undefined : toPlace(asked, minutes),
  )
  const goTo = (place: number | undefined) => {
    const to = clampView(place)
    setAsked(to === undefined ? undefined : to * minutes * UnixTime.MINUTE)
  }
  const bay = view ?? newest

  const liveFrom = Math.max(tracker.recentFlowsFrom, getRecentChartFrom(head))
  const { columns, isKnown } = useMemo(
    () =>
      getFlowMinutes({
        live: { flows, from: liveFrom, to: head },
        day,
        filter,
        minutes,
      }),
    [flows, liveFrom, head, day, filter, minutes],
  )
  const firstInView = bay - layout.before
  /** Back in time, those on the right of the bay are there too */
  const lastInView = Math.min(bay + layout.after, newest)
  const inView = (place: number) => place >= firstInView && place <= lastInView
  const totals = getTotals(columns.filter((c) => inView(c.place)))
  const missing = Array.from(
    { length: lastInView - firstInView + 1 },
    (_, i) => firstInView + i,
  ).filter((place) => !isKnown(place)).length
  // A minute leaves the chart, or a reorg its flows, while it is pointed at
  const pointedColumns = columns.filter(
    (c) => c.place === pointed?.place && inView(c.place),
  )
  const tooltip = pointedColumns.length > 0 ? pointed : undefined

  const draw = useEventCallback(() => {
    const ctx =
      canvasRef.current && prepareCanvas(canvasRef.current, width, height)
    if (!ctx) return false
    const getProtocol = (id: string) =>
      tracker.protocols.find((p) => p.id === id)
    return scene.draw(ctx, {
      layout,
      t: performance.now() / 1000,
      target: bay,
      held,
      newest,
      columns,
      isKnown,
      filter,
      pointed: tooltip?.place,
      reducedMotion,
      theme,
      getIcon: (id) => images.get(getProtocol(id)?.icon ?? ''),
      getName: (id) => getProtocol(id)?.name,
    })
  })

  // biome-ignore lint/correctness/useExhaustiveDependencies: each of these is a new picture
  useEffect(() => {
    if (!isOnScreen || width === 0) return
    scene.setFlows(flows, performance.now() / 1000)
    let frame = 0
    const tick = () => {
      if (draw() && !reducedMotion) frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [
    draw,
    scene,
    isOnScreen,
    layout,
    reducedMotion,
    flows,
    columns,
    bay,
    held,
    tooltip?.place,
    theme,
    images,
  ])

  // Text on a canvas does not change fonts by itself
  useEffect(() => {
    void document.fonts?.ready.then(() => draw())
  }, [draw])

  const clear = () => setPointed(undefined)
  /** From inside the tooltip the focus would be lost with it */
  const close = () => {
    if (rootRef.current?.contains(document.activeElement)) {
      boxRef.current?.focus({ preventScroll: true })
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
      boxRef.current?.focus({ preventScroll: true })
    }
  }, [isPinGone])
  useOnClickOutside(rootRef, clear)
  useEventListener('keydown', (event) => {
    if (event.key === 'Escape' && tooltip) close()
  })

  const swipe = useBeltScroll(boxRef, {
    position: () => scene.position,
    live: () => newest,
    blockPitch: layout.pitch,
    earliest,
    onView: (place) => goTo(place),
    onHold: (place) => {
      setHeld(place)
      if (place !== undefined) clear()
    },
  })

  // The whole height answers for a minute, so one with a few dollars is as easy to point at as a full one
  function pointAt(event: MouseEvent<HTMLDivElement>) {
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left
    const distance = (place: number) =>
      Math.abs(
        rackLeft(layout, scene.position, place) + layout.rackWidth / 2 - x,
      )
    const near = columns
      .map((c) => c.place)
      .filter((place) => inView(place) && distance(place) <= REACH)
      .sort((a, b) => distance(a) - distance(b))
    return near[0] ?? placeAt(layout, scene.position, x)
  }

  function onClick(event: MouseEvent<HTMLDivElement>) {
    if (swipe.isSwipeEnd()) return
    const place = pointAt(event)
    const isSame = tooltip?.isPinned && tooltip.place === place
    setPointed(isSame ? undefined : { place, isPinned: true })
  }

  /** Through the minutes that have flows, and back in time past those in view */
  function onKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const step =
      event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (step === 0) return
    event.preventDefault()
    const oldest = earliest - layout.before
    const all = [...new Set(columns.map((c) => c.place))]
      .filter((place) => place >= oldest)
      .sort((a, b) => a - b)
    const place = tooltip
      ? all[all.indexOf(tooltip.place) + step]
      : step === 1 && view !== undefined
        ? all.find((m) => m > bay)
        : all.findLast((m) => m <= bay)
    if (place === undefined) {
      // After the last flow there is only live
      if (step === 1) goTo(undefined)
      return
    }
    if (place < bay - layout.before) {
      goTo(place + layout.before)
    } else if (place > bay) goTo(place)
    setPointed({ place, isPinned: true })
  }

  const directions =
    filter === 'all' ? (['deposit', 'withdrawal'] as const) : [filter]
  const sideRoom = Math.floor((width - layout.rackWidth) / 2 - TOOLTIP_GAP)
  const hasSideRoom = sideRoom >= MIN_TOOLTIP_WIDTH
  const tooltipWidth = hasSideRoom
    ? Math.min(TOOLTIP_WIDTH, sideRoom)
    : Math.min(MIN_TOOLTIP_WIDTH, width)
  const isAtBottom =
    !hasSideRoom && scene.hasMoreRoomUnder(pointedColumns, layout)
  return (
    <div ref={rootRef} className="mb-2 flex flex-col gap-3">
      <div className="flex min-h-5 flex-wrap items-baseline gap-x-6 gap-y-2">
        <span className="text-label-value-14 tabular-nums leading-5">
          {view === undefined
            ? `Last ${BN254_RECENT_MINUTES} min`
            : formatRange(
                firstInView * minutes * UnixTime.MINUTE,
                Math.min((lastInView + 1) * minutes * UnixTime.MINUTE, head),
              )}
        </span>
        {/* As a pair under the rest on a phone */}
        <div className="flex gap-x-6 max-sm:order-last max-sm:w-full">
          {directions.map((direction) => (
            <Total
              key={direction}
              direction={direction}
              total={totals[direction]}
              isLive={view === undefined}
            />
          ))}
        </div>
        {missing > 0 && (
          <span className="font-medium text-label-value-14 text-warning">
            No data yet for {missing * minutes} of these minutes
          </span>
        )}
        {isLate ? (
          <span className="font-medium text-label-value-14 text-warning">
            Feed delayed, last block seen at {parseTimestamp(head).time} UTC
          </span>
        ) : (
          <ChainClockContext.Provider value={clock}>
            <NextBlock
              hidden={false}
              className={cn(
                'ml-auto h-5 self-center sm:max-lg:hidden',
                view !== undefined && 'max-sm:hidden',
              )}
            />
          </ChainClockContext.Provider>
        )}
      </div>
      <div className="relative">
        <div
          ref={boxRef}
          role="application"
          aria-label={`Deposits and withdrawals in ${BN254_RECENT_MINUTES} minutes. Use the left and right arrow keys to go through them.`}
          tabIndex={0}
          // sideways swipes are the chart's; up and down still scroll the page
          className="h-[24rem] touch-pan-y rounded-md focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2 md:h-[30rem]"
          style={{ cursor: tooltip ? 'pointer' : undefined }}
          onPointerDown={swipe.handlers.onPointerDown}
          onPointerMove={(event) => {
            swipe.handlers.onPointerMove(event)
            if (event.pointerType !== 'mouse' || tooltip?.isPinned) return
            setPointed({ place: pointAt(event), isPinned: false })
          }}
          onPointerUp={swipe.handlers.onPointerUp}
          onPointerCancel={swipe.handlers.onPointerCancel}
          onPointerLeave={() => {
            if (!tooltip?.isPinned) clear()
          }}
          onClick={onClick}
          onKeyDown={onKeyDown}
        >
          <canvas ref={canvasRef} className="block size-full" />
        </div>
        {tooltip && (
          <PointerTooltip
            x={rackLeft(layout, bay, tooltip.place) + layout.rackWidth / 2}
            y={layout.rackTop}
            bottom={
              isAtBottom ? height - layout.rackBottom + TOOLTIP_GAP : undefined
            }
            gap={layout.rackWidth / 2 + TOOLTIP_GAP}
            containerWidth={width}
            interactive={tooltip.isPinned}
            className="max-w-none"
          >
            {/* Less the padding and the border */}
            <div style={{ width: tooltipWidth - 26 }}>
              <FlowMinuteTooltip
                time={formatPlace(tooltip.place, minutes)}
                columns={pointedColumns}
                onClose={tooltip.isPinned ? close : undefined}
                protocols={tracker.protocols}
              />
            </div>
          </PointerTooltip>
        )}
        <p className="sr-only" aria-live="polite">
          {tooltip?.isPinned &&
            describePlace(formatPlace(tooltip.place, minutes), pointedColumns)}
        </p>
      </div>
      {day ? (
        <FlowsDayBrush
          columns={columns}
          isKnown={isKnown}
          newest={newest}
          earliest={earliest}
          view={view}
          layout={layout}
          onView={(place) => {
            clear()
            goTo(place)
          }}
        />
      ) : isDayPending ? (
        <Skeleton className="h-14 w-full" />
      ) : (
        <p className="text-center font-medium text-label-value-12 text-secondary">
          The last 24 hours could not be loaded.
        </p>
      )}
      <Legend
        items={[
          <>
            1 tile = <LegendValue>1 deposit or withdrawal</LegendValue>
          </>,
          <>
            1 column ={' '}
            <LegendValue>
              {minutes === 1 ? '1 minute' : `${minutes} minutes`}
            </LegendValue>
          </>,
          <>
            Height = <LegendValue>USD value</LegendValue>
          </>,
        ]}
      />
    </div>
  )
}

function describePlace(time: string, columns: FlowColumn[]) {
  const sums = columns.map(
    (c) =>
      `${c.direction === 'deposit' ? 'deposits' : 'withdrawals'} ${formatUsd(c.usd)} (${formatCount(c.count)})`,
  )
  return `${time}: ${sums.join(', ')}`
}

function Total({
  direction,
  total,
  isLive,
}: {
  direction: RecentBn254Flow['direction']
  total: FlowTotal
  /** Counts up as flows come in. Between two times it would count nothing real */
  isLive: boolean
}) {
  return (
    <div className="flex items-baseline gap-2 text-label-value-14 max-sm:flex-1 max-sm:flex-col max-sm:gap-1">
      <span className="flex items-center gap-2 font-medium">
        <DirectionSwatch direction={direction} />
        {direction === 'deposit' ? 'Deposits' : 'Withdrawals'}
      </span>
      <span className="flex items-baseline gap-2 whitespace-nowrap tabular-nums">
        <span className="font-bold text-label-value-16 max-sm:text-heading-20">
          {isLive ? (
            <Bn254Number value={total.usd} format={formatUsd} />
          ) : (
            formatUsd(total.usd)
          )}
        </span>
        ({formatCount(total.count)})
      </span>
    </div>
  )
}
