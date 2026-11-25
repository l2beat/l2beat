import type { Milestone } from '@l2beat/config'
import { formatBytes, type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { scaleLog } from 'd3-scale'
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
import type { BlobFeeChartPoint } from '~/server/features/data-availability/throughput/getBlobFeeChart'
import { formatRange } from '~/utils/dates'
import { formatGwei } from '~/utils/formatFee'
import { decadesOf, logScaleOf } from '~/utils/logScale'
import type { ChartResolution } from '~/utils/range/range'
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
  /**
   * The blob base fee over the same buckets, on an axis of its own, hidden
   * until picked in the legend. Given before its data has loaded, so the
   * legend lists it from the first paint and does not shift later
   */
  blobFee?: { data: BlobFeeChartPoint[] | undefined }
}

const BLOB_FEE_META = {
  label: 'Blob base fee',
  color: 'var(--chart-orange)',
  indicatorType: { shape: 'line' },
} satisfies ChartMeta[string]
const HIDDEN_ON_LOAD: SeriesKey[] = ['blobFee']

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
    () => ({
      ...getProjectChartMeta(project.id),
      ...(withBlobFee && { blobFee: BLOB_FEE_META }),
    }),
    [project.id, withBlobFee],
  )

  const { dataKeys, toggleDataKey } = useChartDataKeys(
    projectChartMeta,
    HIDDEN_ON_LOAD,
  )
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

  // The fee runs from thousandths of a gwei to tens within a month: on a
  // linear axis a spike flattens the rest into the baseline
  const feeScale = useMemo(
    () => logScaleOf(blobFee?.data?.flatMap(([, avg]) => avg ?? []) ?? []),
    [blobFee?.data],
  )

  const chartData = useMemo(() => {
    const feeByTimestamp = new Map(
      blobFee?.data?.map(([timestamp, avg, max]) => [timestamp, { avg, max }]),
    )
    return dataWithConfiguredThroughputs?.map(
      ([timestamp, value, target]): ChartRow => {
        const fee = feeByTimestamp.get(timestamp)
        return {
          timestamp,
          project: value !== null ? value / denominator : null,
          projectTarget: target !== null ? target / denominator : null,
          blobFee: fee?.avg ?? null,
          blobFeeMax: fee?.max ?? null,
        }
      },
    )
  }, [dataWithConfiguredThroughputs, denominator, blobFee?.data])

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
      meta={projectChartMeta}
      data={chartData}
      project={hideProjectLogo ? undefined : project}
      isLoading={isLoading}
      interactiveLegend={{
        dataKeys,
        onItemClick: toggleDataKey,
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
        rightAxis={{
          scale: scaleLog,
          domain: [10 ** feeScale.min, 10 ** feeScale.max],
          ticks: decadesOf(feeScale),
          format: formatGwei,
          unit: ' gwei',
        }}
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

/** The average, and the peak when it stands out from it: a spike lasts minutes and an average hides it */
function formatBlobFee(avg: number | null, max: number | null) {
  if (avg === null) return 'No data'
  const peak = max !== null && max > avg * 2 ? ` (peak ${formatGwei(max)})` : ''
  return `${formatGwei(avg)} gwei${peak}`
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
