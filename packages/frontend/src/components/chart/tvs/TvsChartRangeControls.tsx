import type { ChartRange } from '~/utils/range/range'
import { ChartRangeControls } from '../../core/chart/ChartRangeControls'

interface Props {
  range: ChartRange
  setRange: (value: ChartRange) => void
  /** `range` may come from a cached page, see `rangeToOption` */
  cached?: boolean
}

export function TvsChartRangeControls({ range, setRange, cached }: Props) {
  return (
    <ChartRangeControls
      name="tvs"
      value={range}
      setValue={setRange}
      cached={cached}
      options={[
        { value: '7d', label: '7D' },
        { value: '30d', label: '30D' },
        { value: '90d', label: '90D' },
        { value: '180d', label: '180D' },
        { value: '1y', label: '1Y' },
        { value: 'max', label: 'MAX' },
      ]}
    />
  )
}
