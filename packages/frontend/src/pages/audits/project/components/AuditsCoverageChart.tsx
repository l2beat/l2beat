import { formatInteger } from '@l2beat/shared-pure'
import uniqBy from 'lodash/uniqBy'
import { useMemo, useRef, useState } from 'react'
import {
  AUDITS_READING_MODE_META,
  type AuditsReadingMode,
} from '~/components/audits/AuditsReadingMode'
import {
  getLabeledTicks,
  getTimeScale,
  getTimeTicks,
} from '~/components/audits/auditsTimeline'
import {
  type CoverageOverlayPoint,
  overlayHistories,
} from '~/components/audits/coverageOverlay'
import {
  getValueDomain,
  getValueTicks,
} from '~/components/audits/coverageScale'
import {
  getEasedStepPath,
  getEventMarkerY,
} from '~/components/audits/easedSteps'
import { ChartControlsWrapper } from '~/components/core/chart/ChartControlsWrapper'
import { ChartRangeControls } from '~/components/core/chart/ChartRangeControls'
import { ProjectChartTimeRange } from '~/components/core/chart/ChartTimeRange'
import { tooltipContentVariants } from '~/components/core/tooltip/Tooltip'
import { useResizeObserver } from '~/hooks/useResizeObserver'
import type {
  AuditsCoverageHistory,
  AuditsCoverageHistoryPoint,
  AuditsUnitReportRef,
} from '~/server/features/audits/types'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { type ChartRange, optionToRange } from '~/utils/range/range'
import { READING_LINES, ReadingIndicator } from './AuditsChartReadings'

const HEIGHT = 170
const PAD_X = 12
const PLOT_TOP = 14
const PLOT_BOTTOM = 136
const LABEL_Y = 166
/** Between the plot and the year labels. */
const EVENTS_Y = 147
const DOT_RADIUS = 3
/** The widest an eased change gets, see easedSteps. */
const EASE_WIDTH = 22
const CRISP = { shapeRendering: 'crispEdges' } as const

export interface AuditsCoverageSeries {
  mode: AuditsReadingMode
  history: AuditsCoverageHistory
}

interface Props {
  /** The readings to draw, at least one. */
  series: AuditsCoverageSeries[]
}

/** The bottom to top order: the dashed line has to be above the others. */
const DRAWING_ORDER: AuditsReadingMode[] = [
  'withLibs',
  'protocolOnly',
  'relaxed',
]

/**
 * The perimeter's lines that no audit covered, from the launch to the
 * present, one line per reading on a shared axis. The value only changes at
 * a point, where an audit began to count or the perimeter's code changed, so
 * a line is flat between events and eased at each one, see easedSteps. While
 * the pointer is over the chart, a filled dot marks each new audit and a
 * hollow one each code change; the hover says which. The dots are on the
 * line when there is one, and in a row under the plot when there are more.
 * Absolute lines, not a share, as every uncovered line is a possible exploit
 * whatever the perimeter's size. Hovering shows what changed, below the plot
 * so that the tooltip covers no data. The range is the chart's own; MAX
 * reaches back to the launch, where the series start.
 */
export function AuditsCoverageChart({ series }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const { width } = useResizeObserver({ ref })
  const [hovered, setHovered] = useState<number | undefined>()
  const [range, setRange] = useState<ChartRange>(() => optionToRange('max'))
  const launch = Math.min(...series.map(({ history }) => history.launch))
  const from = range[0] ?? launch
  const to = range[1]

  const toX = useMemo(
    () => getTimeScale(from, to, PAD_X, (width ?? 0) - PAD_X),
    [from, to, width],
  )
  const ticks = useMemo(() => getTimeTicks(from, to), [from, to])
  const labeled = getLabeledTicks(ticks, toX, 48)

  // The steps inside the range: each point holds from its timestamp (or the
  // range start) to the next point (or the range end).
  const lines = series.map(({ mode, history }) => ({
    mode,
    steps: getSteps(history.points, from, to),
  }))
  const overlay = overlayHistories(series.map(({ history }) => history))
  const steps = getSteps(overlay, from, to)
  // The y axis follows the visible values, see coverageScale.
  const { min, max } = getValueDomain(
    lines.flatMap(({ steps }) => steps.map((step) => uncoveredOf(step.point))),
  )
  const domain = useMemo(() => ({ min, max }), [min, max])
  const valueTicks = useMemo(() => getValueTicks(domain), [domain])
  const toY = (value: number) =>
    PLOT_BOTTOM -
    ((value - domain.min) / (domain.max - domain.min)) *
      (PLOT_BOTTOM - PLOT_TOP)
  const paths =
    width === undefined
      ? []
      : DRAWING_ORDER.flatMap((mode) => {
          const line = lines.find((line) => line.mode === mode)
          const path =
            line &&
            getEasedStepPath(
              line.steps.map((step) => ({
                x: toX(step.start),
                y: toY(uncoveredOf(step.point)),
              })),
              toX(to),
              EASE_WIDTH,
            )
          return path === undefined ? [] : [{ mode, path }]
        })
  // An event sits on the curve, halfway through the change it caused. The
  // launch is the start of the series, not an event on it.
  const events = steps.map((step, i) => {
    const previous = steps[i - 1]
    return {
      point: step.point,
      isMarked: step.point.timestamp >= from && step.point !== overlay[0],
      x: toX(step.start),
      ys: step.point.values.map((value, j) => {
        const before = previous?.point.values[j]
        return getEventMarkerY(
          toY(uncoveredOf(value)),
          before && toY(uncoveredOf(before)),
        )
      }),
    }
  })
  const first = steps[0]
  // Only under a single line: fills of several would cover each other.
  const area =
    paths.length === 1 && paths[0] !== undefined && first !== undefined
      ? {
          path: `${paths[0].path} L${toX(to)} ${PLOT_BOTTOM} L${toX(first.start)} ${PLOT_BOTTOM} Z`,
          color: READING_LINES[paths[0].mode].color,
        }
      : undefined
  const active =
    hovered === undefined
      ? undefined
      : events[
          steps.findIndex(
            (step) => hovered >= step.start && hovered <= step.end,
          )
        ]
  const present = overlay[overlay.length - 1]

  return (
    <div className="flex flex-col gap-3">
      <ChartControlsWrapper>
        <ProjectChartTimeRange
          timeRange={[from, to]}
          isPlaceholderData={false}
        />
        <ChartRangeControls
          name="audits-coverage"
          value={range}
          setValue={setRange}
          options={[
            { value: '1y', label: '1Y' },
            { value: 'max', label: 'MAX' },
          ]}
        />
      </ChartControlsWrapper>
      <div
        ref={ref}
        className="relative w-full"
        style={{ height: HEIGHT }}
        onMouseMove={(event) => {
          if (width === undefined) return
          const x =
            event.clientX - event.currentTarget.getBoundingClientRect().left
          const span = Math.max(1, to - from)
          const t = from + ((x - PAD_X) / Math.max(1, width - 2 * PAD_X)) * span
          setHovered(Math.min(to, Math.max(from, t)))
        }}
        onMouseLeave={() => setHovered(undefined)}
      >
        {width !== undefined && width > 2 * PAD_X && (
          <>
            <svg
              className="absolute inset-0"
              width={width}
              height={HEIGHT}
              role="img"
              aria-label="Lines of the critical contracts not covered by audits over time"
            >
              {valueTicks.map((value) => (
                <g key={value}>
                  <line
                    x1={PAD_X}
                    x2={width - PAD_X}
                    y1={snap(toY(value))}
                    y2={snap(toY(value))}
                    stroke="var(--divider)"
                    {...CRISP}
                  />
                  <text
                    x={PAD_X + 2}
                    y={toY(value) - 3}
                    fontSize={10}
                    fill="var(--secondary)"
                  >
                    {formatInteger(value)}
                  </text>
                </g>
              ))}
              {ticks.map((tick) => (
                <g key={tick.ordinal}>
                  <line
                    x1={snap(toX(tick.timestamp))}
                    x2={snap(toX(tick.timestamp))}
                    y1={PLOT_TOP}
                    y2={PLOT_BOTTOM + 6}
                    stroke="var(--divider)"
                    strokeDasharray="2 3"
                    {...CRISP}
                  />
                  {labeled.has(tick.ordinal) && (
                    <text
                      x={toX(tick.timestamp)}
                      y={LABEL_Y}
                      fontSize={11}
                      fill="var(--secondary)"
                      textAnchor="middle"
                    >
                      {tick.label}
                    </text>
                  )}
                </g>
              ))}
              {area && (
                <path d={area.path} fill={area.color} fillOpacity={0.1} />
              )}
              {paths.map(({ mode, path }) => (
                <path
                  key={mode}
                  d={path}
                  fill="none"
                  stroke={READING_LINES[mode].color}
                  strokeDasharray={READING_LINES[mode].dash}
                  strokeWidth={2}
                  strokeLinejoin="round"
                />
              ))}
              {/* The events show only while the pointer is over the chart. */}
              {hovered !== undefined &&
                events
                  .filter((event) => event.isMarked)
                  .map((event) => (
                    <EventMarker
                      key={event.point.timestamp}
                      x={event.x}
                      y={series.length === 1 ? (event.ys[0] ?? 0) : EVENTS_Y}
                      point={event.point}
                    />
                  ))}
              {active && (
                <g>
                  <line
                    x1={snap(active.x)}
                    x2={snap(active.x)}
                    y1={PLOT_TOP}
                    y2={PLOT_BOTTOM}
                    stroke="var(--secondary)"
                    strokeOpacity={0.6}
                    {...CRISP}
                  />
                  {series.map(({ mode }, i) => (
                    <circle
                      key={mode}
                      cx={active.x}
                      cy={active.ys[i]}
                      r={DOT_RADIUS + 1.5}
                      fill={READING_LINES[mode].color}
                      stroke="var(--surface-primary)"
                      strokeWidth={1}
                    />
                  ))}
                </g>
              )}
            </svg>
            {active && (
              <PointTooltip
                point={active.point}
                x={active.x}
                width={width}
                modes={series.map(({ mode }) => mode)}
                isPresent={active.point === present}
                undatedReports={uniqBy(
                  series.flatMap(({ history }) => history.undatedReports),
                  (report) => report.id,
                )}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}

/** What the chart draws. */
function uncoveredOf(point: AuditsCoverageHistoryPoint): number {
  return point.lines.uncovered
}

interface Step<T> {
  point: T
  start: number
  end: number
}

function getSteps<T extends { timestamp: number }>(
  points: T[],
  from: number,
  to: number,
): Step<T>[] {
  const steps: Step<T>[] = []
  for (const [i, point] of points.entries()) {
    const next = points[i + 1]
    const start = Math.max(point.timestamp, from)
    const end = Math.min(next?.timestamp ?? to, to)
    if (start > to || end < from || end < start) continue
    steps.push({ point, start, end })
  }
  return steps
}

/** Centers a 1px line on a device pixel, so it is not blurred over two. */
function snap(x: number) {
  return Math.round(x) + 0.5
}

const TOOLTIP_WIDTH = 288

function PointTooltip({
  point,
  x,
  width,
  modes,
  isPresent,
  undatedReports,
}: {
  point: CoverageOverlayPoint
  x: number
  width: number
  modes: AuditsReadingMode[]
  isPresent: boolean
  undatedReports: AuditsUnitReportRef[]
}) {
  // Below the plot, centered on the point and kept inside the chart's width.
  const left = Math.min(
    Math.max(x - TOOLTIP_WIDTH / 2, 0),
    Math.max(0, width - TOOLTIP_WIDTH),
  )
  return (
    <div
      className={cn(
        tooltipContentVariants(),
        'pointer-events-none absolute flex flex-col gap-1 text-left',
      )}
      style={{ left, top: HEIGHT + 4, width: TOOLTIP_WIDTH }}
    >
      <span className="font-medium">
        {isPresent ? 'Now' : formatTimestamp(point.timestamp)}
      </span>
      <div className="flex flex-col">
        <span className="text-secondary text-xs">Lines not covered:</span>
        {modes.map((mode, i) => {
          const value = point.values[i]
          return (
            value && (
              <span key={mode} className="flex items-center gap-1.5 text-xs">
                <ReadingIndicator mode={mode} />
                {AUDITS_READING_MODE_META[mode].label}
                <span className="ml-auto font-bold">
                  {formatInteger(uncoveredOf(value))}
                </span>
              </span>
            )
          )
        })}
      </div>
      {point.reports.length > 0 && (
        <ReportList
          label="New audits:"
          glyph={<AuditGlyph />}
          reports={point.reports}
        />
      )}
      {point.changes.length > 0 && (
        <div className="flex flex-col">
          <span className="flex items-center gap-1.5 text-secondary text-xs">
            <CodeChangeGlyph />
            Code changed:
          </span>
          {point.changes.map((change) => (
            <span key={change.address} className="text-xs">
              {change.name} {CHANGE_LABELS[change.kind]}
            </span>
          ))}
        </div>
      )}
      {isPresent && undatedReports.length > 0 && (
        <ReportList
          label="Undated audits:"
          glyph={<AuditGlyph />}
          reports={undatedReports}
        />
      )}
    </div>
  )
}

const CHANGE_LABELS = {
  added: 'joined the perimeter',
  removed: 'left the perimeter',
  upgraded: 'was upgraded',
} as const

/**
 * A new audit is a filled dot, a code change a hollow one, in the text
 * colour so that neither reads as good or bad. A point with both is a filled
 * dot inside the ring.
 */
function EventMarker({
  x,
  y,
  point,
}: {
  x: number
  y: number
  point: CoverageOverlayPoint
}) {
  const isAudit = point.reports.length > 0
  const isCodeChange = point.changes.length > 0
  return (
    <g>
      {isCodeChange && (
        <circle
          cx={x}
          cy={y}
          r={DOT_RADIUS + 0.5}
          fill="var(--surface-primary)"
          stroke="var(--primary)"
          strokeWidth={1.6}
        />
      )}
      {isAudit && (
        <circle
          cx={x}
          cy={y}
          r={isCodeChange ? DOT_RADIUS - 1.5 : DOT_RADIUS}
          fill="var(--primary)"
          stroke={isCodeChange ? undefined : 'var(--surface-primary)'}
          strokeWidth={1}
        />
      )}
    </g>
  )
}

function AuditGlyph() {
  return <span className="size-2 shrink-0 rounded-full bg-primary" />
}

function CodeChangeGlyph() {
  return (
    <span className="size-2 shrink-0 rounded-full border-2 border-primary" />
  )
}

function ReportList({
  label,
  glyph,
  reports,
}: {
  label: string
  glyph: React.ReactNode
  reports: AuditsUnitReportRef[]
}) {
  return (
    <div className="flex flex-col">
      <span className="flex items-center gap-1.5 text-secondary text-xs">
        {glyph}
        {label}
      </span>
      {reports.map((report) => (
        <span key={report.id} className="text-xs">
          {report.auditor} · {report.title}
        </span>
      ))}
    </div>
  )
}
