import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import { useMemo, useState } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import { ChartControlsWrapper } from '~/components/core/chart/ChartControlsWrapper'
import { ChartTimeRange } from '~/components/core/chart/ChartTimeRange'
import { useChartQuery } from '~/components/core/chart/useChartQuery'
import { getChartTimeRangeFromData } from '~/components/core/chart/utils/getChartTimeRangeFromData'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { ChartTabs } from '~/pages/layer2s/summary/components/ChartTabs'
import { useTRPC } from '~/trpc/React'
import { type ChartRange, rangeToResolution } from '~/utils/range/range'
import {
  getFlowTotals,
  getRangeLabel,
  getTvlStats,
} from '../../privacyChartStats'
import { PrivacyFlowChart } from '../../project/components/PrivacyFlowChart'
import { PrivacyFlowsChartRangeControls } from '../../project/components/PrivacyFlowsChartRangeControls'
import {
  type PrivacyFlowsMetric,
  PrivacyFlowsMetricControls,
} from '../../project/components/PrivacyFlowsMetricControls'
import type { PrivacyTvlBreakdownProject } from './PrivacyTvlBreakdownChart'
import { PrivacyTvlBreakdownChart } from './PrivacyTvlBreakdownChart'

interface Props {
  projects: PrivacyTvlBreakdownProject[]
  defaultRange: ChartRange
}

export function PrivacySummaryChartsSection({ projects, defaultRange }: Props) {
  const trpc = useTRPC()
  const [range, setRange] = useState<ChartRange>(defaultRange)
  const [metric, setMetric] = useState<PrivacyFlowsMetric>('count')
  const projectIds = useMemo(() => projects.map((p) => p.id).sort(), [projects])
  const tvlProjects = useMemo(
    () => projects.filter((p) => p.hasTvl),
    [projects],
  )
  const tvlProjectIds = useMemo(
    () => tvlProjects.map((p) => p.id).sort(),
    [tvlProjects],
  )
  const {
    data: flowsData,
    isLoading: isFlowsLoading,
    isPlaceholderData: isFlowsPlaceholderData,
    shownInput: flowsShownInput,
  } = useChartQuery(trpc.privacy.flowsChart, {
    projectIds,
    range,
  })
  const flowsResolution = rangeToResolution(flowsShownInput.range)
  const {
    data: tvlData,
    isLoading: isTvlLoading,
    isPlaceholderData: isTvlPlaceholderData,
    shownInput: tvlShownInput,
  } = useChartQuery(trpc.tvs.chartByProjects, {
    projectIds: tvlProjectIds,
    range,
  })

  const flowChartTimeRange = useMemo(
    () =>
      getChartTimeRangeFromData(
        flowsData?.chart.map(([timestamp]) => ({ timestamp })),
        { bucket: flowsResolution },
      ),
    [flowsData, flowsResolution],
  )

  const tvlChartTimeRange = useMemo(
    () =>
      getChartTimeRangeFromData(
        tvlData?.chart.map(([timestamp]) => ({ timestamp })),
      ),
    [tvlData],
  )

  const tvlStats = useMemo(() => getTvlStats(tvlData?.chart), [tvlData])
  const flowTotals = useMemo(
    () => getFlowTotals(flowsData?.chart, flowsData?.syncedUntil, metric),
    [flowsData, metric],
  )

  const flowsChart = (
    <div className="flex flex-col gap-4">
      <ChartCardHeader
        title="Deposits and withdrawals"
        value={
          flowTotals && (
            <span className="flex flex-wrap gap-x-4 gap-y-2">
              <FlowTotal
                value={flowTotals.deposits}
                label="deposits"
                metric={metric}
              />
              <FlowTotal
                value={flowTotals.withdrawals}
                label="withdrawals"
                metric={metric}
              />
            </span>
          )
        }
        metaAccessory={
          // ChartCardHeader levels side-by-side charts only from lg up
          <div className="min-[900px]:max-lg:-my-1.5">
            <PrivacyFlowsMetricControls metric={metric} setMetric={setMetric} />
          </div>
        }
        isLoading={isFlowsLoading}
        isPlaceholderData={isFlowsPlaceholderData}
        meta={
          <ChartTimeRange
            isPlaceholderData={isFlowsPlaceholderData}
            timeRange={flowChartTimeRange}
          />
        }
      />
      <PrivacyFlowChart
        isPlaceholderData={isFlowsPlaceholderData}
        data={flowsData?.chart}
        syncedUntil={flowsData?.syncedUntil}
        isLoading={isFlowsLoading}
        metric={metric}
        resolution={flowsResolution}
      />
    </div>
  )
  const tvlChart = (
    <div className="flex flex-col gap-4">
      <ChartCardHeader
        title="Value locked"
        value={
          tvlStats !== undefined
            ? formatCurrency(tvlStats.total, 'usd')
            : undefined
        }
        change={tvlStats?.change}
        rangeLabel={getRangeLabel(tvlShownInput.range)}
        isLoading={isTvlLoading}
        isPlaceholderData={isTvlPlaceholderData}
        meta={
          <ChartTimeRange
            isPlaceholderData={isTvlPlaceholderData}
            timeRange={tvlChartTimeRange}
          />
        }
      />
      <PrivacyTvlBreakdownChart
        isPlaceholderData={isTvlPlaceholderData}
        resolution={rangeToResolution(tvlShownInput.range)}
        data={tvlData?.chart}
        projects={tvlProjects}
        syncedUntil={tvlData?.syncedUntil}
        isLoading={isTvlLoading}
      />
    </div>
  )

  return (
    <>
      {/* One range drives both charts, so it leads them. */}
      <ChartControlsWrapper className="mb-4 justify-end max-md:mt-3 max-md:px-4">
        <PrivacyFlowsChartRangeControls range={range} setRange={setRange} />
      </ChartControlsWrapper>
      <div className="grid grid-cols-2 gap-4 max-[900px]:hidden">
        <PrimaryCard>{tvlChart}</PrimaryCard>
        <PrimaryCard>{flowsChart}</PrimaryCard>
      </div>
      <ChartTabs
        className="min-[900px]:hidden"
        charts={[tvlChart, flowsChart]}
      />
    </>
  )
}

/** Smaller until the card has room for two full-size figures. */
function FlowTotal({
  value,
  label,
  metric,
}: {
  value: number
  label: string
  metric: PrivacyFlowsMetric
}) {
  return (
    <span className="flex items-baseline gap-x-1.5 max-xl:text-heading-24">
      {metric === 'count' ? formatInteger(value) : formatCurrency(value, 'usd')}
      <span className="font-medium text-label-value-13 tracking-normal">
        {label}
      </span>
    </span>
  )
}
