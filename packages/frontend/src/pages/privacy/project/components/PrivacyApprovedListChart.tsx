import type { Milestone } from '@l2beat/config'
import {
  formatInteger,
  formatNumberWithCommas,
  UnixTime,
} from '@l2beat/shared-pure'
import { useMemo } from 'react'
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
import { TimeSeriesChart } from '~/components/core/chart/TimeSeriesChart'
import { tinted } from '~/components/core/chart/tint'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import { TooltipRow } from '~/components/core/tooltip/TooltipParts'
import type { PrivacyApprovedListChartPoint } from '~/server/features/privacy/approved-list/calculateApprovedList'
import { formatRange } from '~/utils/dates'
import type { ChartResolution } from '~/utils/range/range'

interface Props {
  data: PrivacyApprovedListChartPoint[] | undefined
  isLoading: boolean
  isPlaceholderData: boolean
  /** Of the data on screen: each point covers one period of this length. */
  resolution: ChartResolution
  project?: ChartProject
  milestones?: Milestone[]
}

const chartMeta = {
  entries: {
    label: 'List entries',
    color: 'var(--chart-fuchsia)',
    indicatorType: { shape: 'line' },
  },
  deposits: {
    label: 'Deposits made',
    color: 'var(--chart-deposits)',
    indicatorType: { shape: 'line' },
  },
} satisfies ChartMeta

type SeriesKey = keyof typeof chartMeta
const SERIES_KEYS: SeriesKey[] = ['entries', 'deposits']

const MARKER_COLOR = 'var(--negative)'

interface ChartRow {
  timestamp: number
  entries: number
  deposits: number
  removed: number
  unreadable: number
}

export function PrivacyApprovedListChart({
  data,
  isLoading,
  isPlaceholderData,
  resolution,
  project,
  milestones,
}: Props) {
  const chartData = useMemo(
    () =>
      data?.map(
        ([timestamp, entries, deposits, removed, unreadable]): ChartRow => ({
          timestamp,
          entries,
          deposits,
          removed,
          unreadable,
        }),
      ),
    [data],
  )

  const { dataKeys, toggleDataKey } = useChartDataKeys(chartMeta)
  const interactiveLegend = { dataKeys, onItemClick: toggleDataKey }
  const visibleKeys = SERIES_KEYS.filter((key) =>
    isSeriesSelected(interactiveLegend, key),
  )
  // The markers sit on the entries line, so they go when it is switched off.
  const marked = visibleKeys.includes('entries')
    ? (chartData ?? []).filter((row) => row.removed > 0 || row.unreadable > 0)
    : []
  const hasRemoved = marked.some((row) => row.removed > 0)
  const hasUnreadable = marked.some((row) => row.unreadable > 0)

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
      legendSecondary={
        hasRemoved || hasUnreadable ? (
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-medium text-2xs text-primary leading-none">
            {hasRemoved && (
              <span className="inline-flex items-center gap-1.5">
                <RemovedMarker />
                Entries removed
              </span>
            )}
            {hasUnreadable && (
              <span className="inline-flex items-center gap-1.5">
                <UnreadableMarker />
                List not readable
              </span>
            )}
          </div>
        ) : undefined
      }
    >
      <TimeSeriesChart
        data={chartData}
        ariaLabel="List entries and deposits made, with the periods in which entries were removed or a list could not be read"
        margin={{ right: project ? 0 : 1 }}
        series={visibleKeys.map((key) => ({
          key,
          value: (row: ChartRow) => row[key],
          ...tinted(chartMeta[key].color),
        }))}
        yAxis={{
          domain: 'zero',
          tickCount: 4,
          format: (value) => formatInteger(value),
        }}
        referenceDots={marked.map((row) => ({
          x: row.timestamp,
          y: row.entries,
          r: 5,
          // A ring for a list that could not be read, a dot for a removal.
          ...(row.unreadable > 0
            ? {
                fill: 'var(--surface-primary)',
                stroke: MARKER_COLOR,
              }
            : {
                fill: MARKER_COLOR,
                stroke: 'var(--surface-primary)',
              }),
          strokeWidth: 2,
        }))}
        renderTooltip={(row) => (
          <PrivacyApprovedListChartTooltip
            row={row}
            keys={visibleKeys}
            resolution={resolution}
          />
        )}
      />
    </ChartContainer>
  )
}

function PrivacyApprovedListChartTooltip({
  row,
  keys,
  resolution,
}: {
  row: ChartRow
  keys: SeriesKey[]
  resolution: ChartResolution
}) {
  return (
    <ChartTooltipWrapper>
      <ChartTooltipTitle>
        {formatRange(
          row.timestamp,
          row.timestamp + UnixTime.periodToSeconds(resolution),
        )}
      </ChartTooltipTitle>
      <HorizontalSeparator className="my-2" />
      <div className="flex flex-col gap-2">
        {getTooltipEntries(row, keys, { skipNull: true }).map((entry) => (
          <ChartTooltipRow
            key={entry.name}
            name={entry.name}
            gap="gap-x-6"
            wrapLabel={false}
          >
            <span className="font-medium text-label-value-15 text-primary tabular-nums">
              {formatNumberWithCommas(entry.value)}
            </span>
          </ChartTooltipRow>
        ))}
        {row.removed > 0 && (
          <TooltipRow
            gap="gap-x-6"
            indicator={<RemovedMarker />}
            label="Entries removed"
          >
            <span className="font-medium text-label-value-15 text-primary tabular-nums">
              {formatNumberWithCommas(row.removed)}
            </span>
          </TooltipRow>
        )}
        {row.unreadable > 0 && (
          <TooltipRow
            gap="gap-x-6"
            indicator={<UnreadableMarker />}
            label="Lists not readable"
          >
            <span className="font-medium text-label-value-15 text-primary tabular-nums">
              {formatNumberWithCommas(row.unreadable)}
            </span>
          </TooltipRow>
        )}
      </div>
    </ChartTooltipWrapper>
  )
}

function RemovedMarker() {
  return (
    <span
      className="size-2.5 shrink-0 rounded-full"
      style={{ backgroundColor: MARKER_COLOR }}
    />
  )
}

function UnreadableMarker() {
  return (
    <span
      className="size-2.5 shrink-0 rounded-full border-2"
      style={{ borderColor: MARKER_COLOR }}
    />
  )
}
