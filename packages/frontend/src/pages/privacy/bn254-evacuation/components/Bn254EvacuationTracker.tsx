import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import { type ComponentProps, type ReactNode, useMemo, useState } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import { ChartControlsWrapper } from '~/components/core/chart/ChartControlsWrapper'
import { ChartStats, ChartStatsItem } from '~/components/core/chart/ChartStats'
import { ChartTimeRange } from '~/components/core/chart/ChartTimeRange'
import { useChartQuery } from '~/components/core/chart/useChartQuery'
import { getChartTimeRangeFromData } from '~/components/core/chart/utils/getChartTimeRangeFromData'
import { CustomLink } from '~/components/link/CustomLink'
import { PercentChange } from '~/components/PercentChange'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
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
  BN254_EVACUATION_DATA_NOTES,
  BN254_EVACUATION_SCOPE,
  getFreshnessNote,
} from '../bn254EvacuationCopy'
import {
  Bn254ProtocolsTable,
  formatSignedCurrency,
} from './Bn254ProtocolsTable'

export interface Bn254EvacuationTrackerProps {
  evacuation: Bn254Evacuation
  defaultRange: ChartRange
}

const MILESTONES = [BN254_ADVISORY_MILESTONE]

/**
 * The whole tracker: the advisory, headline figures, charts, the per-protocol
 * table and how to read them. Self-contained, so any page can embed it with
 * the props from `getBn254EvacuationTrackerProps` inside a HydrationBoundary.
 */
export function Bn254EvacuationTracker({
  evacuation,
  defaultRange,
}: Bn254EvacuationTrackerProps) {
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
        <h2 className="mb-1 font-bold text-heading-20">Protocols</h2>
        <p className="mb-2 text-paragraph-15 text-secondary">
          {BN254_EVACUATION_SCOPE}
        </p>
        <Bn254ProtocolsTable
          protocols={evacuation.protocols}
          tvsPending={!reachesPastAdvisory(evacuation.tvsLatestTimestamp)}
        />
      </PrimaryCard>
      <PrimaryCard className="flex flex-col gap-3">
        <h2 className="font-bold text-heading-20">
          {BN254_EVACUATION_DATA_NOTES.heading}
        </h2>
        {BN254_EVACUATION_DATA_NOTES.paragraphs.map((paragraph) => (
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
    <PrimaryCard className="flex gap-3 bg-[color-mix(in_srgb,var(--surface-warning)_22%,var(--surface-primary))]">
      <RoundedWarningIcon sentiment="warning" className="size-6 shrink-0" />
      <div className="flex flex-col gap-1">
        <span className="font-medium text-2xs text-warning uppercase leading-6">
          BN254 advisory{DOT_SEPARATOR}
          {formatTimestamp(BN254_ADVISORY.timestamp, { mode: 'datetime' })}
        </span>
        <p className="text-paragraph-15">
          {BN254_ADVISORY.summary}{' '}
          <CustomLink href={BN254_ADVISORY.url}>Read the advisory</CustomLink>
        </p>
      </div>
    </PrimaryCard>
  )
}

function Bn254EvacuationStats({ evacuation }: { evacuation: Bn254Evacuation }) {
  const { valueSecured, tvs, flows } = evacuation.totals
  const tvsPending = !reachesPastAdvisory(evacuation.tvsLatestTimestamp)
  const flowsPending = flows && !reachesPastAdvisory(flows.indexedUntil)
  return (
    <div className="flex flex-col gap-3">
      <ChartStats className="max-md:grid-cols-2 max-md:gap-x-3 max-md:gap-y-4">
        <StatTile
          label="Value secured now"
          tooltip="Value held by the protocols below, in USD."
        >
          {valueSecured !== undefined && formatCurrency(valueSecured, 'usd')}
        </StatTile>
        <StatTile
          label={<SinceAdvisory>Change</SinceAdvisory>}
          tooltip="Since the last data point before the advisory. In USD, so it includes price moves. Green marks a fall, red a rise."
        >
          {tvs ? (
            <Figure
              value={formatSignedCurrency(tvs.current - tvs.atAdvisory)}
              detail={
                tvs.atAdvisory > 0 && (
                  <PercentChange
                    value={tvs.current / tvs.atAdvisory - 1}
                    className="min-w-0 font-medium text-sm"
                    lowerIsBetter
                  />
                )
              }
            />
          ) : (
            tvsPending && AWAITING_DATA
          )}
        </StatTile>
        <StatTile
          label={<SinceAdvisory>Withdrawn</SinceAdvisory>}
          tooltip="Since the advisory, for the tokens we index in each protocol."
        >
          {flows &&
            (flowsPending ? (
              AWAITING_DATA
            ) : (
              <Figure
                value={formatCurrency(flows.withdrawalsUsd, 'usd')}
                detail={`${formatInteger(flows.withdrawalsCount)} withdrawals`}
              />
            ))}
        </StatTile>
        <StatTile
          label={<SinceAdvisory>Deposited</SinceAdvisory>}
          tooltip="Since the advisory, for the tokens we index in each protocol."
        >
          {flows &&
            (flowsPending ? (
              AWAITING_DATA
            ) : (
              <Figure
                value={formatCurrency(flows.depositsUsd, 'usd')}
                detail={`${formatInteger(flows.depositsCount)} deposits`}
              />
            ))}
        </StatTile>
      </ChartStats>
      <p className="text-secondary text-xs">{getFreshnessNote(evacuation)}</p>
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

function Figure({ value, detail }: { value: string; detail: ReactNode }) {
  return (
    <span className="flex flex-col md:flex-row md:flex-wrap md:items-baseline md:gap-x-1.5">
      {value}
      <span className="font-medium text-secondary text-sm">{detail}</span>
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
      evacuation.protocols.map((p) => ({
        id: p.id,
        name: p.name,
        hasTvl: true,
      })),
    [evacuation.protocols],
  )
  // Sorted like the server's prefetch, so the query keys match.
  const projectIds = useMemo(
    () => evacuation.protocols.map((p) => p.id).sort(),
    [evacuation.protocols],
  )
  const flowProjectIds = useMemo(
    () =>
      evacuation.protocols
        .filter((p) => p.flows !== undefined)
        .map((p) => p.id)
        .sort(),
    [evacuation.protocols],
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
