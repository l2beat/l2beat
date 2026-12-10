import { formatCurrency } from '@l2beat/shared-pure'
import { useQuery } from '@tanstack/react-query'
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
import {
  POST_QUANTUM_MILESTONE,
  POST_QUANTUM_TVS_DISCLAIMER,
} from '~/pages/pqai/dashboard/postQuantumConstants'
import { useTRPC } from '~/trpc/React'
import { formatSnapshotTimestamp } from '~/utils/dates'
import { type ChartRange, rangeToResolution } from '~/utils/range/range'

const chartMeta = {
  value: {
    label: 'Value secured',
    color: 'var(--chart-pink)',
    indicatorType: { shape: 'line' },
  },
} satisfies ChartMeta

const MILESTONES = [POST_QUANTUM_MILESTONE]

export function PostQuantumTvsChart({
  range,
  rangeLabel,
}: {
  range: ChartRange
  /** Written after the change, e.g. "1y". */
  rangeLabel: string
}) {
  const trpc = useTRPC()
  const { data, isLoading } = useQuery(
    trpc.tvs.postQuantumChart.queryOptions({ range }),
  )

  const chartData = useMemo(
    () => data?.chart.map(([timestamp, value]) => ({ timestamp, value })),
    [data],
  )
  const synced = chartData?.filter((point) => point.value !== null)
  const oldest = synced?.at(0)?.value
  const newest = synced?.at(-1)?.value

  return (
    <div className="flex h-full flex-col gap-4">
      <ChartCardHeader
        title="Value secured by affected projects"
        value={
          typeof newest === 'number' ? formatCurrency(newest, 'usd') : undefined
        }
        change={
          typeof newest === 'number' && typeof oldest === 'number' && oldest > 0
            ? newest / oldest - 1
            : undefined
        }
        rangeLabel={rangeLabel}
        isLoading={isLoading}
      />
      <ChartContainer
        isPlaceholderData={false}
        meta={chartMeta}
        data={chartData}
        isLoading={isLoading}
        milestones={MILESTONES}
        clickableMilestones
        className="mt-auto lg:h-[300px] lg:min-h-[300px] 2xl:h-[300px] 2xl:min-h-[300px]"
      >
        <TimeSeriesChart
          data={chartData}
          ariaLabel="Value secured by affected projects"
          series={[{ key: 'value', ...tinted(chartMeta.value.color) }]}
          yAxis={{
            domain: 'autoIfSingle',
            format: (value: number) => formatCurrency(value, 'usd'),
          }}
          syncedUntil={data?.syncedUntil}
          renderTooltip={(row) => (
            <ChartTooltipWrapper>
              <div className="flex w-45 flex-col gap-2">
                <ChartTooltipTitle>
                  {formatSnapshotTimestamp(
                    row.timestamp,
                    rangeToResolution(range),
                  )}
                </ChartTooltipTitle>
                <ChartTooltipRow name="value" gap="gap-x-1">
                  <ChartTooltipValue
                    value={row.value}
                    format={(value) => formatCurrency(value, 'usd')}
                  />
                </ChartTooltipRow>
              </div>
            </ChartTooltipWrapper>
          )}
        />
      </ChartContainer>
      <p className="text-secondary text-xs lg:min-h-8">
        {POST_QUANTUM_TVS_DISCLAIMER}
      </p>
    </div>
  )
}
