import type { Milestone } from '@l2beat/config'
import { useState } from 'react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '~/components/core/Collapsible'
import { CustomLink } from '~/components/link/CustomLink'
import { ChevronIcon } from '~/icons/Chevron'
import { DisclosureMilestoneIcon } from '~/icons/DisclosureMilestone'
import { GeneralMilestoneIcon } from '~/icons/GeneralMilestone'
import { IncidentMilestoneIcon } from '~/icons/IncidentMilestone'
import { cn } from '~/utils/cn'
import { formatDate } from '~/utils/dates'
import { Markdown } from '../../markdown/Markdown'
import { PostQuantumTag } from '../PostQuantumTag'
import { ProjectSection } from './ProjectSection'
import type { ProjectSectionProps } from './types'

export interface MilestonesAndIncidentsSectionProps
  extends ProjectSectionProps {
  milestones: Milestone[]
}

export function MilestonesAndIncidentsSection({
  milestones,
  ...sectionProps
}: MilestonesAndIncidentsSectionProps) {
  const [isOpen, setIsOpen] = useState(false)

  const milestonesWithNext = withNext(milestones)

  return (
    <ProjectSection {...sectionProps}>
      {milestones.length < 3 ? (
        <MilestonesBase milestones={milestonesWithNext} />
      ) : (
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <MilestonesBase
            milestones={milestonesWithNext.slice(0, 2)}
            isOpen={isOpen}
          />
          <CollapsibleContent>
            <MilestonesBase milestones={milestonesWithNext.slice(2)} />
          </CollapsibleContent>
          <CollapsibleTrigger asChild>
            <button
              type="button"
              className="group mx-auto mt-1 flex w-min items-center justify-between gap-2.5 rounded-md border border-divider px-3 py-1.5 font-medium text-label-value-13 text-primary leading-4 transition-colors hover:bg-surface-secondary"
            >
              <span className="w-[62px] whitespace-pre text-left">
                {isOpen ? 'Show less' : 'Show more'}
              </span>
              <ChevronIcon className="size-3 fill-current transition-transform duration-300 group-data-[state=open]:rotate-180" />
            </button>
          </CollapsibleTrigger>
        </Collapsible>
      )}
    </ProjectSection>
  )
}

function MilestonesBase(props: {
  milestones: MilestoneWithNext[]
  isOpen?: boolean
}) {
  return (
    <div className="relative">
      <div className="ml-10">
        {props.milestones.map((milestone, i) => {
          const style = MILESTONE_STYLES[milestone.type]
          const nextStyle =
            milestone.next && MILESTONE_STYLES[milestone.next.type]
          const isLast = i === props.milestones.length - 1

          return (
            <div key={i} className="relative pb-7">
              <div
                className={cn(
                  'absolute top-3 left-[-1.445rem] h-full w-[1.7px] bg-linear-to-b dark:w-px',
                  style.lineFrom,
                  nextStyle?.lineTo,
                )}
              />
              {/* 
                You can not transition gradient in css so we can transition opacity
                To make it work we need to have overlap last line with and then transition opacity to 0 when open
              */}
              {isLast && (
                <div
                  className={cn(
                    'absolute top-3 left-[-1.445rem] h-full w-[1.7px] transition-opacity duration-300 dark:w-px',
                    'bg-linear-to-b from-transparent to-gray-100 dark:to-surface-primary',
                    props.isOpen === true && 'opacity-0',
                  )}
                />
              )}
              <style.Icon className="-left-8 absolute" />
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="font-semibold text-label-value-16 md:text-label-value-18">
                  {milestone.title}
                </p>
                {milestone.postQuantum && <PostQuantumTag />}
              </div>
              <p className="mt-1.5 font-medium text-label-value-14 text-secondary md:mt-1">
                {formatDate(milestone.date.slice(0, 10))}
              </p>
              {milestone.description && (
                <Markdown className="mt-2 font-normal text-paragraph-15 md:text-paragraph-16">
                  {milestone.description}
                </Markdown>
              )}
              <CustomLink
                className="mt-2 text-label-value-15 md:text-label-value-16"
                href={milestone.url}
                siteIcon
              >
                Learn more
              </CustomLink>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const GENERAL_STYLE = {
  Icon: GeneralMilestoneIcon,
  lineFrom: 'from-green-400 dark:from-green-500',
  lineTo: 'to-green-400 dark:to-green-500',
}

const MILESTONE_STYLES = {
  general: GENERAL_STYLE,
  project: GENERAL_STYLE,
  incident: {
    Icon: IncidentMilestoneIcon,
    lineFrom: 'from-red-700',
    lineTo: 'to-red-700',
  },
  disclosure: {
    Icon: DisclosureMilestoneIcon,
    lineFrom: 'from-yellow-200',
    lineTo: 'to-yellow-200',
  },
} satisfies Record<Milestone['type'], unknown>

type MilestoneWithNext = ReturnType<typeof withNext>[number]
function withNext(milestones: Milestone[]) {
  return milestones.map((milestone, i) => {
    // It's next when you are looking from top to bottom
    const nextMilestone = milestones.at(i + 1)
    return {
      ...milestone,
      next: nextMilestone,
    }
  })
}
