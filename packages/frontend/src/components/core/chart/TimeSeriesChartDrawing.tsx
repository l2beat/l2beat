import {
  areaY,
  barY,
  type ChartCurve,
  type ChartMark,
  createMark,
  defineChart,
  dot,
  lineY,
  rect,
  ruleY,
  type SceneNode,
  text,
} from '@tanstack/charts'
import { d3Curve } from '@tanstack/charts/d3/shape'
import { decorative } from '@tanstack/charts/mark/decorative'
import { Chart } from '@tanstack/charts/react'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { curveMonotoneX, curveStep, curveStepAfter } from 'd3-shape'
import {
  type ReactNode,
  type Ref,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { cn } from '~/utils/cn'
import { trimTrailingZeros } from '~/utils/trimTrailingZeros'
import { isSeriesSelected, useChart } from './ChartContext'
import { ChartHoverOverlay, ChartSceneStore } from './ChartHoverOverlay'
import { NoDataPatternDef } from './defs/NoDataPatternDef'
import {
  getExtent,
  getIsolatedPoints,
  getStackedKeys,
  type Plotted,
  plotRows,
} from './utils/plotSeries'
import { fitXTicks, getTimeTicks } from './utils/xAxisTicks'
import {
  fitTicks,
  getYAxisTicks,
  type YAxisTicks,
  type YAxisTicksOptions,
} from './utils/yAxisTicks'

type Value = number | null | undefined

/**
 * `value` and `value0` must be pure functions of the row: the chart redraws
 * when `data` changes, not when they do. To change what is plotted, pass new
 * rows.
 */
export interface ChartSeries<K extends string, T = unknown> {
  key: K
  /** Plotted value; `row[key]` by default. The top edge of a band. */
  value?: (row: T) => Value
  /**
   * The bottom edge, for a band between two values. Both edges are stroked
   * and marked when hovered.
   */
  value0?: (row: T) => Value
  /** Line paint; omit for a fill-only area. */
  stroke?: string
  strokeWidth?: number
  strokeOpacity?: number
  strokeDasharray?: string
  /** Area paint, or a bar's; omit for a line without fill. */
  fill?: string
  fillOpacity?: number
  curve?: 'linear' | 'step' | 'stepAfter' | 'monotone'
  /** Draw across missing values instead of leaving a gap. */
  connectNulls?: boolean
  /** A faint line under the series that bridges its gaps. */
  gapStroke?: { stroke: string; strokeOpacity: number }
  /**
   * A dot, in the series' legend color, at each value whose neighbours are
   * missing, which no line would show.
   */
  isolatedDots?: { fillOpacity?: number }
  /**
   * Stacked series sit on the ones declared before them on the same axis;
   * a lone one is drawn like any other.
   */
  stack?: boolean
  axis?: 'right'
  /**
   * A bar per row in `fill`, from `value0` (zero by default) to the value,
   * instead of a line or an area. The bars take most of the gap between
   * rows, and the x axis grows by half a gap at each end to fit them.
   */
  bar?: boolean
  /**
   * Marks the hovered row; by default on every series except bars and
   * stacked ones below the top of their stack.
   */
  activeDot?: boolean
}

export interface ChartYAxis extends YAxisTicksOptions {
  format?: (value: number) => string
  unit?: string
  dy?: number
  fontWeight?: number
}

/** A numeric x axis instead of the time axis. */
export interface ChartXAxis {
  ticks: number[]
  format: (value: number) => string
  domain?: readonly [number, number]
}

export interface ChartReferenceDot {
  x: number
  y: number
  axis?: 'right'
  r: number
  fill?: string
  fillOpacity?: number
  stroke?: string
  strokeWidth?: number
  /** Keeps pinging in its fill, like `LiveIndicator`, for a live value. */
  ping?: boolean
  label?: {
    text: string
    position: 'top' | 'bottom'
    offset?: number
    fill?: string
    fontSize?: number
    fontWeight?: number
  }
}

/** Spans the y axis; without a fill it shows the no-data hatch. */
export interface ChartReferenceArea {
  x1: number
  /** The last row by default. */
  x2?: number
  fill?: string
  fillOpacity?: number
}

/** The plot's box in px within the chart's, and the x values at its edges. */
export interface ChartPlot {
  x: number
  y: number
  width: number
  height: number
  xDomain: [number, number]
}

/** For animating a chart between its renders, without one. */
export interface TimeSeriesChartHandle {
  /** The plot's box in px within the chart's; undefined before it renders. */
  getPlotRect: () =>
    | { x: number; y: number; width: number; height: number }
    | undefined
  /**
   * Moves the series' lines and fills and the x labels by `px` along x, until
   * the next call. A render may draw them unmoved, so call it again after.
   */
  setXOffset: (px: number) => void
}

export interface TimeSeriesChartProps<T, K extends string> {
  data: T[] | undefined
  /**
   * Series in the chart meta are drawn while selected in the interactive
   * legend; the others always are.
   */
  series: ChartSeries<K, T>[]
  ariaLabel: string
  /** The row's position on the x axis; `row.timestamp` by default. */
  x?: (row: T) => number
  xAxis?: ChartXAxis
  yAxis?: ChartYAxis
  rightAxis?: ChartYAxis
  margin?: { top?: number; right?: number; bottom?: number; left?: number }
  syncedUntil?: number
  referenceAreas?: ChartReferenceArea[]
  /** Dots outside the axes' domains are not drawn. */
  referenceDots?: ChartReferenceDot[]
  /** Charts with the same id show their hover together, by x value. */
  syncId?: string
  /** Fades the other series' lines. */
  highlight?: K
  /** The plot's box and x domain, each time the chart draws. */
  onPlotRect?: (plot: ChartPlot) => void
  /** Radius of the hover dots; 4 px by default. */
  activeDotRadius?: number
  /**
   * Cuts what is drawn at the chart's box, for rows outside the x domain or
   * moved there with `setXOffset`.
   */
  clip?: boolean
  /**
   * `before` hovers the last row at or before the pointer instead of the
   * nearest one, for rows that each span up to the next, as `stepAfter`
   * draws them. The last row then only closes the step and is not hovered.
   */
  hover?: 'nearest' | 'before'
  handleRef?: Ref<TimeSeriesChartHandle>
  renderTooltip: (row: T, visibleKeys: K[]) => ReactNode
}

const SERIES_STROKE_WIDTH = 1.75
const FADED_STROKE_OPACITY = 0.2
const ISOLATED_DOT_RADIUS = 3
const Y_SCALE = 'y'
const RIGHT_SCALE = 'right-y'
/** Both axes' labels, one size so dates and values read as one system. */
const AXIS_LABEL_FONT_SIZE = 12
/** Y labels sit inside the plot, this far in from its edge. */
const Y_LABEL_INSET = 8

const chartClassNames = cn(
  // The axis options have no per-axis label color, so the x labels are
  // matched by their scene keys, which are not a documented API.
  '[&_text[data-ts-key^="x-tick-label"]]:fill-secondary',
  '[&_svg]:outline-none',
  '[&_g[data-ts-key^="reference-dot-ping"]]:origin-center [&_g[data-ts-key^="reference-dot-ping"]]:[transform-box:fill-box]',
  '[&_g[data-ts-key^="reference-dot-ping"]]:animate-ping motion-reduce:[&_g[data-ts-key^="reference-dot-ping"]]:hidden',
  // Only `highlight` changes a line's opacity.
  '[&_path]:transition-[stroke-opacity] [&_path]:duration-200 motion-reduce:[&_path]:transition-none',
)

/**
 * What `setXOffset` moves: the same x labels, and the series by the
 * library's class names, which are not a documented API either. Without
 * them the chart just stays as rendered.
 */
const X_OFFSET_SELECTOR =
  'text[data-ts-key^="x-tick-label"], .ts-chart__marks :is(.ts-chart__area, .ts-chart__line)'

const CURVES: Record<
  NonNullable<ChartSeries<string>['curve']>,
  ChartCurve | undefined
> = {
  linear: undefined,
  step: d3Curve(curveStep),
  stepAfter: d3Curve(curveStepAfter),
  monotone: d3Curve(curveMonotoneX),
}

export function TimeSeriesChartDrawing<T, K extends string>({
  data,
  series,
  ariaLabel,
  x = getTimestamp,
  xAxis,
  yAxis = {},
  rightAxis,
  margin,
  syncedUntil,
  referenceAreas,
  referenceDots,
  syncId,
  highlight,
  onPlotRect,
  activeDotRadius,
  clip,
  hover,
  handleRef,
  renderTooltip,
}: TimeSeriesChartProps<T, K>) {
  const { meta, interactiveLegend } = useChart()
  const rows = data ?? EMPTY
  const visible = series.filter(
    (s) =>
      meta[s.key] === undefined || isSeriesSelected(interactiveLegend, s.key),
  )
  const plotted = usePlotted(rows, visible)
  const stacked = getStackedKeys(visible)
  // An axis without visible series has no scale and shows no ticks.
  const hasRightAxis = !!rightAxis && visible.some((s) => s.axis === 'right')
  const scaleOf = (s: { axis?: 'right' }) =>
    s.axis === 'right' && hasRightAxis ? RIGHT_SCALE : Y_SCALE
  const noDataId = useNoDataId()

  // The unsynced area starts at the last synced row, or at the first row
  // when the synced data ends before the chart does.
  const lastSyncedRow =
    syncedUntil !== undefined
      ? (rows.findLast((d) => x(d) <= syncedUntil) ?? rows[0])
      : undefined
  const lastSyncedX = lastSyncedRow !== undefined ? x(lastSyncedRow) : undefined
  // With every series deselected the plot is empty, areas included.
  const areas: ChartReferenceArea[] =
    visible.length === 0
      ? []
      : [
          ...(lastSyncedX !== undefined ? [{ x1: lastSyncedX }] : []),
          ...(referenceAreas ?? []),
        ]
  const isolatedColors = visible.map((s) =>
    s.isolatedDots ? meta[s.key]?.color : undefined,
  )

  // The hover overlay maps rows to pixels with the last rendered scales.
  const [sceneRef] = useState(() => new ChartSceneStore())
  const svgRef = useRef<SVGSVGElement>(null)
  useImperativeHandle(
    handleRef,
    () => ({
      getPlotRect: () => sceneRef.current?.chart,
      setXOffset: (px) => {
        const elements =
          svgRef.current?.querySelectorAll<SVGElement>(X_OFFSET_SELECTOR) ?? []
        for (const element of elements) {
          // Repainting for less than this costs without showing.
          if (
            Math.abs(Number(element.dataset.xOffset ?? Number.NaN) - px) < 0.1
          ) {
            continue
          }
          element.dataset.xOffset = String(px)
          element.style.transform = px === 0 ? '' : `translateX(${px}px)`
        }
      },
    }),
    [sceneRef],
  )

  // Callers pass inline props, and a new definition rebuilds the whole
  // scene, so the memos key on values (JSON drops functions) and read
  // functions through refs. A formatter enters the key through the labels it
  // gives the ticks, so changing one rebuilds the scene. Scale factories are
  // stable imports, so they are keyed on directly.
  const axesRef = useRef({ yAxis, rightAxis, xAxis })
  axesRef.current = { yAxis, rightAxis, xAxis }
  const xRef = useRef(x)
  xRef.current = x
  const seriesKey = JSON.stringify(visible.map(({ value, value0, ...s }) => s))

  // biome-ignore lint/correctness/useExhaustiveDependencies: keyed on values, see above
  const { left, right } = useMemo(() => {
    const leftKeys = visible.filter((s) => s.axis !== 'right').map((s) => s.key)
    const rightKeys = visible
      .filter((s) => s.axis === 'right')
      .map((s) => s.key)
    return {
      left: getYAxisTicks(getExtent(plotted, leftKeys), yAxis, leftKeys.length),
      right:
        rightAxis && hasRightAxis
          ? getYAxisTicks(
              getExtent(plotted, rightKeys),
              rightAxis,
              rightKeys.length,
            )
          : undefined,
    }
  }, [
    plotted,
    seriesKey,
    JSON.stringify([yAxis, rightAxis]),
    yAxis.scale,
    rightAxis?.scale,
  ])

  const optionsKey = JSON.stringify([
    seriesKey,
    yAxis,
    rightAxis,
    left.ticks.map((v) => yAxis.format?.(v)),
    right?.ticks.map((v) => rightAxis?.format?.(v)),
    xAxis?.ticks,
    xAxis?.ticks.map(xAxis.format),
    xAxis?.domain,
    margin,
    areas,
    referenceDots,
    highlight,
    isolatedColors,
  ])

  // biome-ignore lint/correctness/useExhaustiveDependencies: keyed on values, see above
  const definition = useMemo(() => {
    const getX = (point: Plotted<T>) => xRef.current(point.row)

    const yTicksOf = (s: { axis?: 'right' }) =>
      s.axis === 'right' && right ? right : left
    const baseOf = (s: { axis?: 'right' }) => yTicksOf(s).domain[0]

    type Mark = ChartMark<
      Plotted<T>,
      number,
      number,
      number,
      number,
      'x',
      string
    >
    const fills: Mark[] = []
    const bars: Mark[] = []
    // Reference areas cover a filled series, line included, but not a
    // line-only series.
    const areaStrokes: Mark[] = []
    const lineStrokes: Mark[] = []
    const isolatedDots: Mark[] = []
    visible.forEach((s, i) => {
      const strokes = s.fill ? areaStrokes : lineStrokes
      const curve = s.curve ? CURVES[s.curve] : undefined
      const yScale = scaleOf(s)
      const top = (p: Plotted<T>) => p.top[s.key] ?? null
      if (s.bar) {
        bars.push(
          decorative(
            barY(
              plotted.filter((p) => top(p) !== null),
              {
                id: `${s.key}-bar`,
                x: getX,
                y1: (p) => p.bottom[s.key] ?? 0,
                y2: top,
                key: getX,
                fill: s.fill,
                fillOpacity: s.fillOpacity,
                yScale,
              },
            ),
          ),
        )
        return
      }
      const edges = getEdges<T>(s)
      const withValue = (y: (p: Plotted<T>) => number | null) =>
        plotted.filter((p) => y(p) !== null)
      const line = (
        id: string,
        y: (p: Plotted<T>) => number | null,
        stroke: string,
        strokeOpacity: number | undefined,
        source: Plotted<T>[],
      ) =>
        decorative(
          lineY(source, {
            id,
            x: getX,
            y,
            stroke,
            strokeWidth: s.strokeWidth ?? SERIES_STROKE_WIDTH,
            strokeOpacity,
            strokeDasharray: s.strokeDasharray,
            curve,
            yScale,
          }),
        )

      if (s.fill) {
        const base = baseOf(s)
        const source = s.connectNulls ? withValue(top) : plotted
        fills.push(
          decorative(
            areaY(source, {
              id: `${s.key}-fill`,
              x: getX,
              y1: (p) =>
                p.top[s.key] === null ? null : (p.bottom[s.key] ?? base),
              y2: top,
              fill: s.fill,
              fillOpacity: s.fillOpacity ?? 1,
              curve,
              yScale,
            }),
          ),
        )
      }
      if (s.gapStroke) {
        for (const edge of edges) {
          strokes.push(
            line(
              `${edge.id}-gap`,
              edge.y,
              s.gapStroke.stroke,
              s.gapStroke.strokeOpacity,
              withValue(edge.y),
            ),
          )
        }
      }
      if (s.stroke) {
        const strokeOpacity =
          highlight !== undefined && s.key !== highlight
            ? FADED_STROKE_OPACITY
            : s.strokeOpacity
        for (const edge of edges) {
          strokes.push(
            line(
              `${edge.id}-stroke`,
              edge.y,
              s.stroke,
              strokeOpacity,
              s.connectNulls ? withValue(edge.y) : plotted,
            ),
          )
        }
      }
      const color = isolatedColors[i]
      if (s.isolatedDots && color) {
        const points = getIsolatedPoints(plotted, s.key)
        for (const edge of edges) {
          isolatedDots.push(
            decorative(
              dot(points, {
                id: `${edge.id}-isolated`,
                x: getX,
                y: edge.y,
                r: ISOLATED_DOT_RADIUS,
                fill: color,
                fillOpacity: s.isolatedDots.fillOpacity,
                stroke: color,
                yScale,
              }),
            ),
          )
        }
      }
    })

    const lastX = rows.length > 0 ? xRef.current(rows.at(-1) as T) : 0
    const areaMarks = areas.map((area, i) =>
      decorative(
        // A rect without y endpoints is skipped, so it spans the y domain.
        rect(
          [
            {
              x1: area.x1,
              x2: area.x2 ?? lastX,
              y1: left.domain[0],
              y2: left.domain[1],
            },
          ],
          {
            id: `reference-area-${i}`,
            x1: 'x1',
            x2: 'x2',
            y1: 'y1',
            y2: 'y2',
            fill: area.fill ?? `url(#${noDataId})`,
            fillOpacity: area.fillOpacity,
            inset: 0,
            key: () => `reference-area-${i}`,
          },
        ),
      ),
    )

    const barRoom = bars.length > 0 ? minGap(rows.map(xRef.current)) / 2 : 0
    const xDomain = xAxis?.domain ?? [
      rows.length > 0 ? xRef.current(rows[0] as T) - barRoom : 0,
      rows.length > 0 ? lastX + barRoom : 1,
    ]
    const isInDomain = (d: ChartReferenceDot) => {
      const [y0, y1] = yTicksOf(d).domain
      return d.x >= xDomain[0] && d.x <= xDomain[1] && d.y >= y0 && d.y <= y1
    }

    const dotMarks = (referenceDots ?? []).flatMap((d, i) => {
      if (!isInDomain(d)) return []
      const yScale = scaleOf(d)
      const marks = [
        decorative(
          dot([d], {
            id: `reference-dot-${i}`,
            x: 'x',
            y: 'y',
            r: d.r,
            fill: d.fill,
            fillOpacity: d.fillOpacity,
            stroke: d.stroke,
            strokeWidth: d.strokeWidth,
            yScale,
          }),
        ),
      ]
      if (d.ping) {
        marks.unshift(
          decorative(
            dot([d], {
              id: `reference-dot-ping-${i}`,
              x: 'x',
              y: 'y',
              r: d.r,
              fill: d.fill,
              fillOpacity: 0.75,
              yScale,
            }),
          ),
        )
      }
      if (d.label) {
        const { position, offset = 8 } = d.label
        marks.push(
          decorative(
            text([d], {
              id: `reference-dot-label-${i}`,
              x: 'x',
              y: 'y',
              text: () => d.label?.text,
              fill: d.label.fill ?? 'var(--primary)',
              fontSize: d.label.fontSize ?? 11,
              fontWeight: d.label.fontWeight ?? 500,
              anchor: 'middle',
              dy: position === 'top' ? -(d.r + offset) : d.r + offset + 8,
              yScale,
            }),
          ),
        )
      }
      return marks
    })

    const xTicks = xAxis
      ? {
          values: xAxis.ticks,
          format: (v: number) => axesRef.current.xAxis?.format(v) ?? String(v),
        }
      : getTimeTicks(rows.map((row) => xRef.current(row)))

    // Bottom: room for the x axis labels.
    const chartMargin = { top: 20, right: 1, bottom: 25, left: 0, ...margin }
    const plotHeight = (height: number) =>
      height - chartMargin.top - chartMargin.bottom

    return defineChart({
      // A function of the size, so the ticks can fit the plot.
      chart: ({ width, height }) => {
        const leftTicks = fitTicks(left, plotHeight(height), yAxis)
        const rightTicks = right
          ? fitTicks(right, plotHeight(height), rightAxis ?? {})
          : undefined
        // Labels that would cross the plot's edges are cut off.
        const xTickValues = fitXTicks(
          xTicks.values,
          xTicks.format,
          xDomain,
          width - chartMargin.left - chartMargin.right,
          AXIS_LABEL_FONT_SIZE,
        )
        return {
          marks: [
            ...fills,
            ...bars,
            ...areaStrokes,
            ...areaMarks,
            ...lineStrokes,
            // A mark rather than the axis grid, so it is drawn over the
            // fills.
            decorative(
              ruleY(leftTicks, {
                id: 'y-grid',
                y: (v) => v,
                stroke: 'var(--chart-grid)',
                strokeOpacity: 1,
              }),
            ),
            ...isolatedDots,
            yTickLabels([
              {
                scale: Y_SCALE,
                side: 'left',
                ticks: leftTicks,
                getAxis: () => axesRef.current.yAxis,
              },
              ...(rightTicks
                ? [
                    {
                      scale: RIGHT_SCALE,
                      side: 'right' as const,
                      ticks: rightTicks,
                      getAxis: () => axesRef.current.rightAxis ?? {},
                    },
                  ]
                : []),
            ]),
            ...dotMarks,
          ],
          // Scale instances, not factories: a factory's domain is inferred
          // from the marks, which would drop the tick-aligned y domain.
          scales: {
            x: {
              scale: scaleLinear().domain(xDomain),
              axis: {
                line: false,
                ticks: {
                  values: xTickValues,
                  size: 0,
                  format: xTicks.format,
                },
                tickLabels: {
                  fontSize: AXIS_LABEL_FONT_SIZE,
                  fontWeight: 500,
                  opacity: 1,
                },
              },
            },
            // The y labels are drawn by `yTickLabels`, over the series.
            [Y_SCALE]: { scale: yScaleOf(left, yAxis), axis: false as const },
            ...(right && rightTicks
              ? {
                  [RIGHT_SCALE]: {
                    channel: 'y' as const,
                    scale: yScaleOf(right, rightAxis ?? {}),
                    axis: false as const,
                  },
                }
              : {}),
          },
          // The theme's muted color paints the x tick labels.
          theme: { muted: 'var(--secondary)' },
          margin: chartMargin,
          // Not clipped, so lines at the domain's ends keep their full width;
          // every domain contains its data, unless the caller sets `clip`.
        }
      },
      // The library's hover host restyles the whole chart on every pointer
      // move and searches rows linearly; ChartHoverOverlay replaces it.
      focus: false,
      pointer: false,
      keyboard: false,
    })
  }, [plotted, left, right, optionsKey, yAxis.scale, rightAxis?.scale])

  // Within a stack, only its top series marks the hovered row.
  const stackTops = new Map(
    visible.filter((s) => stacked.has(s.key)).map((s) => [s.axis, s.key]),
  )
  const dots = visible
    .filter(
      (s) =>
        s.activeDot ??
        (!s.bar && (!stacked.has(s.key) || stackTops.get(s.axis) === s.key)),
    )
    .flatMap((s) =>
      getEdges<T>(s).map(({ id, y }) => ({
        key: id,
        value: (_row: T, index: number) => {
          const point = plotted[index]
          return point && y(point)
        },
        scale: scaleOf(s),
      })),
    )

  const visibleKeys = visible.map((s) => s.key)
  return (
    <>
      {areas.some((area) => area.fill === undefined) && (
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full"
        >
          <defs>
            <NoDataPatternDef id={noDataId} />
          </defs>
        </svg>
      )}
      <Chart
        definition={definition}
        ariaLabel={ariaLabel}
        className={chartClassNames}
        // Overrides the adapter's own size, so the chart fills the box.
        style={{
          position: 'absolute',
          inset: 0,
          width: 'auto',
          height: 'auto',
          overflow: clip ? 'hidden' : undefined,
        }}
        onRender={({ scene, svg }) => {
          svgRef.current = svg
          sceneRef.set(scene)
          const [from, to] = scene.scales.x?.domain ?? []
          if (typeof from === 'number' && typeof to === 'number') {
            onPlotRect?.({ ...scene.chart, xDomain: [from, to] })
          }
        }}
      />
      <ChartHoverOverlay
        rows={rows}
        x={x}
        dots={dots}
        sceneRef={sceneRef}
        ariaLabel={ariaLabel}
        syncId={syncId}
        dotRadius={activeDotRadius}
        hover={hover}
        renderTooltip={(row) => renderTooltip(row, visibleKeys)}
      />
    </>
  )
}

/** Plotted rows, recomputed when the rows or the series' shape change. */
function usePlotted<T, K extends string>(
  rows: T[],
  visible: ChartSeries<K, T>[],
): Plotted<T>[] {
  const key = visible
    .map((s) => `${s.key}:${s.stack ? 's' : ''}:${s.axis ?? ''}`)
    .join()
  const seriesRef = useRef(visible)
  seriesRef.current = visible
  // biome-ignore lint/correctness/useExhaustiveDependencies: keyed on the series shape
  return useMemo(() => plotRows(rows, seriesRef.current), [rows, key])
}

/** A document-unique id for this chart's no-data hatch. */
function useNoDataId() {
  // React's ids contain characters that are awkward inside `url(#…)`.
  return `chart${useId().replace(/[^a-zA-Z0-9]/g, '')}-no-data`
}

/** The lines a series draws: its top, and a stroked band's bottom too. */
function getEdges<T>(s: { key: string; value0?: unknown; stroke?: unknown }) {
  const top = (p: Plotted<T>) => p.top[s.key] ?? null
  const bottom = (p: Plotted<T>) => p.bottom[s.key] ?? null
  return [
    { id: s.key, y: top },
    ...(s.value0 && s.stroke ? [{ id: `${s.key}-bottom`, y: bottom }] : []),
  ]
}

/** The smallest gap between sorted values; 0 for fewer than two. */
function minGap(values: number[]) {
  let gap = Number.POSITIVE_INFINITY
  for (let i = 1; i < values.length; i++) {
    gap = Math.min(gap, (values[i] as number) - (values[i - 1] as number))
  }
  return Number.isFinite(gap) ? gap : 0
}

function getTimestamp<T>(row: T) {
  return (row as { timestamp: number }).timestamp
}

function yScaleOf(y: YAxisTicks, axis: ChartYAxis) {
  return (axis.scale ?? scaleLinear)().domain(y.domain)
}

interface YTickLabels {
  scale: string
  side: 'left' | 'right'
  ticks: number[]
  getAxis: () => ChartYAxis
}

/**
 * Y tick labels inside the plot, 8px in from its edge, drawn over the series
 * so fills don't hide them. Plain text: no chip, halo or background behind
 * axis labels (owner ruling).
 */
function yTickLabels(axes: YTickLabels[]) {
  return createMark<never, number, number, 'x', string>(() => ({
    id: 'y-tick-labels',
    channels: {},
    render: ({ chart, scales }) => {
      const labels: SceneNode[] = []
      for (const { scale, side, ticks, getAxis } of axes) {
        const y = scales[scale]
        if (!y) continue
        const {
          format,
          unit = '',
          dy = -10,
          fontSize = AXIS_LABEL_FONT_SIZE,
          fontWeight = 500,
        } = getAxis()
        const anchor = side === 'left' ? 'start' : 'end'
        const x =
          side === 'left'
            ? chart.x + Y_LABEL_INSET
            : chart.x + chart.width - Y_LABEL_INSET
        const prefix = side === 'left' ? 'y-tick' : 'right-y-tick'
        for (const value of ticks) {
          // Formatters round to a fixed number of decimals; the padding
          // zeros ("15.00 GiB", "$18.00B") tell no two ticks apart.
          const label = `${trimTrailingZeros(format ? format(value) : String(value))}${unit}`
          const labelY = y.map(value) + dy
          labels.push({
            kind: 'label',
            key: `${prefix}-label:${value}`,
            x,
            y: labelY,
            text: label,
            anchor,
            baseline: 'middle',
            fontSize,
            fontWeight,
            style: { fill: 'var(--secondary)' },
          })
        }
      }
      return { nodes: labels }
    },
  }))
}

const EMPTY: never[] = []
