import type { Milestone } from '@l2beat/config'
import { formatCurrency } from '@l2beat/shared-pure'
import { useMemo } from 'react'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import type { ChartMeta } from '~/components/core/chart/ChartContext'
import { ChartLegendToggleAll } from '~/components/core/chart/ChartLegendToggleAll'
import {
  ChartTooltipRow,
  ChartTooltipRows,
  ChartTooltipTitle,
  ChartTooltipValue,
  ChartTooltipWrapper,
  getTooltipEntries,
  sumEntries,
} from '~/components/core/chart/ChartTooltip'
import { useChartDataKeys } from '~/components/core/chart/hooks/useChartDataKeys'
import { TimeSeriesChart } from '~/components/core/chart/TimeSeriesChart'
import { TooltipHeader } from '~/components/core/tooltip/TooltipParts'
import { formatSnapshotTimestamp } from '~/utils/dates'
import { generateAccessibleColors } from '~/utils/generateColors'
import type { ChartResolution } from '~/utils/range/range'

export interface PrivacyTvlBreakdownProject {
  id: string
  name: string
  hasTvl: boolean
}

interface Props {
  data:
    | [timestamp: number, valuesByProject: Record<string, number | null>][]
    | undefined
  projects: PrivacyTvlBreakdownProject[]
  syncedUntil: number | undefined
  isLoading: boolean
  isPlaceholderData: boolean
  resolution: ChartResolution
  milestones?: Milestone[]
  /** What the stacked series are, for screen readers. */
  ariaLabel?: string
  /** The chart's height, legend included, when not the default. */
  className?: string
  /** The hint's extra row would lift this chart's baseline above a hint-less chart beside it */
  disableLegendOnboarding?: boolean
}

export function PrivacyTvlBreakdownChart({
  data,
  projects,
  syncedUntil,
  isLoading,
  isPlaceholderData,
  resolution,
  milestones,
  ariaLabel = 'Value secured by project',
  className,
  disableLegendOnboarding,
}: Props) {
  const chartMeta = useMemo<ChartMeta>(() => {
    const colors = generateAccessibleColors(projects.length)
    return projects.reduce<ChartMeta>((acc, project, index) => {
      acc[project.id] = {
        label: project.name,
        color: colors[index] ?? 'var(--secondary)',
        indicatorType: { shape: 'square' },
      }
      return acc
    }, {})
  }, [projects])

  const { dataKeys, toggleDataKey, toggleAllDataKeys, showAllSelected } =
    useChartDataKeys(chartMeta)

  const chartData = useMemo(
    () =>
      data?.map(([timestamp, valuesByProject]) => {
        const point: { timestamp: number; [key: string]: number | null } = {
          timestamp,
        }
        for (const project of projects) {
          point[project.id] = valuesByProject[project.id] ?? null
        }
        return point
      }),
    [data, projects],
  )

  return (
    <ChartContainer
      isPlaceholderData={isPlaceholderData}
      data={chartData}
      meta={chartMeta}
      isLoading={isLoading}
      milestones={milestones}
      className={className}
      interactiveLegend={{
        dataKeys,
        onItemClick: toggleDataKey,
        disableOnboarding: disableLegendOnboarding,
      }}
      legend
      legendLeading={
        <ChartLegendToggleAll
          showAllSelected={showAllSelected}
          onToggleAll={toggleAllDataKeys}
        />
      }
    >
      <TimeSeriesChart
        data={chartData}
        ariaLabel={ariaLabel}
        series={projects.map((project) => ({
          key: project.id,
          stack: true,
          fill: chartMeta[project.id]?.color,
          activeDot: false,
        }))}
        yAxis={{
          tickCount: 4,
          format: (value) => formatCurrency(value, 'usd'),
        }}
        syncedUntil={syncedUntil}
        renderTooltip={(row, keys) => (
          <CustomTooltip row={row} keys={keys} resolution={resolution} />
        )}
      />
    </ChartContainer>
  )
}

function CustomTooltip({
  row,
  keys,
  resolution,
}: {
  row: { timestamp: number; [key: string]: number | null }
  keys: string[]
  resolution: ChartResolution
}) {
  const label = row.timestamp
  const visible = getTooltipEntries(row, keys)
  const total = sumEntries(visible)

  return (
    <ChartTooltipWrapper>
      <div className="flex w-[200px] flex-col [@media(min-width:600px)]:w-60">
        <ChartTooltipTitle>
          {formatSnapshotTimestamp(label, resolution)}
        </ChartTooltipTitle>
        {visible.length > 1 && (
          <TooltipHeader
            className="mt-3"
            label="Total"
            value={total !== null ? formatCurrency(total, 'usd') : 'No data'}
          />
        )}
        <ChartTooltipRows
          key={row.timestamp}
          className="mt-2 flex flex-col gap-2"
        >
          {[...visible]
            .sort((a, b) => (b.value ?? 0) - (a.value ?? 0))
            .map((entry) => {
              return (
                <ChartTooltipRow
                  key={entry.name}
                  name={entry.name}
                  gap="gap-x-3"
                  wrapLabel={false}
                >
                  <ChartTooltipValue
                    value={entry.value}
                    format={(value) => formatCurrency(value, 'usd')}
                    className="text-primary tabular-nums"
                  />
                </ChartTooltipRow>
              )
            })}
        </ChartTooltipRows>
      </div>
    </ChartTooltipWrapper>
  )
}
