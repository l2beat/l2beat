import {
  formatActivityCount,
  formatCurrency,
  pluralize,
} from '@l2beat/shared-pure'
import chunk from 'lodash/chunk'
import compact from 'lodash/compact'
import isEmpty from 'lodash/isEmpty'
import { Fragment } from 'react'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { ProjectIconList } from '~/components/ProjectIconList'
import { ProjectSummaryStat } from '~/components/projects/ProjectSummaryStat'
import { StageCell } from '~/components/table/cells/stage/StageCell'
import { TypeInfo } from '~/components/table/cells/TypeInfo'
import { ValueWithPercentageChange } from '~/components/table/cells/ValueWithPercentageChange'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import type { ProjectL2Entry } from '~/server/features/layer2s/project/getL2ProjectEntry'
import { cn } from '~/utils/cn'

/** TVS and UOPS lead the summary: a step above the descriptive fields. */
const HEADLINE_FIGURE_CLASS =
  'text-nowrap font-semibold text-label-value-20! leading-6! tabular-nums'

interface Props {
  project: ProjectL2Entry
  /** Picks the column count that leaves no stat alone in the last row. */
  noLoneStat?: boolean
  className?: string
}

export function ProjectL2Stats({ project, noLoneStat, className }: Props) {
  const stats = compact([
    <ProjectSummaryStat
      key="tvs"
      titleAsChild
      title={<div>Value secured</div>}
      value={
        project.header.tvs?.breakdown ? (
          <span className="mb-0.5 flex items-center gap-2">
            {project.header.tvs.warning && (
              <Tooltip>
                <TooltipTrigger aria-label="TVS warning">
                  <RoundedWarningIcon
                    sentiment={project.header.tvs.warning.sentiment}
                    className="size-4"
                    aria-hidden
                  />
                </TooltipTrigger>
                <TooltipContent>
                  {project.header.tvs.warning.value}
                </TooltipContent>
              </Tooltip>
            )}
            <ValueWithPercentageChange
              showPeriod
              containerClassName="max-md:justify-end gap-y-1"
              className={HEADLINE_FIGURE_CLASS}
              changeClassName="text-label-value-14 font-bold"
              changeContainerClassName="min-w-0"
              change={project.header.tvs.breakdown.totalChange}
              changePeriod={project.header.tvs.breakdown.totalChangePeriod}
            >
              {formatCurrency(project.header.tvs.breakdown.total, 'usd')}
            </ValueWithPercentageChange>
          </span>
        ) : (
          <NoDataBadge />
        )
      }
    />,
    <ProjectSummaryStat
      key="ops-count"
      titleAsChild
      title={<div>Past day UOPS</div>}
      tooltip="User operations per second averaged over the past day displayed together with a percentage change compared to 7 days ago."
      value={
        project.header.activity ? (
          <span className="flex items-center gap-2">
            {project.header.activity.syncWarning && (
              <Tooltip contentInHtml>
                <TooltipTrigger aria-label="Activity warning">
                  <RoundedWarningIcon sentiment="warning" className="size-4" />
                </TooltipTrigger>
                <TooltipContent>
                  {project.header.activity.syncWarning}
                </TooltipContent>
              </Tooltip>
            )}
            <ValueWithPercentageChange
              showPeriod
              containerClassName="max-md:justify-end gap-y-1"
              change={project.header.activity.uopsWeeklyChange}
              changePeriod={project.header.activity.uopsWeeklyChangePeriod}
              className={HEADLINE_FIGURE_CLASS}
              changeClassName="text-label-value-14 font-bold"
              changeContainerClassName="min-w-0"
            >
              {formatActivityCount(project.header.activity.lastDayUops)}
            </ValueWithPercentageChange>
          </span>
        ) : (
          <NoDataBadge />
        )
      }
    />,
    project.stageConfig.stage !== 'NotApplicable' ? (
      <ProjectSummaryStat
        key="stage"
        title="Stage"
        className="md:gap-2.5"
        valueClassName="max-md:-mt-0.5"
        value={
          <a href="#stage">
            <StageCell
              stageConfig={project.stageConfig}
              isAppchain={project.isAppchain}
              emergencyWarning={project.header.emergencyWarning}
              walkAway={project.walkAway}
            />
          </a>
        }
      />
    ) : undefined,
    project.header.gasTokens && !isEmpty(project.header.gasTokens) ? (
      <ProjectSummaryStat
        key="gas-tokens"
        title={`Gas ${pluralize(project.header.gasTokens.length, 'token')}`}
        value={
          <span className="whitespace-nowrap">
            {project.header.gasTokens.join(', ')}
          </span>
        }
      />
    ) : undefined,
    project.header.category ? (
      <ProjectSummaryStat
        key="type"
        title="Type"
        value={<TypeInfo>{project.header.category}</TypeInfo>}
      />
    ) : project.header.proofSystemType ? (
      <ProjectSummaryStat
        key="proof-system"
        title="Proof system"
        value={<TypeInfo>{project.header.proofSystemType}</TypeInfo>}
      />
    ) : undefined,
    <ProjectSummaryStat
      key="purpose"
      title={pluralize(project.header.purposes.length, 'Purpose')}
      value={project.header.purposes.join(', ')}
    />,
    project.header.hostChain ? (
      <ProjectSummaryStat
        key="host-chain"
        title="Host chain"
        value={project.header.hostChain}
      />
    ) : undefined,
    project.header.chainId ? (
      <ProjectSummaryStat
        key="chain-id"
        title="Chain ID"
        value={project.header.chainId}
      />
    ) : undefined,
    project.header.privacyProjects.length > 0 ? (
      <ProjectSummaryStat
        key="privacy-projects"
        title="Privacy projects"
        tooltip="Privacy projects that run on this project."
        value={
          <ProjectIconList
            projects={project.header.privacyProjects}
            title="Privacy projects"
          />
        }
      />
    ) : undefined,
  ])

  const groups = noLoneStat
    ? stats.length % 4 === 1
      ? 3
      : 4
    : stats.length > 4
      ? 4
      : 3
  const partitioned = chunk(stats, groups)

  return (
    <div
      className={cn(
        'grid h-fit grid-cols-1 gap-x-6 gap-y-3',
        groups === 3 && 'md:grid-cols-[repeat(3,auto)]',
        groups === 4 && 'md:grid-cols-[repeat(4,auto)]',
        className,
      )}
    >
      {partitioned.map((statGroup, i) => {
        const isLastGroup = i === partitioned.length - 1

        return (
          <Fragment key={i}>
            {statGroup.map((stat, j) => (
              <Fragment key={`${i}-${j}`}>{stat}</Fragment>
            ))}
            {!isLastGroup && (
              <HorizontalSeparator className="col-span-full my-1 max-md:hidden" />
            )}
          </Fragment>
        )
      })}
    </div>
  )
}
