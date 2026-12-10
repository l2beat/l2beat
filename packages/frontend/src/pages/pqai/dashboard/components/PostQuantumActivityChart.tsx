import { useMemo } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import type { ChartMeta } from '~/components/core/chart/ChartContext'
import {
  ChartTooltipRow,
  ChartTooltipTitle,
  ChartTooltipValue,
  ChartTooltipWrapper,
} from '~/components/core/chart/ChartTooltip'
import { TimeSeriesChart } from '~/components/core/chart/TimeSeriesChart'
import { tinted } from '~/components/core/chart/tint'
import { formatSnapshotTimestamp } from '~/utils/dates'
import type { CensusSnapshot } from '../../census/types'
import {
  formatCount,
  formatEventDate,
  formatShare,
  formatSpan,
} from '../../format'
import {
  POST_QUANTUM_ACTIVITY_NOTE,
  POST_QUANTUM_ACTIVITY_TITLE,
  POST_QUANTUM_MILESTONE,
} from '../postQuantumConstants'

const chartMeta = {
  inEvm: {
    label: 'Verify curves or RSA in the EVM',
    color: 'var(--chart-ethereum)',
    indicatorType: { shape: 'line' },
  },
} satisfies ChartMeta

const MILESTONES = [POST_QUANTUM_MILESTONE]

interface Row {
  timestamp: number
  inEvm: number
  transactions: number
}

/**
 * Mainnet activity next to the value secured: the share of each day's
 * transactions in which a contract verified an elliptic curve or RSA. From our
 * own scan (`scripts/pq-census`), so it ends where the scan does.
 */
export function PostQuantumActivityChart({
  census,
}: {
  census: CensusSnapshot
}) {
  const { coverage, transactions, daily } = census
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
  const lastDay = daily.at(-1)?.date

  return (
    <div className="flex h-full flex-col gap-4">
      <ChartCardHeader
        title={POST_QUANTUM_ACTIVITY_TITLE}
        value={formatShare(transactions.withPreQuantum, transactions.total)}
        valueLabel={
          lastDay ? `scanned through ${formatEventDate(lastDay)}` : undefined
        }
      />
      <ChartContainer
        data={rows}
        meta={chartMeta}
        isPlaceholderData={false}
        milestones={MILESTONES}
        clickableMilestones
        className="mt-auto lg:h-[300px] lg:min-h-[300px] 2xl:h-[300px] 2xl:min-h-[300px]"
      >
        <TimeSeriesChart
          data={rows}
          ariaLabel={POST_QUANTUM_ACTIVITY_TITLE}
          series={[
            {
              key: 'inEvm',
              ...tinted(chartMeta.inEvm.color),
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
      <p className="text-secondary text-xs lg:min-h-8">
        {!coverage.complete &&
          `Partial data: ${formatSpan(coverage.toTimestamp - coverage.fromTimestamp)} of ${coverage.targetDays} scanned. `}
        {POST_QUANTUM_ACTIVITY_NOTE}
      </p>
    </div>
  )
}
