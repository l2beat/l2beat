import type { Milestone } from '@l2beat/config'
import { formatCurrency, formatInteger, UnixTime } from '@l2beat/shared-pure'
import { scaleSymlog } from 'd3-scale'
import { useMemo } from 'react'
import type { ChartScale } from '~/components/chart/types'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import type {
  ChartMeta,
  ChartProject,
} from '~/components/core/chart/ChartContext'
import {
  ChartTooltipRow,
  ChartTooltipTitle,
  ChartTooltipWrapper,
  getTooltipEntries,
} from '~/components/core/chart/ChartTooltip'
import { useChartDataKeys } from '~/components/core/chart/hooks/useChartDataKeys'
import { TimeSeriesChart } from '~/components/core/chart/TimeSeriesChart'
import { tinted } from '~/components/core/chart/tint'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import type { PrivacyFlowsChartPoint } from '~/server/features/privacy/getPrivacyFlowsChart'
import { formatRange } from '~/utils/dates'
import type { ChartResolution } from '~/utils/range/range'

interface Props {
  data: PrivacyFlowsChartPoint[] | undefined
  syncedUntil: number | undefined
  isLoading: boolean
  isPlaceholderData: boolean
  metric: 'count' | 'value'
  /** Of the data on screen: each point sums one period of this length. */
  resolution: ChartResolution
  /** Where the last point's period ends so far, while it is still running. */
  countedTo?: number
  scale?: ChartScale
  project?: ChartProject
  milestones?: Milestone[]
}

const chartMeta = {
  deposits: {
    label: 'Deposits',
    color: 'var(--chart-emerald)',
    indicatorType: { shape: 'line' },
  },
  withdrawals: {
    label: 'Withdrawals',
    color: 'var(--chart-pink)',
    indicatorType: { shape: 'line' },
  },
} satisfies ChartMeta

type SeriesKey = keyof typeof chartMeta

export function PrivacyFlowChart({
  data,
  syncedUntil,
  isLoading,
  isPlaceholderData,
  metric,
  resolution,
  countedTo,
  scale = 'linear',
  project,
  milestones,
}: Props) {
  const chartData = useMemo(
    () =>
      data?.map(
        ([
          timestamp,
          depositsCount,
          withdrawalsCount,
          depositsValueUsd,
          withdrawalsValueUsd,
        ]) => ({
          timestamp,
          deposits: metric === 'count' ? depositsCount : depositsValueUsd,
          withdrawals:
            metric === 'count' ? withdrawalsCount : withdrawalsValueUsd,
        }),
      ),
    [data, metric],
  )

  const { dataKeys, toggleDataKey } = useChartDataKeys(chartMeta)

  return (
    <ChartContainer
      isPlaceholderData={isPlaceholderData}
      data={chartData}
      meta={chartMeta}
      isLoading={isLoading}
      project={project}
      milestones={milestones}
      interactiveLegend={{
        dataKeys,
        onItemClick: toggleDataKey,
      }}
      legend
    >
      <TimeSeriesChart
        data={chartData}
        ariaLabel={metric === 'count' ? 'Flows count' : 'Flows value'}
        margin={{ right: project ? 0 : 1 }}
        series={[
          {
            key: 'deposits',
            ...tinted('var(--chart-emerald)'),
          },
          {
            key: 'withdrawals',
            ...tinted('var(--chart-pink)'),
          },
        ]}
        yAxis={{
          scale: scale === 'linear' ? undefined : scaleSymlog,
          domain: 'autoIfSingle',
          tickCount: 4,
          format: (value) =>
            metric === 'count'
              ? formatInteger(value)
              : formatCurrency(value, 'usd'),
        }}
        syncedUntil={syncedUntil}
        renderTooltip={(row, keys) => (
          <PrivacyFlowChartTooltip
            row={row}
            keys={keys}
            metric={metric}
            resolution={resolution}
            countedTo={countedTo}
          />
        )}
      />
    </ChartContainer>
  )
}

function PrivacyFlowChartTooltip({
  row,
  keys,
  metric,
  resolution,
  countedTo,
}: {
  row: { timestamp: number } & Record<SeriesKey, number | null>
  keys: SeriesKey[]
  metric: 'count' | 'value'
  resolution: ChartResolution
  countedTo: number | undefined
}) {
  const label = row.timestamp
  const end = label + UnixTime.periodToSeconds(resolution)

  return (
    <ChartTooltipWrapper>
      <ChartTooltipTitle>
        {formatRange(label, Math.min(end, countedTo ?? end))}
      </ChartTooltipTitle>
      <HorizontalSeparator className="my-2" />
      <div className="flex flex-col gap-2">
        {getTooltipEntries(row, keys).map((entry) => {
          return (
            <ChartTooltipRow
              key={entry.name}
              name={entry.name}
              gap="gap-x-6"
              wrapLabel={false}
            >
              <span className="font-medium text-label-value-15 text-primary tabular-nums">
                {metric === 'count'
                  ? formatInteger(entry.value ?? 0)
                  : formatCurrency(entry.value ?? 0, 'usd')}
              </span>
            </ChartTooltipRow>
          )
        })}
      </div>
    </ChartTooltipWrapper>
  )
}
