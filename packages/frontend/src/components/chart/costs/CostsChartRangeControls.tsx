import type { CostsMetric } from '~/pages/layer2s/costs/components/CostsMetricContext'
import type { ChartRange } from '~/utils/range/range'
import { ChartRangeControls } from '../../core/chart/ChartRangeControls'

interface Props {
  range: ChartRange
  setRange: (range: ChartRange) => void
  /** `range` may come from a cached page, see `rangeToOption` */
  cached?: boolean
  metric?: CostsMetric
}

export function CostsChartRangeControls({
  range,
  setRange,
  cached,
  metric,
}: Props) {
  return (
    <ChartRangeControls
      name="costs"
      value={range}
      setValue={setRange}
      cached={cached}
      options={[
        {
          value: '24h',
          label: '24H',
          disabled: metric === 'per-l2-uop',
        },
        {
          value: '7d',
          label: '7D',
          disabled: metric === 'per-l2-uop',
        },
        {
          value: '30d',
          label: '30D',
        },
        {
          value: '90d',
          label: '90D',
        },
        {
          value: '180d',
          label: '180D',
        },
        {
          value: '1y',
          label: '1Y',
        },
        {
          value: 'max',
          label: 'MAX',
        },
      ]}
    />
  )
}
