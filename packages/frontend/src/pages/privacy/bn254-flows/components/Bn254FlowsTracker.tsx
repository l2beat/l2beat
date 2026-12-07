import { type ComponentProps, useMemo, useRef, useState } from 'react'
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
import { RollingNumber } from '~/components/RollingNumber'
import { useIsClient } from '~/hooks/useIsClient'
import { ChartTabs } from '~/pages/layer2s/summary/components/ChartTabs'
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import type { LiveBn254Response } from '~/server/features/privacy/bn254-flows/getLiveBn254Tracker'
import { useTRPC } from '~/trpc/React'
import { type ChartRange, rangeToResolution } from '~/utils/range/range'
import { PrivacyFlowChart } from '../../project/components/PrivacyFlowChart'
import { PrivacyFlowsChartRangeControls } from '../../project/components/PrivacyFlowsChartRangeControls'
import { PrivacyTvlBreakdownChart } from '../../summary/components/PrivacyTvlBreakdownChart'
import {
  AWAITING_DATA,
  BN254_ADVISORY,
  BN254_ADVISORY_MILESTONE,
} from '../bn254Advisory'
import {
  BN254_FLOWS_DATA_NOTES,
  BN254_FLOWS_LIVE_NOTE,
  BN254_FLOWS_SCOPE,
  getFreshnessNote,
  getLiveFreshnessNote,
  NET_FLOW_DESCRIPTION,
} from '../bn254FlowsCopy'
import { formatCount, formatUsd } from '../formatFigures'
import { addLiveHours, addLiveValue, followHourlyData } from '../liveCharts'
import { useLiveBn254Tracker } from '../useLiveBn254Tracker'
import { Bn254LiveStatus } from './Bn254LiveStatus'
import { Bn254ProtocolsTable, NetFlow } from './Bn254ProtocolsTable'
import { Bn254WarningCard } from './Bn254WarningCard'

export interface Bn254FlowsTrackerProps {
  tracker: Bn254Tracker
  defaultRange: ChartRange
  /** The live figures to start from. Without them they show once polled. */
  initialLive?: LiveBn254Response
}

const MILESTONES = [BN254_ADVISORY_MILESTONE]

/**
 * The whole tracker: the advisory, headline figures, charts, the per-protocol
 * table and how to read them. Self-contained, so any page can embed it with
 * the props from `getBn254FlowsTrackerProps` inside a HydrationBoundary.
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
    <div
      ref={ref}
      className="flex flex-col gap-4 max-md:gap-0 max-md:divide-y max-md:divide-divider"
    >
      <Bn254AdvisoryCard />
      <PrimaryCard className="flex flex-col gap-3">
        <Bn254LiveStatus live={live} />
        <Bn254FlowsStats
          tracker={shown}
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
        hourlyUntil={shown}
      />
      <PrimaryCard>
        <h2 className="mb-1 font-bold text-heading-20">Protocols</h2>
        <p className="mb-2 text-paragraph-15 text-secondary">
          {BN254_FLOWS_SCOPE}
        </p>
        <Bn254ProtocolsTable
          protocols={shown.protocols}
          hourlyProtocolIds={live.tracker?.hourlyProtocolIds}
        />
      </PrimaryCard>
      <PrimaryCard className="flex flex-col gap-3">
        <h2 className="font-bold text-heading-20">
          {BN254_FLOWS_DATA_NOTES.heading}
        </h2>
        {[...BN254_FLOWS_DATA_NOTES.paragraphs, BN254_FLOWS_LIVE_NOTE].map(
          (paragraph) => (
            <p key={paragraph} className="text-paragraph-15">
              {paragraph}
            </p>
          ),
        )}
      </PrimaryCard>
    </div>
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
  freshnessNote,
}: {
  tracker: Bn254Tracker
  freshnessNote: string
}) {
  const { valueSecured, flows } = tracker.totals
  return (
    <div className="flex flex-col gap-3">
      <ChartStats className="max-md:grid-cols-2 max-md:gap-x-3 max-md:gap-y-4">
        <StatTile
          label="Value secured now"
          tooltip="Value held by the protocols below, in USD."
        >
          {valueSecured !== undefined && (
            <RollingNumber value={valueSecured} format={formatUsd} />
          )}
        </StatTile>
        <StatTile
          label={<SinceAdvisory>Net flow</SinceAdvisory>}
          tooltip={NET_FLOW_DESCRIPTION}
        >
          {flows ? <NetFlow flows={flows} /> : AWAITING_DATA}
        </StatTile>
        <StatTile
          label={<SinceAdvisory>Withdrawn</SinceAdvisory>}
          tooltip="Since the advisory, for the tokens we index in each protocol."
        >
          {flows ? (
            <Figure
              usd={flows.withdrawalsUsd}
              count={flows.withdrawalsCount}
              unit="withdrawals"
            />
          ) : (
            AWAITING_DATA
          )}
        </StatTile>
        <StatTile
          label={<SinceAdvisory>Deposited</SinceAdvisory>}
          tooltip="Since the advisory, for the tokens we index in each protocol."
        >
          {flows ? (
            <Figure
              usd={flows.depositsUsd}
              count={flows.depositsCount}
              unit="deposits"
            />
          ) : (
            AWAITING_DATA
          )}
        </StatTile>
      </ChartStats>
      <p className="text-secondary text-xs">{freshnessNote}</p>
    </div>
  )
}

/** A stat with its label on top at every width: two figures don't fit a row. */
function StatTile(props: ComponentProps<typeof ChartStatsItem>) {
  return (
    <ChartStatsItem
      className="max-md:flex-col max-md:items-start max-md:justify-start max-md:gap-1"
      {...props}
    />
  )
}

/** Half a phone's width has no room for the suffix; the tooltip has it too. */
function SinceAdvisory({ children }: { children: string }) {
  return (
    <>
      {children}
      <span className="max-sm:hidden"> since advisory</span>
    </>
  )
}

function Figure({
  usd,
  count,
  unit,
}: {
  usd: number
  count: number
  unit: string
}) {
  return (
    <span className="flex flex-col md:flex-row md:flex-wrap md:items-baseline md:gap-x-1.5">
      <RollingNumber value={usd} format={formatUsd} />
      <span className="font-medium text-secondary text-sm">
        <RollingNumber value={count} format={formatCount} /> {unit}
      </span>
    </span>
  )
}

function Bn254FlowsCharts({
  tracker,
  defaultRange,
  live,
  hourlyUntil,
}: {
  tracker: Bn254Tracker
  defaultRange: ChartRange
  live: LiveBn254Tracker | undefined
  /** Where the hourly data ends now: the charts follow it on an open page. */
  hourlyUntil: Pick<Bn254Tracker, 'tvsTimestamp' | 'flowsUntil'>
}) {
  const trpc = useTRPC()
  const isClient = useIsClient()
  const [pickedRange, setRange] = useState<ChartRange>(defaultRange)
  // The first render needs the range the server prefetched.
  const follow = (until: number | undefined) =>
    isClient ? followHourlyData(pickedRange, until) : pickedRange
  const range = follow(hourlyUntil.tvsTimestamp)
  const flowsRange = follow(hourlyUntil.flowsUntil)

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

  const tvsChart = (
    <div className="flex flex-col gap-4">
      <ChartCardHeader
        title="Value secured"
        accessory={tvsData !== tvs.data && <LiveLabel />}
        meta={
          <ChartTimeRange
            isPlaceholderData={tvs.isPlaceholderData}
            timeRange={tvsTimeRange}
          />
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
  const flowsChart = (
    <div className="flex flex-col gap-4">
      <ChartCardHeader
        title="Deposits and withdrawals"
        accessory={flowsData !== flows.data && <LiveLabel />}
        meta={
          <ChartTimeRange
            isPlaceholderData={flows.isPlaceholderData}
            timeRange={flowsTimeRange}
          />
        }
      />
      <PrivacyFlowChart
        data={flowsData?.chart}
        syncedUntil={flowsData?.syncedUntil}
        isLoading={flows.isLoading}
        isPlaceholderData={flows.isPlaceholderData}
        metric="value"
        resolution={flowsResolution}
        countedTo={flowsData?.countedTo}
        milestones={MILESTONES}
      />
    </div>
  )

  return (
    <div>
      {/* One range drives both charts, so it leads them. */}
      <ChartControlsWrapper className="mb-4 justify-end max-md:mt-3 max-md:px-4">
        <PrivacyFlowsChartRangeControls
          range={range}
          setRange={setRange}
          with24h
        />
      </ChartControlsWrapper>
      <div className="grid grid-cols-2 gap-4 max-lg:hidden">
        <PrimaryCard>{tvsChart}</PrimaryCard>
        <PrimaryCard>{flowsChart}</PrimaryCard>
      </div>
      <ChartTabs className="lg:hidden" charts={[tvsChart, flowsChart]} />
    </div>
  )
}

/** On a chart that ends at the newest block. */
function LiveLabel() {
  return (
    <span className="flex items-center gap-2 font-medium text-label-value-14">
      <LiveIndicator className="shrink-0" />
      Live
    </span>
  )
}
