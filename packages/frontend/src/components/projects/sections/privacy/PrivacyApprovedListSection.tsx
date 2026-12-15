import type { Milestone, ProjectPrivacyApprovedList } from '@l2beat/config'
import { formatNumberWithCommas, formatSeconds } from '@l2beat/shared-pure'
import { useMemo, useState } from 'react'
import type { ChartProject } from '~/components/core/chart/ChartContext'
import { ChartControlsWrapper } from '~/components/core/chart/ChartControlsWrapper'
import { ChartStats, ChartStatsItem } from '~/components/core/chart/ChartStats'
import { ProjectChartTimeRange } from '~/components/core/chart/ChartTimeRange'
import { useChartQuery } from '~/components/core/chart/useChartQuery'
import { getChartTimeRangeFromData } from '~/components/core/chart/utils/getChartTimeRangeFromData'
import { WarningBar } from '~/components/WarningBar'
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

type Extractor = ProjectPrivacyApprovedList['extractor']

export interface PrivacyApprovedListSectionProps extends ProjectSectionProps {
  /** The kind of list, which decides the text and the stats shown. */
  extractor: Extractor
  defaultRange: ChartRange
  project: ChartProject
  milestones: Milestone[]
}

export function PrivacyApprovedListSection({
  extractor,
  defaultRange,
  project,
  milestones,
  ...projectSectionProps
}: PrivacyApprovedListSectionProps) {
  const copy = APPROVED_LIST_COPY[extractor]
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
      {copy.description.map((paragraph) => (
        <p
          key={paragraph}
          className="mb-4 text-paragraph-15 md:text-paragraph-16"
        >
          {paragraph}
        </p>
      ))}
      {data !== undefined && stats === undefined ? (
        <div className="rounded bg-surface-secondary px-4 py-3 text-paragraph-15 text-secondary">
          {copy.indexingNote}
        </div>
      ) : (
        <>
          {warnings.map((warning) => (
            <WarningBar
              key={warning}
              color="red"
              text={warning}
              ignoreMarkdown
              className="mb-4"
            />
          ))}
          <PrivacyApprovedListStatsRow
            extractor={extractor}
            stats={stats}
            isLoading={isLoading}
          />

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
            <div className="rounded bg-surface-secondary px-4 py-3 text-paragraph-15 text-secondary">
              {copy.noRemovals}
            </div>
          ) : (
            <PrivacyApprovedListRemovals removals={data?.removals ?? []} />
          )}

          <p className="mt-4 text-paragraph-14 text-secondary">
            {copy.sourceNote}
            {stats !== undefined && (
              <>
                {' '}
                Last list posted{' '}
                {formatTimestamp(stats.lastUpdate, { mode: 'datetime' })}.
              </>
            )}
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
  extractor,
  stats,
  isLoading,
}: {
  extractor: Extractor
  stats: PrivacyApprovedListStats | undefined
  isLoading: boolean
}) {
  const copy = APPROVED_LIST_COPY[extractor]
  const compared = stats?.compared
  return (
    <ChartStats className="max-md:gap-y-4 lg:grid-cols-2">
      <ChartStatsItem
        className={STACKED_ITEM}
        label={copy.stats.removed.label}
        tooltip={copy.stats.removed.tooltip}
        isLoading={isLoading}
      >
        {stats && (
          <>
            {formatNumberWithCommas(stats.removed)}
            <StatNote>
              <span
                className={cn(
                  stats.stillOff > 0 && 'font-medium text-negative',
                )}
              >
                {formatNumberWithCommas(stats.stillOff)} still off
              </span>{' '}
              · in {formatNumberWithCommas(stats.removalUpdates)} of{' '}
              {formatNumberWithCommas(stats.updates)} updates
            </StatNote>
          </>
        )}
      </ChartStatsItem>
      {copy.stats.notApproved && (
        <ChartStatsItem
          className={STACKED_ITEM}
          label={copy.stats.notApproved.label}
          tooltip={copy.stats.notApproved.tooltip}
          isLoading={isLoading}
        >
          {compared && (
            <>
              {formatNumberWithCommas(compared.notApproved)}
              <StatNote>
                of {formatNumberWithCommas(compared.deposits)} deposits
              </StatNote>
            </>
          )}
        </ChartStatsItem>
      )}
      {copy.stats.decoys && (
        <ChartStatsItem
          className={STACKED_ITEM}
          label={copy.stats.decoys.label}
          tooltip={copy.stats.decoys.tooltip}
          isLoading={isLoading}
        >
          {compared && (
            <>
              {/* Rounded down, as the share is a lower bound. */}
              {compared.decoyShare === undefined
                ? '—'
                : `${Math.floor(compared.decoyShare * 100)}%`}
              <StatNote>
                {formatNumberWithCommas(compared.entries)} entries,{' '}
                {formatNumberWithCommas(compared.deposits)} deposits
              </StatNote>
            </>
          )}
        </ChartStatsItem>
      )}
      {copy.stats.singleDeposit && (
        <ChartStatsItem
          className={STACKED_ITEM}
          label={copy.stats.singleDeposit.label}
          tooltip={copy.stats.singleDeposit.tooltip}
          isLoading={isLoading}
        >
          {compared && `${Math.round(compared.singleDepositShare * 100)}%`}
        </ChartStatsItem>
      )}
      <ChartStatsItem
        className={STACKED_ITEM}
        label={copy.stats.depositToUpdate.label}
        tooltip={copy.stats.depositToUpdate.tooltip}
        isLoading={isLoading}
      >
        {stats &&
          (compared?.medianDepositToUpdateSeconds === undefined
            ? '—'
            : formatSeconds(compared.medianDepositToUpdateSeconds))}
      </ChartStatsItem>
    </ChartStats>
  )
}

/** Below md each row's value runs to several lines, so the label sits on its first line. */
const STACKED_ITEM = 'max-md:items-start max-md:gap-4 max-md:text-right'

function StatNote({ children }: { children: React.ReactNode }) {
  return (
    <span className="block font-normal text-secondary text-xs">{children}</span>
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
