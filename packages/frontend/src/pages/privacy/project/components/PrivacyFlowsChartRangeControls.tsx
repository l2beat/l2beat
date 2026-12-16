import { ChartRangeControls } from '~/components/core/chart/ChartRangeControls'
import type { ChartRange } from '~/utils/range/range'

interface Props {
  range: ChartRange
  setRange: (range: ChartRange) => void
  /** Adds the last 24 hours as an option. */
  with24h?: boolean
}

export function PrivacyFlowsChartRangeControls({
  range,
  setRange,
  with24h,
}: Props) {
  return (
    <ChartRangeControls
      name="privacyProjectChart"
      value={range}
      setValue={setRange}
      options={[
        ...(with24h ? [{ value: '24h' as const, label: '24H' }] : []),
        { value: '7d', label: '7D' },
        { value: '30d', label: '30D' },
        { value: '90d', label: '90D' },
        { value: '1y', label: '1Y' },
        { value: 'max', label: 'MAX' },
      ]}
    />
  )
}
