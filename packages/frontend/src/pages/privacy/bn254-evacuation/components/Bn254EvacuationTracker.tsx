import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import { useMemo, useState } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import { ChartControlsWrapper } from '~/components/core/chart/ChartControlsWrapper'
import { ChartStats, ChartStatsItem } from '~/components/core/chart/ChartStats'
import { ChartTimeRange } from '~/components/core/chart/ChartTimeRange'
import { useChartQuery } from '~/components/core/chart/useChartQuery'
import { getChartTimeRangeFromData } from '~/components/core/chart/utils/getChartTimeRangeFromData'
import { CustomLink } from '~/components/link/CustomLink'
import { PercentChange } from '~/components/PercentChange'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { ChartTabs } from '~/pages/layer2s/summary/components/ChartTabs'
import type { Bn254Evacuation } from '~/server/features/privacy/bn254-evacuation/getBn254Evacuation'
import { useTRPC } from '~/trpc/React'
import { formatTimestamp } from '~/utils/dates'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { type ChartRange, rangeToResolution } from '~/utils/range/range'
import { PrivacyFlowChart } from '../../project/components/PrivacyFlowChart'
import { PrivacyFlowsChartRangeControls } from '../../project/components/PrivacyFlowsChartRangeControls'
import { PrivacyTvlBreakdownChart } from '../../summary/components/PrivacyTvlBreakdownChart'
import {
  AWAITING_DATA,
  BN254_ADVISORY,
  BN254_ADVISORY_MILESTONE,
  reachesPastAdvisory,
} from '../bn254Advisory'
import {
  getBn254EvacuationCopy,
  getFreshnessNote,
} from '../bn254EvacuationCopy'
import { Bn254PoolsTable, formatSignedCurrency } from './Bn254PoolsTable'

export interface Bn254EvacuationTrackerProps {
  evacuation: Bn254Evacuation
  defaultRange: ChartRange
}

const MILESTONES = [BN254_ADVISORY_MILESTONE]

/**
 * The whole tracker: the advisory, headline figures, charts, the per-pool
 * table and how to read them. Self-contained, so any page can embed it with
 * the props from `getBn254EvacuationTrackerProps` inside a HydrationBoundary.
 */
export function Bn254EvacuationTracker({
  evacuation,
  defaultRange,
}: Bn254EvacuationTrackerProps) {
  const copy = getBn254EvacuationCopy(evacuation.pools)
  return (
    <div className="flex flex-col gap-4 max-md:gap-0 max-md:divide-y max-md:divide-divider">
      <Bn254AdvisoryCard />
      <PrimaryCard>
        <Bn254EvacuationStats evacuation={evacuation} />
      </PrimaryCard>
      <Bn254EvacuationCharts
        evacuation={evacuation}
        defaultRange={defaultRange}
      />
      <PrimaryCard>
        <h2 className="mb-1 font-bold text-heading-20">Pools</h2>
        <p className="mb-2 text-paragraph-15 text-secondary">{copy.scope}</p>
        <Bn254PoolsTable
          pools={evacuation.pools}
          tvsPending={!reachesPastAdvisory(evacuation.tvsLatestTimestamp)}
        />
      </PrimaryCard>
      <PrimaryCard className="flex flex-col gap-3">
        <h2 className="font-bold text-heading-20">{copy.exitWindowHeading}</h2>
        {copy.exitWindow.map((paragraph) => (
          <p key={paragraph} className="text-paragraph-15">
            {paragraph}
          </p>
        ))}
        <h2 className="mt-2 font-bold text-heading-20">{copy.dataHeading}</h2>
        {copy.data.map((paragraph) => (
          <p key={paragraph} className="text-paragraph-15">
            {paragraph}
          </p>
        ))}
      </PrimaryCard>
    </div>
  )
}

/** The status signal the tracker follows, so it leads the section. */
export function Bn254AdvisoryCard() {
  return (
    <PrimaryCard className="flex flex-col gap-1">
      <span className="font-medium text-2xs text-brand-deep uppercase">
        BN254 advisory{DOT_SEPARATOR}
        {formatTimestamp(BN254_ADVISORY.timestamp, { mode: 'datetime' })}
      </span>
      <p className="text-paragraph-15">
        {BN254_ADVISORY.summary}{' '}
        <CustomLink href={BN254_ADVISORY.url}>Read the advisory</CustomLink>
      </p>
    </PrimaryCard>
  )
}

function Bn254EvacuationStats({ evacuation }: { evacuation: Bn254Evacuation }) {
  const { valueSecured, tvs, flows } = evacuation.totals
  const tvsPending = !reachesPastAdvisory(evacuation.tvsLatestTimestamp)
  const flowsPending = flows && !reachesPastAdvisory(flows.indexedUntil)
  return (
    <div className="flex flex-col gap-3">
      <ChartStats className="lg:grid-cols-4">
        <ChartStatsItem
          label="Value secured now"
          tooltip="Value held by the pools below, in USD."
        >
          {valueSecured !== undefined && formatCurrency(valueSecured, 'usd')}
        </ChartStatsItem>
        <ChartStatsItem
          label="Change since advisory"
          tooltip="Against the last data point before the advisory. In USD, so it includes price moves. Green marks a fall, red a rise."
        >
          {tvs ? (
            <>
              {formatSignedCurrency(tvs.current - tvs.atAdvisory)}
              {tvs.atAdvisory > 0 && (
                <PercentChange
                  value={tvs.current / tvs.atAdvisory - 1}
                  className="ml-1.5 font-medium"
                  lowerIsBetter
                />
              )}
            </>
          ) : (
            tvsPending && AWAITING_DATA
          )}
        </ChartStatsItem>
        <ChartStatsItem
          label="Withdrawn since advisory"
          tooltip="For the tokens we index in each pool."
        >
          {flows &&
            (flowsPending ? (
              AWAITING_DATA
            ) : (
              <>
                {formatCurrency(flows.withdrawalsUsd, 'usd')}
                <FlowCount count={flows.withdrawalsCount} noun="withdrawals" />
              </>
            ))}
        </ChartStatsItem>
        <ChartStatsItem
          label="Deposited since advisory"
          tooltip="For the tokens we index in each pool."
        >
          {flows &&
            (flowsPending ? (
              AWAITING_DATA
            ) : (
              <>
                {formatCurrency(flows.depositsUsd, 'usd')}
                <FlowCount count={flows.depositsCount} noun="deposits" />
              </>
            ))}
        </ChartStatsItem>
      </ChartStats>
      <p className="text-secondary text-xs">{getFreshnessNote(evacuation)}</p>
    </div>
  )
}

function FlowCount({ count, noun }: { count: number; noun: string }) {
  return (
    <span className="ml-1.5 font-medium text-secondary text-sm max-md:ml-0 max-md:block max-md:text-right">
      {formatInteger(count)} {noun}
    </span>
  )
}

function Bn254EvacuationCharts({
  evacuation,
  defaultRange,
}: Bn254EvacuationTrackerProps) {
  const trpc = useTRPC()
  const [range, setRange] = useState<ChartRange>(defaultRange)

  // Largest first, as in the table: the legend and the stack follow this order.
  const projects = useMemo(
    () =>
      evacuation.pools.map((p) => ({ id: p.id, name: p.name, hasTvl: true })),
    [evacuation.pools],
  )
  // Sorted like the server's prefetch, so the query keys match.
  const projectIds = useMemo(
    () => evacuation.pools.map((p) => p.id).sort(),
    [evacuation.pools],
  )
  const flowProjectIds = useMemo(
    () =>
      evacuation.pools
        .filter((p) => p.flows !== undefined)
        .map((p) => p.id)
        .sort(),
    [evacuation.pools],
  )

  const tvs = useChartQuery(trpc.tvs.chartByProjects, {
    projectIds,
    range,
  })
  const flows = useChartQuery(trpc.privacy.flowsChart, {
    projectIds: flowProjectIds,
    range,
  })
  const tvsResolution = rangeToResolution(tvs.shownInput.range)
  const flowsResolution = rangeToResolution(flows.shownInput.range)

  const tvsTimeRange = useMemo(
    () =>
      getChartTimeRangeFromData(
        tvs.data?.chart.map(([timestamp]) => ({ timestamp })),
      ),
    [tvs.data],
  )
  const flowsTimeRange = useMemo(
    () =>
      getChartTimeRangeFromData(
        flows.data?.chart.map(([timestamp]) => ({ timestamp })),
        { bucket: flowsResolution },
      ),
    [flows.data, flowsResolution],
  )

  const tvsChart = (
    <div className="flex flex-col gap-4">
      <ChartCardHeader
        title="Value secured"
        meta={
          <ChartTimeRange
            isPlaceholderData={tvs.isPlaceholderData}
            timeRange={tvsTimeRange}
          />
        }
      />
      <PrivacyTvlBreakdownChart
        data={tvs.data?.chart}
        projects={projects}
        syncedUntil={tvs.data?.syncedUntil}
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
        meta={
          <ChartTimeRange
            isPlaceholderData={flows.isPlaceholderData}
            timeRange={flowsTimeRange}
          />
        }
      />
      <PrivacyFlowChart
        data={flows.data?.chart}
        syncedUntil={flows.data?.syncedUntil}
        isLoading={flows.isLoading}
        isPlaceholderData={flows.isPlaceholderData}
        metric="value"
        resolution={flowsResolution}
        milestones={MILESTONES}
      />
    </div>
  )

  return (
    <div>
      {/* One range drives both charts, so it leads them. */}
      <ChartControlsWrapper className="mb-4 justify-end max-md:mt-3 max-md:px-4">
        <PrivacyFlowsChartRangeControls range={range} setRange={setRange} />
      </ChartControlsWrapper>
      <div className="grid grid-cols-2 gap-4 max-lg:hidden">
        <PrimaryCard>{tvsChart}</PrimaryCard>
        <PrimaryCard>{flowsChart}</PrimaryCard>
      </div>
      <ChartTabs className="lg:hidden" charts={[tvsChart, flowsChart]} />
    </div>
  )
}
