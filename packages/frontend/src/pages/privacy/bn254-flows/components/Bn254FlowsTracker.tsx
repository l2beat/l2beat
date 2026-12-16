import { type ReactNode, useMemo, useRef, useState } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import { ChartTimeRange } from '~/components/core/chart/ChartTimeRange'
import { useChartQuery } from '~/components/core/chart/useChartQuery'
import {
  type ChartTimeRangeValue,
  getChartTimeRangeFromData,
} from '~/components/core/chart/utils/getChartTimeRangeFromData'
import { LiveIndicator } from '~/components/LiveIndicator'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { useIsClient } from '~/hooks/useIsClient'
import { ChartTabs } from '~/pages/layer2s/summary/components/ChartTabs'
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import type { LiveBn254Response } from '~/server/features/privacy/bn254-flows/getLiveBn254Tracker'
import { useTRPC } from '~/trpc/React'
import { cn } from '~/utils/cn'
import {
  type ChartRange,
  type ChartResolution,
  rangeToResolution,
} from '~/utils/range/range'
import { getRangeLabel, getTvlStats } from '../../privacyChartStats'
import { PrivacyFlowChart } from '../../project/components/PrivacyFlowChart'
import { PrivacyFlowsChartRangeControls } from '../../project/components/PrivacyFlowsChartRangeControls'
import {
  type PrivacyFlowsMetric,
  PrivacyFlowsMetricControls,
} from '../../project/components/PrivacyFlowsMetricControls'
import { PrivacyTvlBreakdownChart } from '../../summary/components/PrivacyTvlBreakdownChart'
import { AWAITING_DATA, BN254_ADVISORY_MILESTONE } from '../bn254Advisory'
import {
  BN254_FLOWS_CHARTS_NOTE,
  BN254_FLOWS_DATA_NOTES,
  BN254_FLOWS_LIVE_NOTE,
  BN254_FLOWS_SCOPE,
  BN254_RECENT_FLOWS_NOTE,
  getFreshnessNote,
  getLiveFreshnessNote,
} from '../bn254FlowsCopy'
import { formatUsd } from '../formatFigures'
import { addLiveHours, addLiveValue, followHourlyData } from '../liveCharts'
import { useLiveBn254Tracker } from '../useLiveBn254Tracker'
import { Bn254AdvisoryFigures } from './Bn254AdvisoryFigures'
import { Bn254FiguresSource } from './Bn254Number'
import { Bn254ProtocolsTable, NetFlow } from './Bn254ProtocolsTable'
import { Bn254RecentFlows } from './Bn254RecentFlows'

export interface Bn254FlowsTrackerProps {
  tracker: Bn254Tracker
  defaultRange: ChartRange
  /** The live figures to start from. Without them they show once polled. */
  initialLive?: LiveBn254Response
}

const MILESTONES = [BN254_ADVISORY_MILESTONE]

/** The chart cards' title type, so every card on the page heads the same. */
const SECTION_HEADING =
  'font-semibold text-heading-20 leading-6 tracking-[-0.01em]'

/**
 * The whole tracker: the advisory, headline figures, charts, recent flows, the
 * per-protocol table and how to read them. Self-contained, so any page can
 * embed it with the props from `getBn254FlowsTrackerProps` inside a
 * HydrationBoundary.
 */
export function Bn254FlowsTracker({
  tracker,
  defaultRange,
  initialLive,
}: Bn254FlowsTrackerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const live = useLiveBn254Tracker(ref, initialLive)
  const hourly = live.hourly ?? tracker
  const shown = live.tracker ?? hourly
  return (
    <Bn254FiguresSource.Provider value={live.tracker ? 'live' : 'hourly'}>
      <div
        ref={ref}
        className="flex flex-col gap-4 max-md:gap-0 max-md:divide-y max-md:divide-divider"
      >
        <Bn254AdvisoryFigures
          live={live}
          tracker={shown}
          freshnessNote={
            live.tracker
              ? getLiveFreshnessNote(live.tracker)
              : getFreshnessNote(hourly)
          }
        />
        <Bn254FlowsCharts
          tracker={tracker}
          defaultRange={defaultRange}
          live={live.tracker}
          shown={shown}
        />
        <Bn254RecentFlows live={live} protocols={shown.protocols} />
        <PrimaryCard>
          <h2 className={cn(SECTION_HEADING, 'mb-2')}>Protocols</h2>
          <Bn254ProtocolsTable
            protocols={shown.protocols}
            hourlyProtocolIds={live.tracker?.hourlyProtocolIds}
          />
        </PrimaryCard>
        <PrimaryCard className="flex flex-col gap-3">
          <h2 className={SECTION_HEADING}>{BN254_FLOWS_DATA_NOTES.heading}</h2>
          {[
            BN254_FLOWS_SCOPE,
            ...BN254_FLOWS_DATA_NOTES.paragraphs,
            BN254_FLOWS_LIVE_NOTE,
            BN254_FLOWS_CHARTS_NOTE,
            BN254_RECENT_FLOWS_NOTE,
          ].map((paragraph) => (
            <p key={paragraph} className="text-paragraph-15">
              {paragraph}
            </p>
          ))}
        </PrimaryCard>
      </div>
    </Bn254FiguresSource.Provider>
  )
}

function Bn254FlowsCharts({
  tracker,
  defaultRange,
  live,
  shown,
}: {
  tracker: Bn254Tracker
  defaultRange: ChartRange
  live: LiveBn254Tracker | undefined
  /**
   * The figures on the page now. The charts follow where their hourly data
   * ends, and the net flow is the one in the stats.
   */
  shown: Bn254Tracker
}) {
  const trpc = useTRPC()
  const isClient = useIsClient()
  const [pickedRange, setRange] = useState<ChartRange>(defaultRange)
  const [metric, setMetric] = useState<PrivacyFlowsMetric>('value')
  // The first render needs the range the server prefetched.
  const follow = (until: number | undefined) =>
    isClient ? followHourlyData(pickedRange, until) : pickedRange
  const range = follow(shown.tvsTimestamp)
  const flowsRange = follow(shown.flowsUntil)

  // Largest first, as in the table: the legend and the stack follow this order.
  const projects = useMemo(
    () =>
      tracker.protocols.map((p) => ({
        id: p.id,
        name: p.name,
        hasTvl: true,
      })),
    [tracker.protocols],
  )
  // Sorted like the server's prefetch, so the query keys match.
  const projectIds = useMemo(
    () => tracker.protocols.map((p) => p.id).sort(),
    [tracker.protocols],
  )
  // Only what the totals count: the chart draws missing flows as zeros.
  const flowProjectIds = useMemo(
    () =>
      tracker.protocols
        .filter((p) => typeof p.flows === 'object')
        .map((p) => p.id)
        .sort(),
    [tracker.protocols],
  )

  const tvs = useChartQuery(trpc.tvs.chartByProjects, {
    projectIds,
    range,
    // What each protocol holds, as in the table.
    forSummary: false,
  })
  const flows = useChartQuery(trpc.privacy.flowsChart, {
    projectIds: flowProjectIds,
    range: flowsRange,
  })
  const tvsResolution = rangeToResolution(tvs.shownInput.range)
  const flowsResolution = rangeToResolution(flows.shownInput.range)

  const tvsData = useMemo(
    () => addLiveValue(tvs.data, live, tvs.shownInput.range),
    [tvs.data, live, tvs.shownInput.range],
  )
  const flowsData = useMemo(
    () => addLiveHours(flows.data, live, flows.shownInput.range),
    [flows.data, live, flows.shownInput.range],
  )

  const tvsTimeRange = useMemo(
    () =>
      getChartTimeRangeFromData(
        tvsData?.chart.map(([timestamp]) => ({ timestamp })),
      ),
    [tvsData],
  )
  const flowsTimeRange = useMemo(() => {
    const timeRange = getChartTimeRangeFromData(
      flowsData?.chart.map(([timestamp]) => ({ timestamp })),
      { bucket: flowsResolution },
    )
    if (!timeRange || flowsData?.countedTo === undefined) return timeRange
    return [timeRange[0], flowsData.countedTo] satisfies ChartTimeRangeValue
  }, [flowsData, flowsResolution])

  const tvsStats = useMemo(() => getTvlStats(tvsData?.chart), [tvsData])

  const rangeControls = (
    <PrivacyFlowsChartRangeControls range={range} setRange={setRange} with24h />
  )
  const tvsChart = (accessory?: ReactNode) => (
    <div className="flex flex-col gap-4">
      <ChartCardHeader
        title="Value secured"
        accessory={accessory}
        value={tvsStats && formatUsd(tvsStats.total)}
        change={tvsStats?.change}
        rangeLabel={getRangeLabel(tvs.shownInput.range)}
        isLoading={tvs.isLoading}
        isPlaceholderData={tvs.isPlaceholderData}
        meta={
          <ChartMeta resolution={tvsResolution} isLive={tvsData !== tvs.data}>
            <ChartTimeRange
              isPlaceholderData={tvs.isPlaceholderData}
              timeRange={tvsTimeRange}
            />
          </ChartMeta>
        }
      />
      <PrivacyTvlBreakdownChart
        data={tvsData?.chart}
        projects={projects}
        syncedUntil={tvsData?.syncedUntil}
        isLoading={tvs.isLoading}
        isPlaceholderData={tvs.isPlaceholderData}
        resolution={tvsResolution}
        milestones={MILESTONES}
      />
    </div>
  )
  const flowsChart = (accessory?: ReactNode) => (
    <div className="flex flex-col gap-4">
      <ChartCardHeader
        title="Deposits and withdrawals"
        accessory={accessory}
        value={
          shown.totals.flows ? (
            <NetFlow key={metric} flows={shown.totals.flows} metric={metric} />
          ) : (
            AWAITING_DATA
          )
        }
        valueLabel={shown.totals.flows && 'net flow since advisory'}
        metaAccessory={
          <PrivacyFlowsMetricControls metric={metric} setMetric={setMetric} />
        }
        meta={
          <ChartMeta
            resolution={flowsResolution}
            isLive={flowsData !== flows.data}
          >
            <ChartTimeRange
              isPlaceholderData={flows.isPlaceholderData}
              timeRange={flowsTimeRange}
            />
          </ChartMeta>
        }
      />
      <PrivacyFlowChart
        data={flowsData?.chart}
        syncedUntil={flowsData?.syncedUntil}
        isLoading={flows.isLoading}
        isPlaceholderData={flows.isPlaceholderData}
        metric={metric}
        resolution={flowsResolution}
        countedTo={flowsData?.countedTo}
        milestones={MILESTONES}
      />
    </div>
  )

  return (
    <div>
      {/*
        Both charts on one card. The range that drives them sits on a tab
        joined to its top edge, so it reads as theirs without a row of its own.
      */}
      <div className="flex flex-col max-lg:hidden">
        <div className="flex justify-end">
          <div className="primary-card rounded-t-xl bg-surface-primary px-3 pt-3 pb-1">
            {rangeControls}
          </div>
        </div>
        <PrimaryCard className="grid grid-cols-2 divide-x divide-divider md:rounded-tr-none">
          <div className="pr-6">{tvsChart()}</div>
          <div className="pl-6">{flowsChart()}</div>
        </PrimaryCard>
      </div>
      {/* One chart at a time: the range sits in its card, opposite the title. */}
      <ChartTabs
        className="lg:hidden"
        labels={['Value secured chart', 'Deposits and withdrawals chart']}
        charts={[tvsChart(rangeControls), flowsChart(rangeControls)]}
      />
    </div>
  )
}

const RESOLUTION_LABELS: Record<ChartResolution, string> = {
  hour: 'Hourly data',
  'six hours': '6-hour data',
  day: 'Daily data',
}

/** The chart's dates, then that it is live, or how fine its points are. */
function ChartMeta({
  resolution,
  isLive,
  children,
}: {
  resolution: ChartResolution
  /** The chart ends at the newest block. */
  isLive: boolean
  children: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-2">
      {children}
      {isLive ? (
        <span className="flex items-center gap-1.5 font-medium text-label-value-13">
          <LiveIndicator className="shrink-0" />
          Live
        </span>
      ) : (
        <span className="font-normal text-label-value-13 text-secondary">
          {RESOLUTION_LABELS[resolution]}
        </span>
      )}
    </div>
  )
}
