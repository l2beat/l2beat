import { UnixTime } from '@l2beat/shared-pure'
import { type PointerEvent, useEffect, useMemo, useRef, useState } from 'react'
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
  estimateLabelWidth,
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
  getCostOfExitBand,
  getHeatmapRows,
  type HeatmapRow,
  NO_PRICED_EXIT,
} from '../costOfExitHeatmap'
import { formatDays } from '../formatLiquidStaking'
import { COST_OF_EXIT_METRIC, formatMetricDate } from '../liquidStakingMetrics'
import type { LiquidStakingChartSeries } from './LiquidStakingLineChart'

const ROW_GAP = 3
const EXIT_NOT_TRACKED = 'Exit not tracked'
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
  projectSeries,
  untrackedExitKeys,
  data,
  isLoading,
  isPlaceholderData,
}: {
  projectSeries: LiquidStakingChartSeries[]
  /** Protocols none of whose exit routes are read, so never priced. */
  untrackedExitKeys: string[]
  data: LiquidStakingCostOfExitPoint[] | undefined
  isLoading: boolean
  isPlaceholderData: boolean
}) {
  // Every protocol, reviewed or not: the rows scroll, so showing them all
  // costs no room.
  const rows = useMemo(
    () =>
      data
        ? getHeatmapRows(
            data,
            projectSeries.map((series) => series.key),
          )
        : [],
    [data, projectSeries],
  )
  const hasData = rows.some((row) => row.median !== null)

  return (
    <div className="flex flex-col">
      {data && hasData ? (
        <HeatmapPlot
          rows={rows}
          days={data.map((point) => point.timestamp)}
          labels={projectSeries}
          untrackedExit={new Set(untrackedExitKeys)}
          isPlaceholderData={isPlaceholderData}
        />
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
  rows,
  days,
  labels,
  untrackedExit,
  isPlaceholderData,
}: {
  rows: HeatmapRow[]
  /** The start of each day, one per cell. */
  days: number[]
  labels: LiquidStakingChartSeries[]
  untrackedExit: Set<string>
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
  const [hoveredRow, setHoveredRow] = useState<number | null>(null)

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
  })
  const { active } = tooltip
  // However the tooltip closes (pointer leaving, Escape, a tap elsewhere), a
  // later keyboard selection must not outline the row last pointed at.
  useEffect(() => {
    if (!active) setHoveredRow(null)
  }, [active])
  const activeDay = active ? days[active.index] : undefined

  const ticks = useMemo(() => {
    const first = days[0]
    const last = days.at(-1)
    if (first === undefined || last === undefined) return []
    const domain = [first, last + UnixTime.DAY] as const
    const { values, format } = getTimeTicks(days)
    const fitting = fitXTicks(values, format, domain, plotWidth, TICK_FONT_SIZE)
    // The plot is narrower than a full chart's, beside the labels, so on
    // phones every other tick or fewer keeps the labels apart.
    const widest = Math.max(
      0,
      ...fitting.map((value) =>
        estimateLabelWidth(format(value), TICK_FONT_SIZE),
      ),
    )
    const spacing =
      fitting.length > 1
        ? (plotWidth * ((fitting[1] ?? 0) - (fitting[0] ?? 0))) /
          (domain[1] - domain[0])
        : Number.POSITIVE_INFINITY
    const step = Math.max(1, Math.ceil((widest + TICK_GAP) / spacing))
    return fitting
      .filter((_, i) => i % step === 0)
      .map((value) => ({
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
    setHoveredRow(row >= 0 && row < rows.length ? row : null)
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
                {labels.find((label) => label.key === row.key)?.label}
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
                untrackedExit.has(row.key) ? (
                  <div
                    key={row.key}
                    className="flex flex-1 basis-0 items-center justify-center rounded bg-surface-secondary font-medium text-2xs text-secondary leading-none"
                    style={rowStyle}
                  >
                    {EXIT_NOT_TRACKED}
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
            hoveredKey={hoveredRow !== null ? rows[hoveredRow]?.key : undefined}
            labels={labels}
            untrackedExit={untrackedExit}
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
  labels,
  untrackedExit,
}: {
  rows: HeatmapRow[]
  index: number
  day: number
  hoveredKey: string | undefined
  labels: LiquidStakingChartSeries[]
  untrackedExit: Set<string>
}) {
  const entries = rows
    .map((row) => ({
      key: row.key,
      value: row.values[index] ?? null,
      estimated: row.estimated.has(index),
      untracked: untrackedExit.has(row.key),
    }))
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
                  backgroundColor={getCostOfExitBand(entry.value).color}
                />
              }
              label={labels.find((label) => label.key === entry.key)?.label}
            >
              <span className="whitespace-nowrap font-medium text-label-value-15 text-primary tabular-nums">
                {entry.untracked
                  ? EXIT_NOT_TRACKED
                  : entry.value === null
                    ? NO_PRICED_EXIT.label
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
