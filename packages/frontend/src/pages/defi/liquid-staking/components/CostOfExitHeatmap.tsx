import { UnixTime } from '@l2beat/shared-pure'
import {
  type PointerEvent,
  type ReactNode,
  useMemo,
  useRef,
  useState,
} from 'react'
import { ChartDataIndicator } from '~/components/core/chart/ChartDataIndicator'
import { ChartLoader } from '~/components/core/chart/ChartLoader'
import { ChartNoDataState } from '~/components/core/chart/ChartNoDataState'
import { previousChartDataClassName } from '~/components/core/chart/ChartPreviousData'
import {
  ChartTooltipRows,
  ChartTooltipTitle,
  ChartTooltipWrapper,
} from '~/components/core/chart/ChartTooltip'
import {
  placeBeside,
  useChartTooltip,
} from '~/components/core/chart/useChartTooltip'
import {
  fitXTicks,
  getTimeTicks,
} from '~/components/core/chart/utils/xAxisTicks'
import { TooltipRow } from '~/components/core/tooltip/TooltipParts'
import { ScrollWithGradient } from '~/components/ScrollWithGradient'
import { useResizeObserver } from '~/hooks/useResizeObserver'
import type { LiquidStakingCostOfExitPoint } from '~/server/features/defi/liquid-staking/getLiquidStakingCharts'
import { cn } from '~/utils/cn'
import {
  COST_OF_EXIT_BANDS,
  EXIT_NOT_TRACKED,
  getCostOfExitBand,
  getHeatmap,
  type Heatmap,
  type HeatmapRow,
  type HeatmapSeries,
  NO_PRICED_EXIT,
} from '../costOfExitHeatmap'
import { formatDays } from '../formatLiquidStaking'
import { COST_OF_EXIT_METRIC, formatMetricDate } from '../liquidStakingMetrics'

const ROW_GAP = 3
/** Between the labels and the rows. */
const LABEL_GAP = 8
/**
 * Rows grow past this to fill the card; past the rows that fit at it, the
 * rows scroll, so the card keeps one height whichever rows are shown.
 */
const MIN_ROW_HEIGHT = 18
/** The time axis under the rows. */
const AXIS_HEIGHT = 24
const TICK_FONT_SIZE = 12
/** The least room between two tick labels. */
const TICK_GAP = 8

/**
 * A row per protocol and a cell per day, coloured by the band its cost of
 * exit falls in. Hovering a day lists every row's value for it. Fills its
 * parent's height.
 */
export function CostOfExitHeatmap({
  series,
  data,
  isLoading,
  isPlaceholderData,
  className,
}: {
  /** Every protocol, reviewed or not: the rows scroll, so all fit. */
  series: HeatmapSeries<ReactNode>[]
  data: LiquidStakingCostOfExitPoint[] | undefined
  isLoading: boolean
  isPlaceholderData: boolean
  className?: string
}) {
  const heatmap = useMemo(
    () => (data ? getHeatmap(data, series) : undefined),
    [data, series],
  )
  const hasData = heatmap?.rows.some((row) => row.median !== null)

  return (
    <div className={cn('flex flex-col', className)}>
      {heatmap && hasData ? (
        <HeatmapPlot heatmap={heatmap} isPlaceholderData={isPlaceholderData} />
      ) : (
        <div className="relative min-h-0 flex-1">
          {isLoading ? (
            <ChartLoader className="absolute inset-0 m-auto opacity-40" />
          ) : (
            <ChartNoDataState size="regular" />
          )}
        </div>
      )}
      {/* Wraps rather than scrolls like other chart legends: every band is
          needed to read the colours. */}
      <div className="mt-2 flex shrink-0 flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
        {[...COST_OF_EXIT_BANDS, NO_PRICED_EXIT].map((band) => (
          <span
            key={band.label}
            className="flex items-center gap-[3px] whitespace-nowrap font-medium text-2xs text-primary leading-none tracking-[-0.2px]"
          >
            <ChartDataIndicator
              type={{ shape: 'square' }}
              backgroundColor={band.color}
            />
            {band.label}
          </span>
        ))}
      </div>
    </div>
  )
}

function HeatmapPlot({
  heatmap: { days, rows },
  isPlaceholderData,
}: {
  heatmap: Heatmap<ReactNode>
  isPlaceholderData: boolean
}) {
  const labelsRef = useRef<HTMLDivElement>(null)
  const plotRef = useRef<HTMLDivElement>(null)
  const labelsWidth = useResizeObserver({ ref: labelsRef }).width ?? 0
  // Measured rather than derived, so a scrollbar beside the rows can't
  // shift the axis off them.
  const plotWidth = useResizeObserver({ ref: plotRef }).width ?? 0
  const plotLeft = labelsWidth + LABEL_GAP
  const cellWidth = days.length > 0 ? plotWidth / days.length : 0
  const [hoveredKey, setHoveredKey] = useState<string | null>(null)

  // The tooltip hangs from the whole plot, outside the scrolling rows, so
  // they can't clip it.
  const tooltip = useChartTooltip({
    count: days.length,
    anchorOf: (index) => ({
      x: plotLeft + (index + 0.5) * cellWidth,
      y: (tooltip.rootRef.current?.clientHeight ?? 0) / 2,
    }),
    place: placeBeside({ x: plotLeft, width: plotWidth }),
    fitHeight: true,
    // However it closes, a later keyboard selection must not show the row
    // last pointed at.
    onSelect: (index) => {
      if (index === null) setHoveredKey(null)
    },
  })
  const { active } = tooltip
  const activeDay = active ? days[active.index] : undefined

  const ticks = useMemo(() => {
    const first = days[0]
    const last = days.at(-1)
    if (first === undefined || last === undefined) return []
    const domain = [first, last + UnixTime.DAY] as const
    const { values, format } = getTimeTicks(days)
    // The plot is narrower than a full chart's, beside the labels, so on
    // phones the labels need thinning to stay apart.
    return fitXTicks(values, format, domain, plotWidth, TICK_FONT_SIZE, {
      minGap: TICK_GAP,
    }).map((value) => ({
      value,
      label: format(value),
      left: ((value - domain[0]) / (domain[1] - domain[0])) * 100,
    }))
  }, [days, plotWidth])

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    if (cellWidth <= 0 || x < 0 || x >= rect.width) {
      tooltip.clear()
      return
    }
    const index = Math.min(days.length - 1, Math.floor(x / cellWidth))
    const row = Math.floor((y / (rect.height + ROW_GAP)) * rows.length)
    setHoveredKey(rows[row]?.key ?? null)
    const rootTop = tooltip.rootRef.current?.getBoundingClientRect().top ?? 0
    tooltip.select(index, {
      x: plotLeft + (index + 0.5) * cellWidth,
      y: event.clientY - rootTop,
    })
  }

  // Both columns lay their rows out alike, so a label lines up with its row.
  const rowStyle = { minHeight: MIN_ROW_HEIGHT }

  return (
    <div
      ref={tooltip.rootRef}
      className={cn(
        'relative flex min-h-0 flex-1 select-none flex-col',
        isPlaceholderData && previousChartDataClassName,
      )}
    >
      {/* Fades the edge with rows past it, so the cut row reads as more. */}
      <ScrollWithGradient className="min-h-0 flex-1">
        <div className="flex min-h-full" style={{ gap: LABEL_GAP }}>
          <div
            ref={labelsRef}
            className="flex min-w-0 max-w-[40%] shrink-0 flex-col"
            style={{ gap: ROW_GAP }}
          >
            {rows.map((row) => (
              <div
                key={row.key}
                className="flex flex-1 basis-0 items-center truncate whitespace-nowrap font-medium text-label-value-14 text-primary leading-none"
                style={rowStyle}
              >
                {row.label}
              </div>
            ))}
          </div>
          <div className="relative flex min-w-0 flex-1 flex-col">
            <div
              ref={plotRef}
              className="flex flex-1 flex-col outline-none"
              style={{ gap: ROW_GAP }}
              {...tooltip.interactiveProps}
              aria-label="Cost of exit per protocol and day"
              onPointerMove={onPointerMove}
              onPointerDown={onPointerMove}
            >
              {rows.map((row) =>
                // Grey all along like a row without a priced exit, but named:
                // nothing was measured, which says nothing about the exit.
                row.untracked ? (
                  <div
                    key={row.key}
                    className="flex flex-1 basis-0 items-center justify-center rounded bg-surface-secondary font-medium text-2xs text-secondary leading-none"
                    style={rowStyle}
                  >
                    {EXIT_NOT_TRACKED.label}
                  </div>
                ) : (
                  <svg
                    key={row.key}
                    className="block w-full flex-1 basis-0 overflow-hidden rounded"
                    style={rowStyle}
                    viewBox={`0 0 ${days.length} 1`}
                    preserveAspectRatio="none"
                    aria-hidden
                  >
                    {row.segments.map((segment, i) => (
                      <rect
                        key={segment.start}
                        x={segment.start}
                        // Each run reaches under the next, so no seam shows.
                        width={
                          segment.length +
                          (i < row.segments.length - 1 ? 0.5 : 0)
                        }
                        height={1}
                        fill={segment.band.color}
                      />
                    ))}
                  </svg>
                ),
              )}
            </div>
            {active && (
              <div
                className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-primary"
                style={{ left: (active.index + 0.5) * cellWidth }}
              />
            )}
          </div>
        </div>
      </ScrollWithGradient>
      <div
        className="relative shrink-0"
        style={{ height: AXIS_HEIGHT, marginLeft: plotLeft, width: plotWidth }}
        aria-hidden
      >
        {ticks.map((tick) => (
          <span
            key={tick.value}
            className="-translate-x-1/2 absolute top-1.5 whitespace-nowrap font-medium text-label-value-12 text-secondary"
            style={{ left: `${tick.left}%` }}
          >
            {tick.label}
          </span>
        ))}
      </div>
      <div {...tooltip.tooltipProps}>
        {active && activeDay !== undefined && (
          <HeatmapTooltip
            rows={rows}
            index={active.index}
            day={activeDay}
            hoveredKey={hoveredKey}
          />
        )}
      </div>
    </div>
  )
}

function HeatmapTooltip({
  rows,
  index,
  day,
  hoveredKey,
}: {
  rows: HeatmapRow<ReactNode>[]
  index: number
  day: number
  hoveredKey: string | null
}) {
  const entries = rows
    .map((row) => {
      const value = row.values[index] ?? null
      return {
        ...row,
        value,
        estimated: row.estimated.has(index),
        band: row.untracked ? EXIT_NOT_TRACKED : getCostOfExitBand(value),
      }
    })
    .sort(
      (a, b) =>
        (a.value ?? Number.POSITIVE_INFINITY) -
          (b.value ?? Number.POSITIVE_INFINITY) ||
        Number(a.untracked) - Number(b.untracked),
    )

  return (
    <ChartTooltipWrapper>
      <div className="flex w-[220px] flex-col [@media(min-width:600px)]:w-64">
        <ChartTooltipTitle>
          {formatMetricDate(COST_OF_EXIT_METRIC, day)}
        </ChartTooltipTitle>
        <ChartTooltipRows className="mt-2 flex flex-col gap-2">
          {entries.map((entry) => (
            <TooltipRow
              key={entry.key}
              className={cn(
                // A flat block, as the design rules ask for emphasis.
                entry.key === hoveredKey &&
                  '-mx-1.5 -my-0.5 w-[calc(100%+12px)] rounded-sm bg-surface-secondary px-1.5 py-0.5',
              )}
              indicator={
                <ChartDataIndicator
                  type={{ shape: 'square' }}
                  backgroundColor={entry.band.color}
                />
              }
              label={entry.label}
            >
              <span className="whitespace-nowrap font-medium text-label-value-15 text-primary tabular-nums">
                {entry.value === null
                  ? entry.band.label
                  : // ~ marks a value that counts requests still queued.
                    `${entry.estimated ? '~' : ''}${formatDays(entry.value)}`}
              </span>
            </TooltipRow>
          ))}
        </ChartTooltipRows>
      </div>
    </ChartTooltipWrapper>
  )
}
