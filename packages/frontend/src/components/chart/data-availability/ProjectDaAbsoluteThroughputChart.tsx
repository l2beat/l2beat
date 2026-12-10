import type { Milestone } from '@l2beat/config'
import { formatBytes, type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { useMemo } from 'react'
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
import {
  type ChartSeries,
  TimeSeriesChart,
} from '~/components/core/chart/TimeSeriesChart'
import { tinted } from '~/components/core/chart/tint'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import { formatRange } from '~/utils/dates'
import type { ChartResolution } from '~/utils/range/range'
import {
  BLOB_FEE_META,
  type BlobFeeLine,
  formatBlobFee,
  useBlobFeeLine,
  withBlobFeeLegend,
} from './blobFeeLine'
import { getDaDataParams } from './getDaDataParams'

export type ProjectChartDataWithConfiguredThroughput = [
  number,
  number | null,
  number | null,
]
interface Props {
  dataWithConfiguredThroughputs:
    | ProjectChartDataWithConfiguredThroughput[]
    | undefined
  project: ChartProject
  isLoading: boolean
  isPlaceholderData: boolean
  milestones: Milestone[]
  syncedUntil: UnixTime | undefined
  resolution: ChartResolution
  /** For when the page already says whose data it is */
  hideProjectLogo?: boolean
  /** The hint's extra row would lift this chart's baseline above a hint-less chart beside it */
  disableLegendOnboarding?: boolean
  blobFee?: BlobFeeLine
}

type SeriesKey = 'project' | 'projectTarget' | 'blobFee'
type ChartRow = { timestamp: number; blobFeeMax: number | null } & Record<
  SeriesKey,
  number | null
>

export function ProjectDaAbsoluteThroughputChart({
  dataWithConfiguredThroughputs,
  project,
  isLoading,
  isPlaceholderData,
  milestones,
  syncedUntil,
  resolution,
  hideProjectLogo,
  disableLegendOnboarding,
  blobFee,
}: Props) {
  const withBlobFee = blobFee !== undefined
  const projectChartMeta = useMemo(
    () => getProjectChartMeta(project.id),
    [project.id],
  )
  const chartMeta = useMemo(
    () => ({
      ...projectChartMeta,
      ...(withBlobFee && { blobFee: BLOB_FEE_META }),
    }),
    [projectChartMeta, withBlobFee],
  )

  const { dataKeys, toggleDataKey } = useChartDataKeys(projectChartMeta)
  const fee = useBlobFeeLine(blobFee?.data)
  const max = useMemo(() => {
    return dataWithConfiguredThroughputs
      ? Math.max(
          ...dataWithConfiguredThroughputs.map(([_, ...rest]) =>
            Math.max(...rest.filter((x) => x !== null)),
          ),
        )
      : undefined
  }, [dataWithConfiguredThroughputs])
  const { denominator, unit } = getDaDataParams(max)

  const chartData = useMemo(() => {
    return dataWithConfiguredThroughputs?.map(
      ([timestamp, value, target]): ChartRow => {
        const bucketFee = fee.byTimestamp.get(timestamp)
        return {
          timestamp,
          project: value !== null ? value / denominator : null,
          projectTarget: target !== null ? target / denominator : null,
          blobFee: bucketFee?.avg ?? null,
          blobFeeMax: bucketFee?.max ?? null,
        }
      },
    )
  }, [dataWithConfiguredThroughputs, denominator, fee.byTimestamp])

  const series: ChartSeries<SeriesKey, ChartRow>[] = [
    {
      key: 'project',
      ...tinted(projectChartMeta.project?.color),
    },
    {
      key: 'projectTarget',
      stroke: projectChartMeta.projectTarget?.color,
      strokeDasharray:
        projectChartMeta.projectTarget?.indicatorType.strokeDasharray,
      curve: 'stepAfter',
    },
    // a series without a legend item is always drawn, and would open an empty right axis
    ...(withBlobFee
      ? [
          {
            key: 'blobFee' as const,
            stroke: BLOB_FEE_META.color,
            axis: 'right' as const,
          },
        ]
      : []),
  ]

  return (
    <ChartContainer
      isPlaceholderData={isPlaceholderData}
      meta={chartMeta}
      data={chartData}
      project={hideProjectLogo ? undefined : project}
      isLoading={isLoading}
      interactiveLegend={{
        ...withBlobFeeLegend(blobFee, dataKeys, toggleDataKey),
        disableOnboarding: disableLegendOnboarding,
      }}
      milestones={milestones}
      legend
    >
      <TimeSeriesChart
        data={chartData}
        series={series}
        ariaLabel="Data throughput"
        syncedUntil={syncedUntil}
        yAxis={{ unit: ` ${unit}`, tickCount: 4 }}
        rightAxis={fee.axis}
        renderTooltip={(row, keys) => (
          <ProjectDaThroughputCustomTooltip
            row={row}
            keys={keys}
            denominator={denominator}
            resolution={resolution}
          />
        )}
      />
    </ChartContainer>
  )
}

function ProjectDaThroughputCustomTooltip({
  row,
  keys,
  denominator,
  resolution,
}: {
  row: ChartRow
  keys: SeriesKey[]
  denominator: number
  resolution: ChartResolution
}) {
  const label = row.timestamp

  return (
    <ChartTooltipWrapper>
      <ChartTooltipTitle>
        {formatRange(label, label + UnixTime.periodToSeconds(resolution))}
      </ChartTooltipTitle>
      <HorizontalSeparator className="my-2" />
      <div className="flex flex-col gap-2">
        {getTooltipEntries(row, keys).map((entry, index) => {
          return (
            <ChartTooltipRow
              key={index}
              name={entry.name}
              gap="gap-x-6"
              wrapLabel={false}
            >
              <span className="font-medium text-label-value-15 text-primary tabular-nums">
                {formatEntry(entry.name, entry.value, row, denominator)}
              </span>
            </ChartTooltipRow>
          )
        })}
      </div>
    </ChartTooltipWrapper>
  )
}

function formatEntry(
  key: SeriesKey,
  value: number | null,
  row: ChartRow,
  denominator: number,
) {
  switch (key) {
    case 'project':
      return value === null ? 'No data' : formatBytes(value * denominator)
    case 'projectTarget':
      return formatBytes((value ?? 0) * denominator)
    case 'blobFee':
      return formatBlobFee(value, row.blobFeeMax)
  }
}

export function getProjectChartMeta(projectId: ProjectId) {
  switch (projectId) {
    case 'ethereum':
      return {
        project: {
          label: 'Actual data size',
          color: 'var(--chart-ethereum)',
          indicatorType: { shape: 'line' },
        },
        projectTarget: {
          label: 'Target capacity',
          color: 'var(--chart-ethereum-secondary)',
          indicatorType: { shape: 'line', strokeDasharray: '9 3' },
        },
      } satisfies ChartMeta
    default:
      throw new Error(`Unknown project ID: ${projectId}`)
  }
}
