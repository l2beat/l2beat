import { useDeferredModule } from '~/utils/deferredModule'
import { ChartDrawingPending } from './ChartDrawingPending'
import type { TimeSeriesChartProps } from './TimeSeriesChartDrawing'
import { timeSeriesDrawing } from './timeSeriesDrawing'

export type {
  ChartPlot,
  ChartReferenceArea,
  ChartReferenceDot,
  ChartSeries,
  ChartXAxis,
  ChartYAxis,
  TimeSeriesChartHandle,
} from './TimeSeriesChartDrawing'

export function TimeSeriesChart<T, K extends string>(
  props: TimeSeriesChartProps<T, K>,
) {
  const { module, failed } = useDeferredModule(timeSeriesDrawing)
  if (!module) return <ChartDrawingPending failed={failed} />
  return <module.TimeSeriesChartDrawing {...props} />
}
