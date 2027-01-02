import { ChartRangeControls } from '~/components/core/chart/ChartRangeControls'
import type { ChartRange } from '~/utils/range/range'

interface Props {
  range: ChartRange
  setRange: (range: ChartRange) => void
  /** `range` may come from a cached page, see `rangeToOption` */
  cached?: boolean
  /**
   * Only charts that read hourly activity can show a day or a week, and
   * projects indexed per day have no hours
   */
  hourlyRanges?: 'enabled' | 'disabled'
}

export function ActivityChartRangeControls({
  range,
  setRange,
  cached,
  hourlyRanges,
}: Props) {
  const hourlyDisabled = hourlyRanges === 'disabled'
  return (
    <ChartRangeControls
      name="activity"
      value={range}
      setValue={setRange}
      cached={cached}
      options={[
        ...(hourlyRanges
          ? (
              [
                { value: '1d', label: '24H' },
                { value: '7d', label: '7D' },
              ] as const
            ).map((option) => ({
              ...option,
              disabled: hourlyDisabled,
              disabledReason: 'This project reports its activity per day only',
            }))
          : []),
        { value: '30d', label: '30D' },
        { value: '90d', label: '90D' },
        { value: '180d', label: '180D' },
        { value: '1y', label: '1Y' },
        { value: 'max', label: 'MAX' },
      ]}
    />
  )
}
