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
import { getTimeTicks } from '~/components/core/chart/utils/xAxisTicks'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import { EM_DASH } from '~/consts/characters'
import type { PrivacyFlowsChartPoint } from '~/server/features/privacy/getPrivacyFlowsChart'
import { formatRange, formatTimestamp } from '~/utils/dates'
import type { ChartResolution } from '~/utils/range/range'
import { mergeFlowPeriods } from './mergeFlowPeriods'

interface Props {
  data: PrivacyFlowsChartPoint[] | undefined
  syncedUntil: number | undefined
  isLoading: boolean
  isPlaceholderData: boolean
  metric: 'count' | 'value'
  /** Of the data on screen: each point sums one period of this length. */
  resolution: ChartResolution
  scale?: ChartScale
  project?: ChartProject
  milestones?: Milestone[]
}

const chartMeta = {
  deposits: {
    label: 'Deposits',
    color: 'var(--chart-emerald)',
    indicatorType: { shape: 'square' },
  },
  withdrawals: {
    label: 'Withdrawals',
    color: 'var(--chart-pink)',
    indicatorType: { shape: 'square' },
  },
} satisfies ChartMeta

type SeriesKey = keyof typeof chartMeta

type ChartRow = { timestamp: number; to: number } & Record<
  SeriesKey,
  number | null
>

export function PrivacyFlowChart({
  data,
  syncedUntil,
  isLoading,
  isPlaceholderData,
  metric,
  resolution,
  scale = 'linear',
  project,
  milestones,
}: Props) {
  const chartData = useMemo(
    () => data && getChartRows(data, resolution, syncedUntil, metric),
    [data, resolution, syncedUntil, metric],
  )
  const step = UnixTime.periodToSeconds(resolution)
  // Every point and the end of the last one, evenly spaced: bars can start
  // off the dates that get a tick, and milestones are placed by index.
  const timeline = useMemo(() => {
    const last = data?.at(-1)
    if (!data || !last) return []
    return [...data.map(([timestamp]) => timestamp), last[0] + step].map(
      (timestamp) => ({ timestamp }),
    )
  }, [data, step])
  const xAxis = useMemo(() => {
    const { values, format } = getTimeTicks(timeline.map((t) => t.timestamp))
    return { ticks: values, format }
  }, [timeline])

  const { dataKeys, toggleDataKey } = useChartDataKeys(chartMeta)

  return (
    <ChartContainer
      isPlaceholderData={isPlaceholderData}
      data={timeline}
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
            bar: true,
            fill: chartMeta.deposits.color,
          },
          {
            key: 'withdrawals',
            bar: true,
            fill: chartMeta.withdrawals.color,
          },
        ]}
        xAxis={xAxis}
        yAxis={{
          scale: scale === 'linear' ? undefined : scaleSymlog,
          tickCount: 4,
          format: (value) =>
            metric === 'count'
              ? formatInteger(value)
              : formatCurrency(value, 'usd'),
        }}
        // Where the last synced bar ends, so the hatch leaves it uncovered.
        syncedUntil={syncedUntil !== undefined ? syncedUntil + step : undefined}
        renderTooltip={(row, keys) => (
          <PrivacyFlowChartTooltip row={row} keys={keys} metric={metric} />
        )}
      />
    </ChartContainer>
  )
}

/** A row per bar, and one that closes the last bar. */
function getChartRows(
  data: PrivacyFlowsChartPoint[],
  resolution: ChartResolution,
  syncedUntil: number | undefined,
  metric: 'count' | 'value',
): ChartRow[] {
  const periods = mergeFlowPeriods(data, resolution, syncedUntil)
  const rows = periods.map(({ from, to, flows }): ChartRow => {
    const [depositsCount, withdrawalsCount, depositsUsd, withdrawalsUsd] = flows
    return {
      timestamp: from,
      to,
      deposits: metric === 'count' ? depositsCount : depositsUsd,
      withdrawals: metric === 'count' ? withdrawalsCount : withdrawalsUsd,
    }
  })
  const end = periods.at(-1)?.to
  if (end !== undefined) {
    rows.push({ timestamp: end, to: end, deposits: null, withdrawals: null })
  }
  return rows
}

function PrivacyFlowChartTooltip({
  row,
  keys,
  metric,
}: {
  row: ChartRow
  keys: SeriesKey[]
  metric: 'count' | 'value'
}) {
  return (
    <ChartTooltipWrapper>
      <ChartTooltipTitle>
        {formatPeriod(row.timestamp, row.to)}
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

/** `formatRange`, with the times of a day or longer that starts off midnight. */
function formatPeriod(from: number, to: number) {
  const isLong = to - from >= UnixTime.DAY
  if (!isLong || (from % UnixTime.DAY === 0 && to % UnixTime.DAY === 0)) {
    return formatRange(from, to)
  }
  return `${formatTimestamp(from, { mode: 'datetime' })} ${EM_DASH}\n${formatTimestamp(to, { mode: 'datetime' })}`
}
