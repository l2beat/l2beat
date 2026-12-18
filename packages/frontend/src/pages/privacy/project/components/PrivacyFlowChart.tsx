import type { Milestone } from '@l2beat/config'
import { formatCurrency, formatInteger, UnixTime } from '@l2beat/shared-pure'
import { scaleSymlog } from 'd3-scale'
import { useMemo } from 'react'
import type { ChartScale } from '~/components/chart/types'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import {
  type ChartMeta,
  type ChartProject,
  isSeriesSelected,
} from '~/components/core/chart/ChartContext'
import {
  ChartTooltipRow,
  ChartTooltipTitle,
  ChartTooltipWrapper,
  getTooltipEntries,
} from '~/components/core/chart/ChartTooltip'
import { useChartDataKeys } from '~/components/core/chart/hooks/useChartDataKeys'
import {
  type ChartSeries,
  TimeSeriesChart,
} from '~/components/core/chart/TimeSeriesChart'
import { tinted } from '~/components/core/chart/tint'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import type { PrivacyFlowsChartPoint } from '~/server/features/privacy/getPrivacyFlowsChart'
import { formatRange } from '~/utils/dates'
import type { ChartResolution } from '~/utils/range/range'
import type { PrivacyFlowsMetric } from './PrivacyFlowsMetricControls'

interface Props {
  data: PrivacyFlowsChartPoint[] | undefined
  syncedUntil: number | undefined
  isLoading: boolean
  isPlaceholderData: boolean
  metric: PrivacyFlowsMetric
  /** Of the data on screen: each point sums one period of this length. */
  resolution: ChartResolution
  /**
   * Where the last point's period ends so far, while it is still running. Its
   * line is dashed, as the period's sum still grows, and ends in a live dot.
   */
  countedTo?: number
  scale?: ChartScale
  project?: ChartProject
  milestones?: Milestone[]
}

const chartMeta = {
  deposits: {
    label: 'Deposits',
    color: 'var(--chart-deposits)',
    indicatorType: { shape: 'line' },
  },
  withdrawals: {
    label: 'Withdrawals',
    color: 'var(--chart-withdrawals)',
    indicatorType: { shape: 'line' },
  },
} satisfies ChartMeta

type SeriesKey = keyof typeof chartMeta
const SERIES_KEYS: SeriesKey[] = ['deposits', 'withdrawals']

interface ChartRow extends Record<SeriesKey, number> {
  timestamp: number
  isRunning: boolean
  /** The running period and the one before it, which its line starts from. */
  isDashed: boolean
}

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
  const hasRunning = countedTo !== undefined
  const chartData = useMemo(
    () =>
      data?.map(
        (
          [
            timestamp,
            depositsCount,
            withdrawalsCount,
            depositsValueUsd,
            withdrawalsValueUsd,
          ],
          i,
        ): ChartRow => ({
          timestamp,
          deposits: metric === 'count' ? depositsCount : depositsValueUsd,
          withdrawals:
            metric === 'count' ? withdrawalsCount : withdrawalsValueUsd,
          isRunning: hasRunning && i === data.length - 1,
          isDashed: hasRunning && i >= data.length - 2,
        }),
      ),
    [data, metric, hasRunning],
  )

  const running = hasRunning ? chartData?.at(-1) : undefined

  const { dataKeys, toggleDataKey } = useChartDataKeys(chartMeta)

  const interactiveLegend = { dataKeys, onItemClick: toggleDataKey }
  const visibleKeys = SERIES_KEYS.filter((key) =>
    isSeriesSelected(interactiveLegend, key),
  )

  return (
    <ChartContainer
      isPlaceholderData={isPlaceholderData}
      data={chartData}
      meta={chartMeta}
      isLoading={isLoading}
      project={project}
      milestones={milestones}
      interactiveLegend={interactiveLegend}
      legend
    >
      <TimeSeriesChart
        data={chartData}
        ariaLabel={metric === 'count' ? 'Flows count' : 'Flows value'}
        margin={{ right: project ? 0 : 1 }}
        series={visibleKeys.flatMap(
          (key): ChartSeries<SeriesKey | `${SeriesKey}Running`, ChartRow>[] => [
            {
              key,
              value: (row) => (row.isRunning ? null : row[key]),
              ...tinted(chartMeta[key].color),
            },
            ...(hasRunning
              ? [
                  {
                    key: `${key}Running` as const,
                    value: (row: ChartRow) => (row.isDashed ? row[key] : null),
                    strokeDasharray: '4 3',
                    ...tinted(chartMeta[key].color),
                  },
                ]
              : []),
          ],
        )}
        yAxis={{
          scale: scale === 'linear' ? undefined : scaleSymlog,
          // Not `autoIfSingle`: a running period adds a second series.
          domain: visibleKeys.length === 1 ? 'auto' : 'zero',
          tickCount: 4,
          format: (value) =>
            metric === 'count'
              ? formatInteger(value)
              : formatCurrency(value, 'usd'),
        }}
        syncedUntil={syncedUntil}
        referenceDots={
          running &&
          visibleKeys.map((key) => ({
            x: running.timestamp,
            y: running[key],
            r: 4,
            fill: chartMeta[key].color,
            ping: true,
          }))
        }
        renderTooltip={(row) => (
          <PrivacyFlowChartTooltip
            row={row}
            keys={visibleKeys}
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
  row: ChartRow
  keys: SeriesKey[]
  metric: PrivacyFlowsMetric
  resolution: ChartResolution
  countedTo: number | undefined
}) {
  const label = row.timestamp
  const end = label + UnixTime.periodToSeconds(resolution)

  return (
    <ChartTooltipWrapper>
      <ChartTooltipTitle>
        {formatRange(label, Math.min(end, countedTo ?? end))}
        {row.isRunning && ', so far'}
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
