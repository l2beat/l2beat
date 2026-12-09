import { useMemo } from 'react'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import type { ChartMeta } from '~/components/core/chart/ChartContext'
import {
  ChartTooltipRow,
  ChartTooltipTitle,
  ChartTooltipValue,
  ChartTooltipWrapper,
} from '~/components/core/chart/ChartTooltip'
import { TimeSeriesChart } from '~/components/core/chart/TimeSeriesChart'
import { formatSnapshotTimestamp } from '~/utils/dates'
import type { CensusDay } from '../census/types'
import { formatCount } from '../format'

/** Below a week the time axis ticks hours, and a line says little. */
export const MIN_TREND_DAYS = 7

const META: ChartMeta = {
  inEvm: {
    label: 'Verify curves or RSA in the EVM',
    color: 'var(--brand)',
    indicatorType: { shape: 'line' },
  },
}

interface Row {
  timestamp: number
  inEvm: number
  transactions: number
}

/** Daily share of transactions that verify elliptic curves or RSA in the EVM. */
export function TrendChart({ daily }: { daily: CensusDay[] }) {
  const rows = useMemo(
    () =>
      daily.map(
        (day): Row => ({
          timestamp: Date.parse(`${day.date}T00:00:00Z`) / 1000,
          inEvm: (day.withPreQuantum / day.transactions) * 100,
          transactions: day.transactions,
        }),
      ),
    [daily],
  )

  return (
    <ChartContainer data={rows} meta={META} isPlaceholderData={false}>
      <TimeSeriesChart
        data={rows}
        ariaLabel="Daily share of transactions that verify elliptic curves or RSA in the EVM"
        series={[
          {
            key: 'inEvm',
            stroke: 'var(--brand)',
            strokeWidth: 2,
            fill: 'var(--brand)',
            fillOpacity: 0.12,
            curve: 'monotone',
            isolatedDots: {},
          },
        ]}
        yAxis={{ domain: 'zero', format: (value) => `${value}%` }}
        renderTooltip={(row) => (
          <ChartTooltipWrapper>
            <ChartTooltipTitle className="mb-2">
              {formatSnapshotTimestamp(row.timestamp, 'day')}
            </ChartTooltipTitle>
            <ChartTooltipRow name="inEvm">
              <ChartTooltipValue
                value={row.inEvm}
                format={(value) => `${value.toFixed(1)}%`}
              />
            </ChartTooltipRow>
            <p className="mt-1 text-label-value-13 text-secondary">
              of {formatCount(row.transactions)} transactions
            </p>
          </ChartTooltipWrapper>
        )}
      />
    </ChartContainer>
  )
}
