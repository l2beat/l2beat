import type { DaLayerThroughput, Milestone } from '@l2beat/config'
import { formatBytes, UnixTime } from '@l2beat/shared-pure'
import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import type { BlobFeeLine } from '~/components/chart/data-availability/blobFeeLine'
import { DaThroughputByProjectChart } from '~/components/chart/data-availability/DaThroughputByProjectChart'
import { getDataWithConfiguredThroughputs } from '~/components/chart/data-availability/getDataWithConfiguredThroughputs'
import { ProjectDaAbsoluteThroughputChart } from '~/components/chart/data-availability/ProjectDaAbsoluteThroughputChart'
import type { ChartProject } from '~/components/core/chart/ChartContext'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { ETHEREUM_PROJECT_PATH } from '~/pages/ethereum/paths'
import { useTRPC } from '~/trpc/React'
import { formatTimestamp } from '~/utils/dates'
import { optionToRange, rangeToResolution } from '~/utils/range/range'

export interface BlobsThroughputChartProps {
  project: ChartProject
  configuredThroughputs: DaLayerThroughput[]
  milestones: Milestone[]
  /** By project name */
  customColors: Record<string, string>
}

type View = 'total' | 'per-project'

const ETHEREUM_THROUGHPUT_PATH = `${ETHEREUM_PROJECT_PATH}#throughput`

export function BlobsThroughputChart({
  project,
  configuredThroughputs,
  milestones,
  customColors,
}: BlobsThroughputChartProps) {
  const trpc = useTRPC()
  const [view, setView] = useState<View>('total')
  const [blobFeeShown, setBlobFeeShown] = useState(false)
  // Kept for the life of the page, a new range every render would refetch
  const [range] = useState(() => optionToRange('1y'))
  const resolution = useMemo(() => rangeToResolution(range), [range])

  const params = {
    range,
    projectId: project.id,
    // Everything posted counts towards the capacity, not only what
    // scaling projects posted
    includeL2Only: false,
  }
  const total = useQuery(trpc.da.projectChart.queryOptions(params))
  // A year of every poster's hourly records, so it waits to be asked for
  const byProject = useQuery(
    trpc.da.projectCharts.queryOptions(params, {
      enabled: view === 'per-project',
    }),
  )
  const pastDay = useQuery(
    trpc.da.pastDayUsage.queryOptions({ daLayerId: project.id }),
  )
  // Hidden until picked in the legend, so it waits for nothing
  const blobFeeQuery = useQuery(trpc.da.blobFeeChart.queryOptions({ range }))
  const blobFee: BlobFeeLine = {
    data: blobFeeQuery.data,
    shown: blobFeeShown,
    onToggle: () => setBlobFeeShown((shown) => !shown),
  }

  const dataWithConfiguredThroughputs = getDataWithConfiguredThroughputs(
    total.data?.chart,
    configuredThroughputs,
    resolution,
  )

  return (
    <div className="flex flex-col gap-4 lg:contents">
      <Header
        used={pastDay.data?.used}
        day={pastDay.data?.day}
        isLoading={pastDay.isLoading}
        view={view}
        setView={setView}
      />
      {view === 'total' ? (
        <ProjectDaAbsoluteThroughputChart
          isPlaceholderData={false}
          project={project}
          dataWithConfiguredThroughputs={dataWithConfiguredThroughputs}
          isLoading={total.isLoading}
          milestones={milestones}
          syncedUntil={total.data?.syncedUntil}
          resolution={resolution}
          hideProjectLogo
          disableLegendOnboarding
          blobFee={blobFee}
        />
      ) : (
        <DaThroughputByProjectChart
          isPlaceholderData={false}
          data={byProject.data?.byProjectChart.data}
          syncedUntil={byProject.data?.syncedUntil}
          isLoading={byProject.isLoading}
          customColors={customColors}
          capacity={{
            projectId: project.id,
            data: getDataWithConfiguredThroughputs(
              byProject.data?.totalChart.data,
              configuredThroughputs,
              resolution,
            ),
          }}
          milestones={milestones}
          resolution={resolution}
          disableLegendOnboarding
          blobFee={blobFee}
        />
      )}
    </div>
  )
}

function Header({
  used,
  day,
  isLoading,
  view,
  setView,
}: {
  used: number | undefined
  day: [number, number] | undefined
  isLoading: boolean
  view: View
  setView: (view: View) => void
}) {
  const hasData = used !== undefined && day !== undefined
  const pastDay = hasData ? describePastDay(day) : undefined
  return (
    <ChartCardHeader
      title="Data posted"
      // Cards keep their link opposite the title, so the switch goes by the figure
      link={{ href: ETHEREUM_THROUGHPUT_PATH, label: 'Ethereum page' }}
      valueAccessory={
        <RadioGroup
          name="blobsThroughputView"
          value={view}
          onValueChange={(value) => setView(value as View)}
        >
          <RadioGroupItem value="total">Total</RadioGroupItem>
          <RadioGroupItem value="per-project">Per project</RadioGroupItem>
        </RadioGroup>
      }
      isLoading={isLoading}
      value={hasData ? formatBytes(used) : undefined}
      // Names its day, as the live total below is over the last 24h. The
      // figure's row doesn't wrap, so a label with a time goes under it.
      valueLabel={pastDay?.hasTime ? undefined : pastDay?.label}
      meta={
        pastDay?.hasTime ? (
          <span className="font-medium text-label-value-13 text-secondary">
            {pastDay.label}
          </span>
        ) : (
          !isLoading &&
          !hasData && <span className="text-secondary">No data</span>
        )
      }
    />
  )
}

/**
 * One date, not a range, so it reads as the value's day rather than the
 * chart's span. A lagging indexer's 24 hours end mid-day, so they get a time.
 */
function describePastDay([from, to]: [number, number]): {
  label: string
  hasTime: boolean
} {
  return from === UnixTime.toStartOf(from, 'day')
    ? { label: `on ${formatTimestamp(from)}`, hasTime: false }
    : {
        label: `in 24h to ${formatTimestamp(to, { mode: 'datetime' })}`,
        hasTime: true,
      }
}
