import type { Milestone } from '@l2beat/config'
import { formatNumberWithCommas, formatSeconds } from '@l2beat/shared-pure'
import { useMemo, useState } from 'react'
import type { ChartProject } from '~/components/core/chart/ChartContext'
import { ChartControlsWrapper } from '~/components/core/chart/ChartControlsWrapper'
import { ChartStats, ChartStatsItem } from '~/components/core/chart/ChartStats'
import { ProjectChartTimeRange } from '~/components/core/chart/ChartTimeRange'
import { useChartQuery } from '~/components/core/chart/useChartQuery'
import { getChartTimeRangeFromData } from '~/components/core/chart/utils/getChartTimeRangeFromData'
import { PrivacyApprovedListChart } from '~/pages/privacy/project/components/PrivacyApprovedListChart'
import { PrivacyApprovedListRemovals } from '~/pages/privacy/project/components/PrivacyApprovedListRemovals'
import { PrivacyFlowsChartRangeControls } from '~/pages/privacy/project/components/PrivacyFlowsChartRangeControls'
import type { PrivacyApprovedListStats } from '~/server/features/privacy/approved-list/calculateApprovedList'
import { useTRPC } from '~/trpc/React'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { type ChartRange, rangeToResolution } from '~/utils/range/range'
import { ProjectSection } from '../ProjectSection'
import { APPROVED_LIST_COPY } from '../sectionCopy'
import type { ProjectSectionProps } from '../types'

export interface PrivacyApprovedListSectionProps extends ProjectSectionProps {
  defaultRange: ChartRange
  project: ChartProject
  milestones: Milestone[]
}

const copy = APPROVED_LIST_COPY

export function PrivacyApprovedListSection({
  defaultRange,
  project,
  milestones,
  ...projectSectionProps
}: PrivacyApprovedListSectionProps) {
  const trpc = useTRPC()
  const [range, setRange] = useState<ChartRange>(defaultRange)
  const { data, isLoading, isPlaceholderData, shownInput } = useChartQuery(
    trpc.privacy.approvedList,
    { projectId: project.id, range },
  )
  const resolution = rangeToResolution(shownInput.range)
  const timeRange = useMemo(
    () =>
      getChartTimeRangeFromData(
        data?.chart.map(([timestamp]) => ({ timestamp })),
        { bucket: resolution },
      ),
    [data, resolution],
  )
  const stats = data?.stats
  const warnings = stats ? getWarnings(stats) : []

  return (
    <ProjectSection {...projectSectionProps}>
      <p className="mb-4 text-paragraph-15 md:text-paragraph-16">
        {copy.description}
      </p>
      {data !== undefined && stats === undefined ? (
        <div className="rounded bg-surface-secondary px-4 py-3 text-paragraph-15 text-secondary">
          {copy.indexingNote}
        </div>
      ) : (
        <>
          {warnings.map((warning) => (
            <div
              key={warning}
              className="mb-4 rounded bg-surface-secondary px-4 py-3 font-medium text-negative text-paragraph-15"
            >
              {warning}
            </div>
          ))}
          <PrivacyApprovedListStatsRow stats={stats} isLoading={isLoading} />

          <h3 className="mt-8 mb-2 font-bold text-heading-20">
            {copy.chartTitle}
          </h3>
          <p className="mb-4 text-paragraph-15 text-secondary">
            {copy.chartDescription}
          </p>
          <ChartControlsWrapper className="mb-4">
            <ProjectChartTimeRange
              isPlaceholderData={isPlaceholderData}
              timeRange={timeRange}
            />
            <PrivacyFlowsChartRangeControls range={range} setRange={setRange} />
          </ChartControlsWrapper>
          <PrivacyApprovedListChart
            data={data?.chart}
            isLoading={isLoading}
            isPlaceholderData={isPlaceholderData}
            resolution={resolution}
            project={project}
            milestones={milestones}
          />

          <h3 className="mt-8 mb-2 font-bold text-heading-20">
            {copy.removalsTitle}
          </h3>
          <p className="mb-4 text-paragraph-15 text-secondary">
            {copy.removalsDescription}
          </p>
          {data !== undefined && data.removals.length === 0 ? (
            <p className="text-paragraph-15">{copy.noRemovals}</p>
          ) : (
            <PrivacyApprovedListRemovals removals={data?.removals ?? []} />
          )}

          <p className="mt-4 text-paragraph-14 text-secondary">
            {copy.sourceNote}
            {data?.syncedUntil !== undefined && (
              <>
                {' '}
                Read up to{' '}
                {formatTimestamp(data.syncedUntil, { mode: 'datetime' })}.
              </>
            )}
          </p>
        </>
      )}
    </ProjectSection>
  )
}

function PrivacyApprovedListStatsRow({
  stats,
  isLoading,
}: {
  stats: PrivacyApprovedListStats | undefined
  isLoading: boolean
}) {
  const compared = stats?.compared
  return (
    <ChartStats className="lg:grid-cols-3">
      <ChartStatsItem
        label={copy.stats.removed.label}
        tooltip={copy.stats.removed.tooltip}
        isLoading={isLoading}
      >
        {stats && (
          <StatValue>
            {formatNumberWithCommas(stats.removed)}
            <StatNote>
              in {formatNumberWithCommas(stats.removalUpdates)} of{' '}
              {formatNumberWithCommas(stats.updates)} updates
            </StatNote>
            {stats.stillOff > 0 && (
              <StatNote className="font-medium text-negative">
                {formatNumberWithCommas(stats.stillOff)} still off
              </StatNote>
            )}
          </StatValue>
        )}
      </ChartStatsItem>
      <ChartStatsItem
        label={copy.stats.longestOff.label}
        tooltip={copy.stats.longestOff.tooltip}
        isLoading={isLoading}
      >
        {stats &&
          (stats.longestOffSeconds === undefined
            ? '—'
            : formatSeconds(stats.longestOffSeconds))}
      </ChartStatsItem>
      <ChartStatsItem
        label={copy.stats.decoys.label}
        tooltip={copy.stats.decoys.tooltip}
        isLoading={isLoading}
      >
        {compared && (
          <StatValue>
            {/* Rounded down, as the share is a lower bound. */}
            {compared.decoyShare === undefined
              ? '—'
              : `${Math.floor(compared.decoyShare * 100)}%`}
            <StatNote>
              {formatNumberWithCommas(compared.entries)} entries,{' '}
              {formatNumberWithCommas(compared.deposits)} deposits
            </StatNote>
          </StatValue>
        )}
      </ChartStatsItem>
      <ChartStatsItem
        label={copy.stats.singleDeposit.label}
        tooltip={copy.stats.singleDeposit.tooltip}
        isLoading={isLoading}
      >
        {compared && `${Math.round(compared.singleDepositShare * 100)}%`}
      </ChartStatsItem>
      <ChartStatsItem
        label={copy.stats.depositToUpdate.label}
        tooltip={copy.stats.depositToUpdate.tooltip}
        isLoading={isLoading}
      >
        {stats && (
          <StatValue>
            {compared?.medianDepositToUpdateSeconds === undefined
              ? '—'
              : formatSeconds(compared.medianDepositToUpdateSeconds)}
            <StatNote>
              last update{' '}
              {formatTimestamp(stats.lastUpdate, { mode: 'datetime' })}
            </StatNote>
          </StatValue>
        )}
      </ChartStatsItem>
    </ChartStats>
  )
}

/** A value with notes under it. On phones a stat is one row, with the value at its right end. */
function StatValue({ children }: { children: React.ReactNode }) {
  return <span className="block max-md:text-right">{children}</span>
}

function StatNote({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span className={cn('block font-normal text-label-value-13', className)}>
      {children}
    </span>
  )
}

function getWarnings(stats: PrivacyApprovedListStats) {
  const lists = (count: number) =>
    count === 1
      ? '1 published list'
      : `${formatNumberWithCommas(count)} published lists`
  const one = (count: number, singular: string, plural: string) =>
    count === 1 ? singular : plural
  return [
    ...(stats.unavailable > 0
      ? [`${lists(stats.unavailable)} could not be read from IPFS.`]
      : []),
    ...(stats.mismatch > 0
      ? [
          `${lists(stats.mismatch)} ${one(stats.mismatch, 'does', 'do')} not rebuild the root posted with ${one(stats.mismatch, 'it', 'them')}.`,
        ]
      : []),
  ]
}
