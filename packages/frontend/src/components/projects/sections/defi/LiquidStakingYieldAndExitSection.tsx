import type { Milestone } from '@l2beat/config'
import { useMemo, useState } from 'react'
import { ChartControlsWrapper } from '~/components/core/chart/ChartControlsWrapper'
import { ChartRangeControls } from '~/components/core/chart/ChartRangeControls'
import { ProjectChartTimeRange } from '~/components/core/chart/ChartTimeRange'
import {
  CostOfExitChart,
  getProjectSeries,
  LIQUID_STAKING_RANGE_OPTIONS,
  type LiquidStakingChartFrameProps,
  type LiquidStakingChartProject,
  YieldChart,
} from '~/pages/defi/liquid-staking/components/LiquidStakingCharts'
import type { ChartRange } from '~/utils/range/range'
import { ProjectSection } from '../ProjectSection'
import { SubsectionHeading } from '../Subsection'
import type { ProjectSectionProps } from '../types'

export interface LiquidStakingYieldAndExitSectionProps
  extends ProjectSectionProps {
  defaultRange: ChartRange
  project: LiquidStakingChartProject
  /** Names only the exit routes this protocol has. */
  costOfExitDescription: string
  milestones?: Milestone[]
}

/** The project's lines of the liquid staking page's charts. */
export function LiquidStakingYieldAndExitSection({
  defaultRange,
  project,
  costOfExitDescription,
  milestones,
  ...projectSectionProps
}: LiquidStakingYieldAndExitSectionProps) {
  const [yieldRange, setYieldRange] = useState<ChartRange>(defaultRange)
  const [exitRange, setExitRange] = useState<ChartRange>(defaultRange)
  const projectSeries = useMemo(() => getProjectSeries([project]), [project])

  return (
    <ProjectSection {...projectSectionProps}>
      <YieldChart
        projectSeries={projectSeries}
        range={yieldRange}
        projectId={project.id}
        milestones={milestones}
        frame={(frame) => (
          <ChartBlock
            {...frame}
            name="liquid-staking-yield"
            range={yieldRange}
            setRange={setYieldRange}
          />
        )}
      />
      <CostOfExitChart
        projectSeries={projectSeries}
        range={exitRange}
        projectId={project.id}
        milestones={milestones}
        description={costOfExitDescription}
        frame={(frame) => (
          <ChartBlock
            {...frame}
            name="liquid-staking-cost-of-exit"
            range={exitRange}
            setRange={setExitRange}
            className="mt-8"
          />
        )}
      />
    </ProjectSection>
  )
}

function ChartBlock({
  title,
  description,
  timeRange,
  isPlaceholderData,
  children,
  name,
  range,
  setRange,
  className,
}: LiquidStakingChartFrameProps & {
  name: string
  range: ChartRange
  setRange: (range: ChartRange) => void
  className?: string
}) {
  return (
    <div className={className}>
      <SubsectionHeading className="mb-2 font-bold text-heading-20">
        {title}
      </SubsectionHeading>
      <p className="mb-4 text-paragraph-15 text-secondary">{description}</p>
      <ChartControlsWrapper className="mb-4">
        <ProjectChartTimeRange
          timeRange={timeRange}
          isPlaceholderData={isPlaceholderData}
        />
        <ChartRangeControls
          name={name}
          value={range}
          setValue={setRange}
          options={LIQUID_STAKING_RANGE_OPTIONS}
        />
      </ChartControlsWrapper>
      {children}
    </div>
  )
}
