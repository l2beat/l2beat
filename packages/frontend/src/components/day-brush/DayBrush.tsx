import {
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { usePrefersReducedMotion } from '~/hooks/usePrefersReducedMotion'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { EASE_OUT_QUINT } from '~/utils/easing'

export const BRUSH_HEIGHT = 48
export const BRUSH_BAR_WIDTH = 3
export const BRUSH_BAR_STEP = 4
/** True to scale, the little the chart shows would be a sliver of the day */
const MIN_BAND_BARS = 2
/** Pixels, so a tap or a scroll does not drag */
const DRAG_FROM = 4

/** Places are numbered in what the chart moves by: blocks, or minutes */
interface Props {
  /** The place at the left end, which starts a bar */
  first: number
  /** How many places the day has */
  length: number
  placesPerBar: number
  /** How many are an hour */
  hour: number
  /** The newest place */
  head: number
  /** How far back it goes */
  earliest: number
  /** Where the chart is taken; undefined while live */
  view: number | undefined
  /** What the chart shows left of the view, and right of it */
  before: number
  after: number
  /** Undefined goes back to live */
  onView: (place: number | undefined) => void
  /** When `view` was */
  viewTime: string
  /** What the bars are */
  label: string
  /** The same on the screen, while live */
  caption: string
  /** The bars, given where each is by its number, `first / placesPerBar` for the first */
  children: (toX: (bar: number) => number) => ReactNode
  /** Over the bars, and not moving with them */
  rule?: ReactNode
}

/**
 * The day behind a live chart. Bars are fixed in time: the last fills in, and
 * each new one slides the day along, so the day reads as passing. The band is a
 * brush over the chart: dragging it, or pressing on the day, takes the chart there.
 */
export function DayBrush(props: Props) {
  const { first, placesPerBar, head, earliest, view, before, after } = props
  const slidingRef = useRef<SVGGElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const firstBar = first / placesPerBar
  // Bars keep their place by number and the group moves, so a new one
  // moves one element rather than all of them
  const [firstBarEver] = useState(firstBar)
  const width = (props.length / placesPerBar) * BRUSH_BAR_STEP
  const drag = useBrushDrag(props)
  // live, the bay holds the newest place
  const bay = view ?? head
  const xOf = (place: number) =>
    ((place - first) / placesPerBar) * BRUSH_BAR_STEP
  const shownLeft = xOf(bay - before)
  const shownRight = xOf(bay + after + 1)
  const bandWidth = Math.max(
    shownRight - shownLeft,
    MIN_BAND_BARS * BRUSH_BAR_STEP,
  )
  const bayX = xOf(bay + 0.5)

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new bar is what slides them
  useLayoutEffect(() => {
    if (reducedMotion) return
    slidingRef.current?.animate(
      [{ transform: `translateX(${BRUSH_BAR_STEP}px)` }, { transform: 'none' }],
      { duration: 700, easing: EASE_OUT_QUINT },
    )
  }, [firstBar, reducedMotion])

  const viewAgo = view === undefined ? '' : ago(view, head, props.hour)

  return (
    <div>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Look back through the last 24 hours"
        aria-valuemin={earliest}
        aria-valuemax={head}
        aria-valuenow={bay}
        aria-valuetext={
          view === undefined
            ? 'Live'
            : `${props.viewTime}${DOT_SEPARATOR}${viewAgo}`
        }
        // sideways drags are the brush's; up and down still scroll the page
        className={cn(
          'touch-pan-y select-none rounded-sm focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2',
          drag.dragging ? 'cursor-grabbing' : 'cursor-pointer',
        )}
        onKeyDown={(event) => onBrushKey(event, props)}
        {...drag.handlers}
      >
        <svg
          viewBox={`0 0 ${width} ${BRUSH_HEIGHT}`}
          preserveAspectRatio="none"
          className="block h-10 w-full"
          role="img"
          aria-label={props.label}
        >
          <g ref={slidingRef}>
            <rect
              x={(shownLeft + shownRight - bandWidth) / 2}
              width={bandWidth}
              y={0}
              height={BRUSH_HEIGHT}
              className="fill-brand/10 stroke-brand/40"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <g
              transform={`translate(${(firstBarEver - firstBar) * BRUSH_BAR_STEP} 0)`}
            >
              {props.children((bar) => (bar - firstBarEver) * BRUSH_BAR_STEP)}
            </g>
            <line
              x1={bayX}
              x2={bayX}
              y1={0}
              y2={BRUSH_HEIGHT}
              className="stroke-primary"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          </g>
          {props.rule}
        </svg>
      </div>
      {/* One line, as tall as the skeleton before it: the ends stay whole,
          and where the middle runs long it is cut short */}
      <div className="mt-1 grid grid-cols-[1fr_auto_1fr] items-center gap-4 font-medium text-label-value-12 text-secondary">
        <span className="shrink-0 whitespace-nowrap">24 hours ago</span>
        {view === undefined ? (
          <span className="min-w-0 truncate text-center max-md:hidden">
            {props.caption}
          </span>
        ) : (
          // on a phone, the time alone fits between the ends
          <span className="text-center">
            <span className="text-primary tabular-nums">{props.viewTime}</span>
            <span className="max-md:hidden">
              {DOT_SEPARATOR}
              {viewAgo}
            </span>
          </span>
        )}
        {view === undefined ? (
          <span className="col-start-3 justify-self-end whitespace-nowrap">
            Now
          </span>
        ) : (
          <button
            type="button"
            onClick={() => props.onView(undefined)}
            className="col-start-3 justify-self-end whitespace-nowrap font-medium text-brand-deep underline-offset-[0.3em] hover:underline"
          >
            Back to live
          </button>
        )}
      </div>
    </div>
  )
}

/**
 * A mouse jumps to where it is pressed, unless on the band, which it carries.
 * A finger does nothing on the way down, as that may start a scroll: a tap
 * jumps, and a sideways drag carries the band.
 */
function useBrushDrag({
  first,
  length,
  head,
  view,
  before,
  after,
  onView,
}: Pick<
  Props,
  'first' | 'length' | 'head' | 'view' | 'before' | 'after' | 'onView'
>) {
  const [dragging, setDragging] = useState(false)
  const drag = useRef<{
    pointerId: number
    startX: number
    startY: number
    /** From the pointer to the bay, kept as the band is carried */
    offset: number
    touch: boolean
    moved: boolean
  }>(undefined)

  const placeUnder = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const across = (event.clientX - box.left) / box.width
    return first + Math.floor(across * length)
  }

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return
    const place = placeUnder(event)
    const bay = view ?? head
    const onBand = place >= bay - before && place <= bay + after
    const touch = event.pointerType === 'touch'
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      offset: onBand ? bay - place : 0,
      touch,
      moved: false,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    if (!touch) {
      setDragging(true)
      if (!onBand) onView(place)
    }
  }

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const current = drag.current
    if (current?.pointerId !== event.pointerId) return
    if (!current.moved) {
      const across = Math.abs(event.clientX - current.startX)
      const down = Math.abs(event.clientY - current.startY)
      // a finger going more down than across is scrolling the page, and the
      // browser takes it over; it must not move the belt on its way
      if (current.touch && down > across) {
        if (down >= DRAG_FROM) drag.current = undefined
        return
      }
      if (across < DRAG_FROM) return
      current.moved = true
      setDragging(true)
    }
    onView(placeUnder(event) + current.offset)
  }

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const current = drag.current
    if (current?.pointerId !== event.pointerId) return
    if (current.touch && !current.moved) onView(placeUnder(event))
    drag.current = undefined
    setDragging(false)
  }

  const onPointerCancel = () => {
    drag.current = undefined
    setDragging(false)
  }

  return {
    dragging,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel },
  }
}

function onBrushKey(
  event: KeyboardEvent<HTMLElement>,
  { head, earliest, hour, view, onView }: Props,
) {
  const bay = view ?? head
  const to: Record<string, number | undefined> = {
    ArrowLeft: bay - 1,
    ArrowDown: bay - 1,
    ArrowRight: bay + 1,
    ArrowUp: bay + 1,
    PageDown: bay - hour,
    PageUp: bay + hour,
    Home: earliest,
    End: undefined,
    Escape: undefined,
  }
  if (!(event.key in to)) return
  // Escape while live is left to whatever else listens for it
  if (event.key === 'Escape' && view === undefined) return
  event.preventDefault()
  onView(to[event.key])
}

/** Counted back from the head, not by the device's clock, which may be off */
function ago(view: number, head: number, hour: number) {
  const minutes = Math.floor(((head - view) * 60) / hour)
  if (minutes < 1) return 'under a minute ago'
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} h ago` : `${hours} h ${rest} min ago`
}
