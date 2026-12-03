import type { Milestone } from '@l2beat/config'
import { useMemo, useState } from 'react'
import type { ChartProject } from '~/components/core/chart/ChartContext'
import { ChartControlsWrapper } from '~/components/core/chart/ChartControlsWrapper'
import { ProjectChartTimeRange } from '~/components/core/chart/ChartTimeRange'
import { useChartQuery } from '~/components/core/chart/useChartQuery'
import { getChartTimeRangeFromData } from '~/components/core/chart/utils/getChartTimeRangeFromData'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import {
  type AnonymitySetMode,
  PrivacyAnonymitySetChart,
} from '~/pages/privacy/project/components/PrivacyAnonymitySetChart'
import { PrivacyAnonymitySetChartRangeControls } from '~/pages/privacy/project/components/PrivacyAnonymitySetChartRangeControls'
import { ANONYMITY_SET_WINDOW_DAYS } from '~/server/features/privacy/anonymity-set/calculateAnonymitySets'
import type { PrivacyAnonymitySetType } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSeries'
import { useTRPC } from '~/trpc/React'
import { formatTimestamp } from '~/utils/dates'
import type { ChartRange } from '~/utils/range/range'
import { ProjectSection } from '../ProjectSection'
import { anonymitySetCopy, anonymitySetCoverageNote } from '../sectionCopy'
import type { ProjectSectionProps } from '../types'

export interface PrivacyAnonymitySetSectionProps extends ProjectSectionProps {
  defaultRange: ChartRange
  project: ChartProject
  milestones: Milestone[]
  anonymitySetType: PrivacyAnonymitySetType
  /** Set when the project charts an elliptic-curve break scenario. */
  ellipticCurveBreakNote?: string
}

export function PrivacyAnonymitySetSection({
  defaultRange,
  project,
  milestones,
  anonymitySetType,
  ellipticCurveBreakNote,
  ...projectSectionProps
}: PrivacyAnonymitySetSectionProps) {
  const copy = anonymitySetCopy(anonymitySetType, ANONYMITY_SET_WINDOW_DAYS)
  const trpc = useTRPC()
  const [range, setRange] = useState<ChartRange>(defaultRange)
  const [mode, setMode] = useState<AnonymitySetMode>('compare')
  const { data, isLoading, isPlaceholderData } = useChartQuery(
    trpc.privacy.anonymitySetChart,
    {
      projectId: project.id,
      range,
    },
  )
  const timeRange = useMemo(
    () =>
      // Each point is a snapshot of the preceding days, not a bucket that
      // runs to the next day, so the range ends on the last point.
      getChartTimeRangeFromData(
        data?.history.map(([timestamp]) => ({ timestamp })),
      ),
    [data],
  )
  const hasSyncedSeries = (data?.series.length ?? 0) > 0
  const hasEllipticCurveBreak =
    ellipticCurveBreakNote !== undefined ||
    data?.ellipticCurveBreak !== undefined
  const effectiveMode: AnonymitySetMode =
    data?.ellipticCurveBreak !== undefined ? mode : 'today'
  const coverageNote = anonymitySetCoverageNote(
    data?.coverage,
    ANONYMITY_SET_WINDOW_DAYS,
  )

  return (
    <ProjectSection {...projectSectionProps}>
      {data !== undefined && !hasSyncedSeries ? (
        <div className="rounded bg-surface-secondary px-4 py-3 text-paragraph-15 text-secondary">
          {copy.indexingNote}
        </div>
      ) : (
        <>
          <h3 className="mb-2 font-bold text-heading-20">
            {ANONYMITY_SET_WINDOW_DAYS}-day historic anonymity set
          </h3>
          <p className="mb-4 text-paragraph-15 text-secondary">
            {copy.historicDescription}
            {ellipticCurveBreakNote !== undefined && (
              <> {ellipticCurveBreakNote}</>
            )}
            {coverageNote !== undefined && <> {coverageNote}</>}
          </p>
          {data !== undefined && data.syncingLabels.length > 0 && (
            <div className="mb-4 rounded bg-surface-secondary px-4 py-3 text-paragraph-15 text-secondary">
              Some configured series are still being indexed and are excluded
              until their history is complete:{' '}
              <span className="font-medium text-primary">
                {data.syncingLabels.join(', ')}
              </span>
              .
            </div>
          )}
          {hasEllipticCurveBreak && (
            <div className="mb-4 max-w-full overflow-x-auto">
              <RadioGroup
                name="privacyAnonymitySetMode"
                variant="highlighted"
                value={isLoading ? mode : effectiveMode}
                onValueChange={(value) => setMode(value as AnonymitySetMode)}
              >
                <RadioGroupItem className="whitespace-nowrap" value="today">
                  Today
                </RadioGroupItem>
                <RadioGroupItem className="whitespace-nowrap" value="compare">
                  Compare
                </RadioGroupItem>
                <RadioGroupItem
                  className="whitespace-nowrap"
                  value="elliptic-curve-break"
                >
                  If elliptic curves break
                </RadioGroupItem>
              </RadioGroup>
            </div>
          )}
          <ChartControlsWrapper className="mb-4">
            <ProjectChartTimeRange
              isPlaceholderData={isPlaceholderData}
              timeRange={timeRange}
            />
            <PrivacyAnonymitySetChartRangeControls
              range={range}
              setRange={setRange}
            />
          </ChartControlsWrapper>
          <PrivacyAnonymitySetChart
            isPlaceholderData={isPlaceholderData}
            data={data?.history}
            ellipticCurveBreakData={data?.ellipticCurveBreak?.history}
            mode={effectiveMode}
            series={data?.series}
            syncedUntil={data?.syncedUntil}
            isLoading={isLoading}
            project={project}
            milestones={milestones}
            type="history"
          />
          <p className="mt-4 text-paragraph-14 text-secondary">
            {copy.looksBackwardsNote}
          </p>

          <h3 className="mt-8 mb-2 font-bold text-heading-20">
            {copy.durationTitle}
          </h3>
          <p className="mb-4 text-paragraph-15 text-secondary">
            {copy.durationDescription}
            {data?.syncedUntil !== undefined && (
              <> {copy.countedUntil(formatTimestamp(data.syncedUntil))}</>
            )}
          </p>
          <PrivacyAnonymitySetChart
            isPlaceholderData={isPlaceholderData}
            data={data?.holdingDuration}
            ellipticCurveBreakData={data?.ellipticCurveBreak?.holdingDuration}
            mode={effectiveMode}
            series={data?.series}
            isLoading={isLoading}
            project={project}
            type="holding-duration"
            durationLabel={copy.durationLabel}
          />
        </>
      )}
    </ProjectSection>
  )
}
