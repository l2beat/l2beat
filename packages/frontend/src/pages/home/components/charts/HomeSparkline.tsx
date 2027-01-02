import { useMemo } from 'react'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import type { ChartMeta } from '~/components/core/chart/ChartContext'
import { ChartDrawingPending } from '~/components/core/chart/ChartDrawingPending'
import type { HomeSparklineSeries } from '~/server/features/home/homeSeries'
import { cn } from '~/utils/cn'
import { deferModule, useDeferredModule } from '~/utils/deferredModule'
import { HOME_CHART_HEIGHT_CLASS } from '../../homeStyles'
import type { SparklinePoint } from './sparklineScale'

// Drawn only after hydration, like every chart; see `TimeSeriesChart`.
const drawing = deferModule(() => import('./HomeSparklineDrawing'))

export interface HomeSparklineProps {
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
export const STROKE = 'var(--chart-pink)'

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
}: HomeSparklineProps) {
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

function SparklineChart(
  props: HomeSparklineProps & { data: SparklinePoint[] },
) {
  const { module, failed } = useDeferredModule(drawing)
  if (!module) return <ChartDrawingPending failed={failed} />
  return <module.HomeSparklineDrawing {...props} />
}
