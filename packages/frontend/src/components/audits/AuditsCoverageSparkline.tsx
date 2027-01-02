import { pluralize } from '@l2beat/shared-pure'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipVisualOnly,
} from '~/components/core/tooltip/Tooltip'
import type { AuditsSummaryCoverageHistory } from '~/server/features/audits/types'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { getLabeledTicks, getTimeScale, getYearTicks } from './auditsTimeline'
import { sparklineFraction } from './coverageScale'
import { getEasedStepPath } from './easedSteps'

const WIDTH = 218
const HEIGHT = 38
const PAD = 4
// Room on the right for the current value, its only y label.
const LABEL_WIDTH = 42
const PLOT_RIGHT = WIDTH - PAD - LABEL_WIDTH
// Zero, fully audited, is the bottom of the plot; year ticks and labels
// hang below it.
const PLOT_TOP = 5
const PLOT_BOTTOM = 26
const CRISP = { shapeRendering: 'crispEdges' } as const
/** The widest an eased change gets, see easedSteps. */
const EASE_WIDTH = 9

/** Centers a 1px line on a device pixel, so it is not blurred over two. */
function snap(x: number) {
  return Math.round(x) + 0.5
}

export function AuditsCoverageSparkline({
  history,
  sharedMax,
  to,
  href,
  className,
}: {
  history: AuditsSummaryCoverageHistory
  sharedMax: number
  /** The end of the range, the present. */
  to: number
  /** The project's full chart. */
  href: string
  className?: string
}) {
  const { launch, points } = history
  const first = points[0]
  const last = points[points.length - 1]
  if (first === undefined || last === undefined) return null

  const toX = getTimeScale(launch, to, PAD, PLOT_RIGHT)
  const years = getYearTicks(launch, to)
  const labeled = getLabeledTicks(years, toX, 24)
  const toY = (value: number) =>
    PLOT_BOTTOM - sparklineFraction(value, sharedMax) * (PLOT_BOTTOM - PLOT_TOP)
  const line =
    getEasedStepPath(
      points.map((point) => ({
        x: toX(point.timestamp),
        y: toY(point.uncovered),
      })),
      toX(to),
      EASE_WIDTH,
    ) ?? ''
  const area = `${line} L${toX(to)} ${toY(0)} L${toX(first.timestamp)} ${toY(0)} Z`
  const color = 'var(--chart-stacked-purple)'

  const now = `${last.uncovered.toLocaleString('en-US')} unmatched ${pluralize(last.uncovered, 'line')} now`
  const then = `${first.uncovered.toLocaleString('en-US')} at the launch, ${formatTimestamp(launch)}`
  const trend =
    last.uncovered < first.uncovered
      ? 'Fewer than at the launch.'
      : last.uncovered > first.uncovered
        ? 'More than at the launch.'
        : 'As many as at the launch.'

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <a href={href} className={cn('block w-fit', className)}>
          <svg
            width={WIDTH}
            height={HEIGHT}
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            // The label's glyph box reaches a pixel above the top edge.
            overflow="visible"
            role="img"
            aria-label={`Unmatched lines over time, shared log scale. ${now}, ${then}. ${trend}`}
          >
            <path d={area} fill={color} fillOpacity={0.15} />
            <circle
              cx={PLOT_RIGHT}
              cy={toY(last.uncovered)}
              r={2.5}
              fill={color}
            />
            <text
              x={PLOT_RIGHT + 6}
              y={toY(last.uncovered)}
              fontSize={10}
              fill="var(--primary)"
              dominantBaseline="middle"
            >
              {last.uncovered.toLocaleString('en-US')}
            </text>
            <path
              d={line}
              fill="none"
              stroke={color}
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
            {years.map((tick) => (
              <g key={tick.ordinal}>
                <line
                  x1={snap(toX(tick.timestamp))}
                  x2={snap(toX(tick.timestamp))}
                  y1={PLOT_BOTTOM + 1}
                  y2={PLOT_BOTTOM + 4}
                  stroke="var(--secondary)"
                  strokeOpacity={0.7}
                  {...CRISP}
                />
                {labeled.has(tick.ordinal) && (
                  <text
                    x={toX(tick.timestamp)}
                    y={HEIGHT - 2}
                    fontSize={9}
                    fill="var(--secondary)"
                    textAnchor="middle"
                  >
                    {`'${tick.label.slice(2)}`}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </a>
      </TooltipTrigger>
      <TooltipContent className="flex max-w-72 flex-col gap-1">
        <span className="font-bold">{now}</span>
        <span className="text-secondary">
          {then}. {trend}
        </span>
        <TooltipVisualOnly>
          <span className="text-secondary">Click to open the full chart.</span>
        </TooltipVisualOnly>
      </TooltipContent>
    </Tooltip>
  )
}
