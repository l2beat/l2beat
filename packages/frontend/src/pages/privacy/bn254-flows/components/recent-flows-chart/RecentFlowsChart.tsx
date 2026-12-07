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
import { useOnClickOutside } from '~/hooks/useOnClickOutside'
import { usePrefersReducedMotion } from '~/hooks/usePrefersReducedMotion'
import { useThemeTokens } from '~/hooks/useThemeTokens'
import { useImages } from '~/pages/blobs/components/live-blobs/hooks'
import { PointerTooltip } from '~/pages/blobs/components/live-blobs/PointerTooltip'
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { prepareCanvas } from '~/utils/prepareCanvas'
import { BN254_RECENT_MINUTES } from '../../bn254Advisory'
import { formatCount, formatUsd } from '../../formatFigures'
import type { LiveBn254State } from '../../useLiveBn254Tracker'
import { Bn254Number } from '../Bn254Number'
import { DirectionSwatch } from './DirectionSwatch'
import { FlowMinuteTooltip } from './FlowMinuteTooltip'
import { type FlowFilter, type FlowTotal, getFlowMinutes } from './flowMinutes'
import { getTimeScale, RecentFlowsScene } from './recentFlowsScene'
import { useServerClock } from './useServerClock'

const NARROW = 600
const NARROW_MINUTES = 15
/** Time alone moves the drawing by about a pixel a second */
const IDLE_REDRAW_MS = 250
/** A pinned tooltip starts near the top, so that its list fits */
const PINNED_MAX_Y = 100

interface Pointed {
  minute: number
  x: number
  y: number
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
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const lastDraw = useRef(0)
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
  const shown = useMemo(
    () =>
      getFlowMinutes(
        flows.filter((f) => filter === 'all' || f.direction === filter),
        { head, listedFrom, minutes },
      ),
    [flows, filter, head, listedFrom, minutes],
  )
  // A minute leaves the chart, or a reorg its flows, while it is pointed at
  const pointedColumns = shown.columns.filter(
    (c) => c.minute === pointed?.minute,
  )
  const tooltip = pointedColumns.length > 0 ? pointed : undefined

  const getNow = () => Math.max(head, getServerTime())
  const draw = useEventCallback(() => {
    const ctx =
      canvasRef.current && prepareCanvas(canvasRef.current, width, height)
    if (!ctx) return false
    const t = performance.now() / 1000
    // A pause is no reason for a leap
    const dt = Math.min(t - lastDraw.current, 1 / 15)
    lastDraw.current = t
    return scene.draw(ctx, {
      width,
      height,
      t,
      dt,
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

  const clear = () => setPointed(undefined)
  useOnClickOutside(boxRef, clear)
  useEventListener('keydown', (event) => {
    if (event.key === 'Escape') clear()
  })

  // The whole height answers for a minute, so one with a few dollars is as easy to point at as a full one
  function pointAt(event: MouseEvent<HTMLDivElement>, isPinned: boolean) {
    const box = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - box.left
    const y = event.clientY - box.top
    return {
      minute: UnixTime.toStartOf(
        getTimeScale(width, minutes, getNow()).toTime(x),
        'minute',
      ),
      x,
      y: isPinned ? Math.min(y, PINNED_MAX_Y) : y,
      isPinned,
    }
  }

  function onClick(event: MouseEvent<HTMLDivElement>) {
    const next = pointAt(event, true)
    const isSame = tooltip?.isPinned && tooltip.minute === next.minute
    setPointed(isSame ? undefined : next)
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
    const { toX, minuteWidth } = getTimeScale(width, minutes, getNow())
    setPointed({
      minute,
      x: toX(minute) + minuteWidth / 2,
      y: 0,
      isPinned: true,
    })
  }

  const directions =
    filter === 'all' ? (['deposit', 'withdrawal'] as const) : [filter]
  return (
    <div className="mb-2 flex flex-col gap-2">
      <div className="flex min-h-5 flex-wrap items-baseline gap-x-6 gap-y-1">
        {/* The width decides how many minutes there are */}
        {width > 0 && (
          <>
            <span className="text-label-value-14">
              Last {shown.minutes} min
            </span>
            {directions.map((direction) => (
              <Total
                key={direction}
                direction={direction}
                total={shown.totals[direction]}
              />
            ))}
          </>
        )}
      </div>
      <div ref={boxRef} className="relative h-[340px] md:h-[380px]">
        <div
          role="application"
          aria-label={`Deposits and withdrawals in each of the last ${shown.minutes} minutes. Use the left and right arrow keys to go through the minutes.`}
          tabIndex={0}
          className="absolute inset-0 touch-pan-y rounded-md focus-visible:outline-2 focus-visible:outline-brand"
          style={{ cursor: tooltip ? 'pointer' : undefined }}
          onPointerMove={(event) => {
            if (event.pointerType !== 'mouse' || tooltip?.isPinned) return
            setPointed(pointAt(event, false))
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
            Nothing in these minutes.
          </p>
        )}
        {tooltip && (
          <PointerTooltip
            // Follows the pointer as one, and fades in anew where it is pinned
            key={tooltip.isPinned ? tooltip.minute : 'pointer'}
            x={tooltip.x}
            y={tooltip.y}
            containerWidth={width}
            interactive={tooltip.isPinned}
          >
            <FlowMinuteTooltip
              minute={tooltip.minute}
              columns={pointedColumns}
              isPinned={tooltip.isPinned}
              protocols={tracker.protocols}
            />
          </PointerTooltip>
        )}
      </div>
    </div>
  )
}

function Total({
  direction,
  total,
}: {
  direction: RecentBn254Flow['direction']
  total: FlowTotal
}) {
  return (
    <span className="flex items-baseline gap-2 text-label-value-14">
      <span className="flex items-center gap-2 font-medium">
        <DirectionSwatch direction={direction} />
        {direction === 'deposit' ? 'Deposits' : 'Withdrawals'}
      </span>
      <span className="font-bold text-label-value-16 tabular-nums">
        <Bn254Number value={total.usd} format={formatUsd} />
      </span>
      <span className="tabular-nums">({formatCount(total.count)})</span>
    </span>
  )
}
