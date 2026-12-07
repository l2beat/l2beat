import {
  type ComponentProps,
  type ReactNode,
  useMemo,
  useRef,
  useState,
} from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import { ChartControlsWrapper } from '~/components/core/chart/ChartControlsWrapper'
import { ChartStats, ChartStatsItem } from '~/components/core/chart/ChartStats'
import { ChartTimeRange } from '~/components/core/chart/ChartTimeRange'
import { useChartQuery } from '~/components/core/chart/useChartQuery'
import {
  type ChartTimeRangeValue,
  getChartTimeRangeFromData,
} from '~/components/core/chart/utils/getChartTimeRangeFromData'
import { LiveIndicator } from '~/components/LiveIndicator'
import { CustomLink } from '~/components/link/CustomLink'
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
import {
  AWAITING_DATA,
  BN254_ADVISORY,
  BN254_ADVISORY_MILESTONE,
} from '../bn254Advisory'
import {
  BN254_FLOWS_CHARTS_NOTE,
  BN254_FLOWS_DATA_NOTES,
  BN254_FLOWS_LIVE_NOTE,
  BN254_FLOWS_SCOPE,
  BN254_FLOWS_TABLE_NOTE,
  getFreshnessNote,
  getLiveFreshnessNote,
  NET_FLOW_DESCRIPTION,
} from '../bn254FlowsCopy'
import { formatCount, formatUsd } from '../formatFigures'
import { addLiveHours, addLiveValue, followHourlyData } from '../liveCharts'
import { useLiveBn254Tracker } from '../useLiveBn254Tracker'
import { Bn254LiveStatus } from './Bn254LiveStatus'
import { Bn254FiguresSource, Bn254Number } from './Bn254Number'
import { Bn254ProtocolsTable, NetFlow } from './Bn254ProtocolsTable'
import { Bn254RecentFlows } from './Bn254RecentFlows'
import { Bn254WarningCard } from './Bn254WarningCard'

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
        <Bn254AdvisoryCard />
        <PrimaryCard className="flex flex-col gap-3">
          <Bn254LiveStatus live={live} />
          <Bn254FlowsStats
            tracker={shown}
            isLive={live.tracker !== undefined}
            freshnessNote={
              live.tracker
                ? getLiveFreshnessNote(live.tracker)
                : getFreshnessNote(hourly)
            }
          />
        </PrimaryCard>
        <Bn254FlowsCharts
          tracker={tracker}
          defaultRange={defaultRange}
          live={live.tracker}
          shown={shown}
        />
        <Bn254RecentFlows live={live} />
        <PrimaryCard>
          <h2 className={cn(SECTION_HEADING, 'mb-1')}>Protocols</h2>
          <p className="mb-2 text-paragraph-15 text-secondary">
            {BN254_FLOWS_SCOPE} {BN254_FLOWS_TABLE_NOTE}
          </p>
          <Bn254ProtocolsTable
            protocols={shown.protocols}
            hourlyProtocolIds={live.tracker?.hourlyProtocolIds}
          />
        </PrimaryCard>
        <PrimaryCard className="flex flex-col gap-3">
          <h2 className={SECTION_HEADING}>{BN254_FLOWS_DATA_NOTES.heading}</h2>
          {[
            ...BN254_FLOWS_DATA_NOTES.paragraphs,
            BN254_FLOWS_LIVE_NOTE,
            BN254_FLOWS_CHARTS_NOTE,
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

/** The status signal the tracker follows, so it leads the section. */
export function Bn254AdvisoryCard() {
  return (
    <Bn254WarningCard dateMode="datetime">
      <p className="text-paragraph-15">
        {BN254_ADVISORY.summary}{' '}
        <CustomLink href={BN254_ADVISORY.url}>Read the advisory</CustomLink>
      </p>
    </Bn254WarningCard>
  )
}

function Bn254FlowsStats({
  tracker,
  isLive,
  freshnessNote,
}: {
  tracker: Bn254Tracker
  /** Hourly figures have a time of their own, in the note below. */
  isLive: boolean
  freshnessNote: string
}) {
  const { valueSecured, flows } = tracker.totals
  return (
    <div className="flex flex-col gap-3">
      {/* The row gap repeats at md, where ChartStats sets its own gap. */}
      <ChartStats className="gap-y-6 max-md:grid-cols-2 max-md:gap-x-3 md:gap-y-6 lg:gap-y-4">
        <StatTile
          label={
            isLive ? (
              <StatLabel suffix="now">Value secured</StatLabel>
            ) : (
              <StatLabel suffix="secured">Value</StatLabel>
            )
          }
          tooltip="Value held by the protocols below, in USD."
        >
          {valueSecured !== undefined && (
            <Figure>
              <Bn254Number value={valueSecured} format={formatUsd} />
            </Figure>
          )}
        </StatTile>
        <StatTile
          label={<StatLabel suffix="since advisory">Net flow</StatLabel>}
          tooltip={NET_FLOW_DESCRIPTION}
        >
          {flows ? (
            <Figure>
              <NetFlow flows={flows} />
            </Figure>
          ) : (
            AWAITING_DATA
          )}
        </StatTile>
        <StatTile
          label={<StatLabel suffix="since advisory">Withdrawn</StatLabel>}
          tooltip="Since the advisory, for the tokens we index in each protocol."
        >
          {flows ? (
            <Figure count={flows.withdrawalsCount} unit="withdrawals">
              <Bn254Number value={flows.withdrawalsUsd} format={formatUsd} />
            </Figure>
          ) : (
            AWAITING_DATA
          )}
        </StatTile>
        <StatTile
          label={<StatLabel suffix="since advisory">Deposited</StatLabel>}
          tooltip="Since the advisory, for the tokens we index in each protocol."
        >
          {flows ? (
            <Figure count={flows.depositsCount} unit="deposits">
              <Bn254Number value={flows.depositsUsd} format={formatUsd} />
            </Figure>
          ) : (
            AWAITING_DATA
          )}
        </StatTile>
      </ChartStats>
      <p className="text-pretty text-secondary text-xs">{freshnessNote}</p>
    </div>
  )
}

/**
 * A stat with its label on top at every width: two figures don't fit a row.
 * Labels keep the tile's top edge and figures its bottom edge, so a label
 * that wraps on a phone leaves its row level.
 */
function StatTile(props: ComponentProps<typeof ChartStatsItem>) {
  return (
    <ChartStatsItem
      className="max-md:flex-col max-md:items-start max-md:justify-between max-md:gap-2 md:justify-start md:gap-1"
      {...props}
    />
  )
}

/** Half a phone's width has no room for the suffix beside the label. */
function StatLabel({ children, suffix }: { children: string; suffix: string }) {
  return (
    <>
      {children}
      <span className="max-sm:mt-0.5 max-sm:block"> {suffix}</span>
    </>
  )
}

/** A headline figure, the largest type on the page, over its count. */
function Figure({
  children,
  count,
  unit,
}: {
  children: ReactNode
  count?: number
  unit?: string
}) {
  return (
    <span className="flex flex-col gap-1.5">
      <span className="font-semibold text-heading-24 tabular-nums leading-none tracking-[-0.025em] md:text-heading-28 md:leading-none">
        {children}
      </span>
      {count !== undefined && (
        <span className="font-medium text-label-value-14 text-secondary">
          <Bn254Number value={count} format={formatCount} /> {unit}
        </span>
      )}
    </span>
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
      {/* One range drives both charts, so it leads the pair. */}
      <ChartControlsWrapper className="mb-4 justify-end max-lg:hidden">
        {rangeControls}
      </ChartControlsWrapper>
      <div className="grid grid-cols-2 gap-4 max-lg:hidden">
        <PrimaryCard>{tvsChart()}</PrimaryCard>
        <PrimaryCard>{flowsChart()}</PrimaryCard>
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
