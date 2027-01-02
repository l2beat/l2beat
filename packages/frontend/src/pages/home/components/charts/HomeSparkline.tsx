import { areaY, defineChart, dot, lineY, ruleY, text } from '@tanstack/charts'
import { d3Curve } from '@tanstack/charts/d3/shape'
import { decorative } from '@tanstack/charts/mark/decorative'
import { Chart } from '@tanstack/charts/react'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { curveMonotoneX } from 'd3-shape'
import {
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import type { ChartMeta } from '~/components/core/chart/ChartContext'
import { ChartSceneStore } from '~/components/core/chart/ChartHoverOverlay'
import { AREA_FILL_OPACITY } from '~/components/core/chart/tint'
import { useHoldPageWhileScrubbing } from '~/components/core/chart/useHoldPageWhileScrubbing'
import type { HomeSparklineSeries } from '~/server/features/home/homeSeries'
import { cn } from '~/utils/cn'
import { HOME_CHART_HEIGHT_CLASS } from '../../homeStyles'
import { SparklineTooltip } from './SparklineTooltip'
import { getSparklineScale, type SparklinePoint } from './sparklineScale'

interface Props {
  series: HomeSparklineSeries
  /** What the chart shows, for screen readers: the figure's label. */
  label: string
  formatValue: (value: number) => string
  /** Overrides the home cards' height, e.g. for a one-line strip. */
  className?: string
  /** Leaves out the hairline at the period's high, for a strip too short
   *  for labels, where it reads as a stray rule above the line. */
  hideHighLine?: boolean
}

/** Every home sparkline shares the brand colour, so the cards read as a set. */
const STROKE = 'var(--chart-pink)'

/** ChartContainer needs a series; the card names it beside the chart. */
const META: ChartMeta = {
  value: { label: '', color: STROKE, indicatorType: { shape: 'line' } },
}

/**
 * A chart reduced to its line and a soft fill: no axes, a hairline at the
 * period's high and low with their values, and a dot on the latest value.
 * The high and low hairlines bound the plot; their values sit outside it,
 * above and below, so the line never runs through them.
 */
export function HomeSparkline({
  series,
  label,
  formatValue,
  className,
  hideHighLine,
}: Props) {
  const data = useMemo(
    () =>
      series.points.map(
        ([timestamp, value, ...parts]): SparklinePoint => ({
          timestamp,
          value,
          parts,
        }),
      ),
    [series],
  )

  return (
    <div className={cn('relative', HOME_CHART_HEIGHT_CLASS, className)}>
      {/* Filling an absolutely positioned box keeps the chart from ever
          pushing its wrapper taller. */}
      <div className="absolute inset-0">
        <ChartContainer
          meta={META}
          data={data}
          isLoading={false}
          isPlaceholderData={false}
          size="fill"
          loaderClassName="scale-50"
        >
          <SparklineChart
            data={data}
            series={series}
            label={label}
            formatValue={formatValue}
            hideHighLine={hideHighLine}
          />
        </ChartContainer>
      </div>
    </div>
  )
}

function SparklineChart({
  data,
  series,
  label,
  formatValue,
  hideHighLine,
}: Props & { data: SparklinePoint[] }) {
  // The scrub area maps points to pixels with the last rendered scales. It
  // is a sibling, so scrubbing does not render the chart again.
  const [sceneRef] = useState(() => new ChartSceneStore())
  const { perDay } = series
  const definition = useMemo(
    () =>
      getDefinition(
        data,
        (value) => (perDay ? `${formatValue(value)}/day` : formatValue(value)),
        hideHighLine,
      ),
    [data, formatValue, perDay, hideHighLine],
  )

  return (
    <>
      <Chart
        definition={definition}
        ariaLabel={label}
        className={CHART_CLASS}
        // Overrides the adapter's own size, so the chart fills the box.
        style={{
          position: 'absolute',
          inset: 0,
          width: 'auto',
          height: 'auto',
        }}
        onRender={({ scene }) => sceneRef.set(scene)}
      />
      <ScrubArea
        data={data}
        series={series}
        label={label}
        sceneRef={sceneRef}
        formatValue={formatValue}
      />
    </>
  )
}

/**
 * Where the pointer, a finger or the arrow keys pick a point: a cursor line,
 * a dot on the point and its tooltip, off the chart.
 */
function ScrubArea({
  data,
  series,
  label,
  sceneRef,
  formatValue,
}: Props & {
  data: SparklinePoint[]
  sceneRef: ChartSceneStore
}) {
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  useHoldPageWhileScrubbing(ref)
  const [active, setActive] = useState<number>()
  // Asked per gesture, not of the device: a tablet can have a trackpad too.
  // A pen covers the chart like a finger does.
  const [touch, setTouch] = useState(false)
  // Hidden, the tooltip and the dot under it go together.
  const hidden = useSyncExternalStore(subscribe, getShown, getNoneShown) !== id

  // A resize lays the chart out again; an open tooltip follows its point.
  const [, setLayout] = useState(0)
  const activeRef = useRef(active)
  activeRef.current = active
  useEffect(
    () =>
      sceneRef.subscribe(() => {
        if (activeRef.current !== undefined) setLayout((n) => n + 1)
      }),
    [sceneRef],
  )

  const lastIndex = data.findLastIndex((d) => d.value !== null)

  function scrub(event: PointerEvent<HTMLDivElement>) {
    const xScale = sceneRef.current?.scales.x
    if (!xScale?.invert || data.length === 0) return
    const rect = event.currentTarget.getBoundingClientRect()
    setTouch(event.pointerType !== 'mouse')
    setActive(
      nearestIndex(data, Number(xScale.invert(event.clientX - rect.left))),
    )
    show(id)
  }

  // Arrow keys walk the points, Enter brings the tooltip back after a
  // scroll has hidden it; Tab, Escape and the rest leave it be.
  function onKeyDown(event: KeyboardEvent) {
    const step =
      event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
    if (step === 0 && event.key !== 'Enter') return
    event.preventDefault()
    const from = active ?? lastIndex
    setTouch(false)
    setActive(Math.min(Math.max(from + step, 0), data.length - 1))
    show(id)
  }

  const scene = sceneRef.current
  const point = active !== undefined ? data[active] : undefined
  const x = point && scene?.scales.x?.map(point.timestamp)
  const y =
    point && point.value !== null
      ? scene?.scales.y?.map(point.value)
      : undefined
  const plot = scene?.chart

  return (
    <div
      ref={ref}
      // As on the other charts: the arrow keys walk the points.
      role="application"
      tabIndex={0}
      aria-label={`${label}: arrow keys show values`}
      className={cn(
        'absolute inset-0 rounded-sm',
        // A sideways drag scrubs the chart, a quick upright one scrolls the
        // page; a long press would select the labels.
        'touch-pan-y touch-pinch-zoom select-none [-webkit-touch-callout:none]',
        // ChartContainer hides chart outlines; a sparkline shows its own on
        // keyboard focus.
        'outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2',
      )}
      onPointerDown={scrub}
      onPointerMove={scrub}
      onPointerLeave={(event) => {
        // A lifted finger also leaves; its tooltip stays until a tap
        // elsewhere.
        if (event.pointerType === 'mouse') setActive(undefined)
      }}
      onFocus={() => show(id)}
      onBlur={() => setActive(undefined)}
      onKeyDown={onKeyDown}
    >
      {!hidden && point && x !== undefined && plot && (
        <>
          <div
            className="pointer-events-none absolute w-0.5 bg-primary"
            style={{
              top: plot.y,
              height: plot.height,
              transform: `translateX(${x - 1}px)`,
            }}
          />
          {y !== undefined && (
            <div
              className="pointer-events-none absolute rounded-full"
              style={{
                width: ACTIVE_DOT_RADIUS * 2,
                height: ACTIVE_DOT_RADIUS * 2,
                background: STROKE,
                transform: `translate(${x - ACTIVE_DOT_RADIUS}px, ${y - ACTIVE_DOT_RADIUS}px)`,
              }}
            />
          )}
          <SparklineTooltip
            point={point}
            anchorX={x}
            side={touch ? 'above' : 'below'}
            formatValue={formatValue}
            series={series}
          />
        </>
      )}
    </div>
  )
}

/**
 * Series strokes are round-ended; the high and low hairlines land on whole
 * device pixels, so the 1px lines stay sharp instead of straddling two.
 */
const CHART_CLASS = cn(
  '[&_svg]:overflow-visible [&_svg]:outline-none',
  '[&_[data-ts-key^="extreme-"]]:[shape-rendering:crispEdges]',
)

const ACTIVE_DOT_RADIUS = 3.5

/** The high and low labels sit outside the plot, in margins this tall. */
const LABEL_HEIGHT = 18

/** A shorter chart leaves the labels out: its plot would be a sliver. */
const MIN_LABELED_HEIGHT = 80

/** Between a label and its hairline. */
const LABEL_GAP = 5

/** The site's axis label size (see TimeSeriesChart). */
const LABEL_FONT_SIZE = 12

const LINE_WIDTH = 2

/**
 * How far the line's centre stays inside the high and low hairlines: half
 * the line and half the 1px hairline, so the line rests on them.
 */
const LINE_INSET = LINE_WIDTH / 2 + 0.5

/** Weeks are few enough points to round off their corners. */
const CURVE = d3Curve(curveMonotoneX)

function getDefinition(
  data: SparklinePoint[],
  formatLabel: (value: number) => string,
  hideHighLine?: boolean,
) {
  // Built per size: the line's inset is in pixels, the domain in values.
  return defineChart(({ height }) =>
    getSpec(data, formatLabel, height, hideHighLine),
  )
}

function getSpec(
  data: SparklinePoint[],
  formatLabel: (value: number) => string,
  height: number,
  hideHighLine?: boolean,
) {
  // A chart too short for them keeps the hairlines; the tooltip has values.
  const labelHeight = height >= MIN_LABELED_HEIGHT ? LABEL_HEIGHT : 0
  const plotHeight = height - 2 * labelHeight
  const { domain, range } = getSparklineScale(data, {
    plotHeight,
    inset: LINE_INSET,
  })
  const getX = (d: SparklinePoint) => d.timestamp
  const getY = (d: SparklinePoint) => d.value
  const first = data[0]
  const lastPoint = data.findLast((d) => d.value !== null)
  const xDomain: [number, number] = [
    first?.timestamp ?? 0,
    data.at(-1)?.timestamp ?? 1,
  ]

  // The hairlines mark the plot's edges, the line rests just inside them.
  const extremes = range
    ? [
        // The low is the plot's baseline, the high a gridline.
        { key: 'max', value: domain[1], stroke: 'var(--chart-grid)' },
        { key: 'min', value: domain[0], stroke: 'var(--chart-baseline)' },
      ].filter((e) => !(hideHighLine && e.key === 'max'))
    : []

  return {
    marks: [
      // Guide lines go under the series, not across it.
      ...extremes.map((e) =>
        decorative(
          ruleY([e.value], {
            id: `extreme-${e.key}`,
            y: (v) => v,
            stroke: e.stroke,
            strokeOpacity: 1,
            strokeWidth: 1,
          }),
        ),
      ),
      decorative(
        areaY(data, {
          id: 'fill',
          x: getX,
          y1: (d) => (d.value === null ? null : domain[0]),
          y2: getY,
          fill: STROKE,
          fillOpacity: AREA_FILL_OPACITY,
          curve: CURVE,
        }),
      ),
      decorative(
        lineY(data, {
          id: 'line',
          x: getX,
          y: getY,
          stroke: STROKE,
          strokeWidth: LINE_WIDTH,
          curve: CURVE,
        }),
      ),
      // The high above the right end of its line, the low below the left
      // end of its, in opposite corners of the plot. Placed by the
      // baseline: a cap height under the gap for the low label.
      ...(range && labelHeight > 0
        ? [
            decorative(
              text([{ x: xDomain[1], y: domain[1] }], {
                id: 'label-max',
                x: 'x',
                y: 'y',
                text: () => formatLabel(range.max),
                anchor: 'end',
                dy: -LABEL_GAP,
                fontSize: LABEL_FONT_SIZE,
                fill: 'var(--muted)',
              }),
            ),
            decorative(
              text([{ x: xDomain[0], y: domain[0] }], {
                id: 'label-min',
                x: 'x',
                y: 'y',
                text: () => formatLabel(range.min),
                anchor: 'start',
                dy: LABEL_GAP + LABEL_FONT_SIZE * 0.75,
                fontSize: LABEL_FONT_SIZE,
                fill: 'var(--muted)',
              }),
            ),
          ]
        : []),
      // The end dot on the last point hangs into the card's padding.
      ...(lastPoint
        ? [
            decorative(
              dot([lastPoint], {
                id: 'last',
                x: getX,
                y: getY,
                r: 3,
                fill: STROKE,
              }),
            ),
          ]
        : []),
    ],
    // Scale instances keep the domains: the plot runs to the right edge,
    // like the figures and tables, and its height is the series' range.
    scales: {
      x: { scale: scaleLinear().domain(xDomain), axis: false },
      y: { scale: scaleLinear().domain(domain), axis: false },
    },
    // Room above and below the plot for the high and low labels.
    margin: { top: labelHeight, right: 0, bottom: labelHeight, left: 0 },
    // The chart's own hover host is replaced by the scrub area above it.
    focus: false,
    pointer: false,
    keyboard: false,
    // Keeps `axis: false` literal for the build function's spec type.
  } as const
}

/** Index of the point closest to `x`; points are sorted by time. */
function nearestIndex(points: SparklinePoint[], x: number) {
  let lo = 0
  let hi = points.length - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if ((points[mid] as SparklinePoint).timestamp < x) lo = mid + 1
    else hi = mid
  }
  const prev = points[lo - 1]
  const at = points[lo]
  if (prev && at && x - prev.timestamp < at.timestamp - x) return lo - 1
  return lo
}

/**
 * The one sparkline whose tooltip may show. A tap leaves a tooltip up, so
 * without this, tapping the next chart would leave two; touching a chart
 * claims it, and scrolling the page or touching anything else hides every
 * tooltip.
 */
let shownId: string | undefined
const listeners = new Set<() => void>()

function show(id: string | undefined) {
  if (shownId === id) return
  shownId = id
  for (const listener of listeners) listener()
}

const hide = () => show(undefined)

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    window.addEventListener('scroll', hide, { passive: true })
    // Before the chart's own handler, which claims it back.
    window.addEventListener('pointerdown', hide, { capture: true })
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) {
      window.removeEventListener('scroll', hide)
      window.removeEventListener('pointerdown', hide, { capture: true })
    }
  }
}

const getShown = () => shownId
const getNoneShown = () => undefined
