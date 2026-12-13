import type { Milestone } from '@l2beat/config'
import { assert, assertUnreachable, UnixTime } from '@l2beat/shared-pure'
import { useMemo, useRef, useState } from 'react'
import { CustomLink } from '~/components/link/CustomLink'
import { useCanHover } from '~/hooks/useCanHover'
import { useResizeObserver } from '~/hooks/useResizeObserver'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { ChevronIcon } from '~/icons/Chevron'
import { DisclosureMilestoneIcon } from '~/icons/DisclosureMilestone'
import { GeneralMilestoneIcon } from '~/icons/GeneralMilestone'
import { IncidentMilestoneIcon } from '~/icons/IncidentMilestone'
import { cn } from '~/utils/cn'
import { formatDate } from '~/utils/dates'
import { Button } from '../Button'
import { DialogTitle } from '../Dialog'
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTrigger,
} from '../Drawer'
import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip/Tooltip'
import { useChart } from './ChartContext'
import { useLegendHint } from './ChartLegendOnboardingContext'
import { previousChartDataClassName } from './ChartPreviousData'
import { ChartTooltipTitle } from './ChartTooltip'

interface Props<T extends { timestamp: number }> {
  data: T[] | undefined
  milestones: Milestone[]
  isPlaceholderData: boolean
  /** A marker with one linked milestone opens its link on click. */
  clickable?: boolean
}

export function ChartMilestones<T extends { timestamp: number }>({
  data,
  milestones,
  isPlaceholderData,
  clickable,
}: Props<T>) {
  const ref = useRef<HTMLDivElement>(null)
  // A ResizeObserver reports after layout. Reading the width in an effect
  // forced a layout of the whole page inside React's commit instead.
  const { width } = useResizeObserver({ ref })
  const timestampedMilestones = useMemo(
    () => getTimestampedMilestones(data, milestones),
    [data, milestones],
  )

  if (timestampedMilestones.length < 2) return null

  return (
    <div
      data-role="milestones"
      ref={ref}
      className={cn(isPlaceholderData && previousChartDataClassName)}
    >
      {timestampedMilestones.map((data, index) => {
        if (width === undefined || data.milestones.length === 0) return null
        const x = index / (timestampedMilestones.length - 1)

        return (
          <ChartMilestone
            key={data.timestamp}
            left={x * width - 10}
            milestonesAtPoint={data.milestones}
            allMilestones={milestones}
            clickable={clickable}
          />
        )
      })}
    </div>
  )
}

function ChartMilestone({
  left,
  milestonesAtPoint,
  allMilestones,
  clickable,
}: {
  left: number
  milestonesAtPoint: Milestone[]
  allMilestones: Milestone[]
  clickable?: boolean
}) {
  const canHover = useCanHover()
  const triggerMilestone = milestonesAtPoint[0]
  assert(triggerMilestone)
  const milestoneIndex = allMilestones.indexOf(triggerMilestone)
  assert(milestoneIndex !== -1)
  const { interactiveLegend } = useChart()
  const { keepsRoom: keepsHintRoom } = useLegendHint(interactiveLegend)

  const common = cn(
    'absolute bottom-5 flex items-center justify-center group-has-[.chart-legend]:bottom-[34px] max-lg:scale-75',
    // A second legend row lifts the plot by 18px. The stacked variant outranks
    // the single-row one by specificity, not by stylesheet order.
    'group-has-[.chart-legend]:group-has-[.chart-legend-secondary]:bottom-[52px]',
    keepsHintRoom && [
      'group-has-[.chart-legend]:bottom-[46px]',
      'group-has-[.chart-legend]:group-has-[.chart-legend-secondary]:bottom-[64px]',
    ],
  )
  // A tooltip needs hover, so touch gets the drawer at any width.
  if (canHover !== false) {
    // On touch the marker opens the drawer, which has the link.
    const href =
      clickable && milestonesAtPoint.length === 1
        ? triggerMilestone.url
        : undefined
    return (
      <Tooltip delayDuration={0} disableHoverableContent={false}>
        <TooltipTrigger asChild>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={triggerMilestone.title}
              className={cn(common, 'cursor-pointer')}
              style={{ left }}
            >
              <MilestoneMarker milestones={milestonesAtPoint} />
            </a>
          ) : (
            <div className={cn(common, 'cursor-pointer')} style={{ left }}>
              <MilestoneMarker milestones={milestonesAtPoint} />
            </div>
          )}
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <MilestoneTooltipContent milestones={milestonesAtPoint} />
        </TooltipContent>
      </Tooltip>
    )
  }

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <div className={cn(common, 'cursor-pointer')} style={{ left }}>
          <MilestoneMarker milestones={milestonesAtPoint} />
        </div>
      </DrawerTrigger>
      <DrawerContent>
        <MilestoneDrawerContent
          milestoneIndex={milestoneIndex}
          allMilestones={allMilestones}
        />
      </DrawerContent>
    </Drawer>
  )
}

function MilestoneMarker({ milestones }: { milestones: Milestone[] }) {
  if (milestones.length > 1) {
    return (
      <div className="flex size-5 items-center justify-center rounded-full bg-brand font-bold text-[10px] text-primary-invert">
        {milestones.length > 9 ? '9+' : milestones.length.toString()}
      </div>
    )
  }

  const milestone = milestones[0]
  assert(milestone)
  return <SingleMilestoneIcon milestone={milestone} />
}

function MilestoneTooltipContent({ milestones }: { milestones: Milestone[] }) {
  const firstMilestone = milestones[0]
  assert(firstMilestone)

  return (
    <>
      <ChartTooltipTitle className="mb-2 whitespace-nowrap">
        {formatDate(firstMilestone.date.slice(0, 10))}
      </ChartTooltipTitle>
      <div className="flex max-w-[216px] flex-col gap-2 text-left">
        {milestones.map((milestone) => (
          <MilestoneTooltipItem
            key={`${milestone.date}-${milestone.title}`}
            milestone={milestone}
            milestonesOnDateCount={milestones.length}
          />
        ))}
      </div>
    </>
  )
}

function MilestoneTooltipItem({
  milestone,
  milestonesOnDateCount,
}: {
  milestone: Milestone
  milestonesOnDateCount: number
}) {
  const useArrowLink = shouldUseArrowLink(milestone, milestonesOnDateCount)
  const label = getMilestoneLinkLabel(milestone)

  return (
    <div className={cn(useArrowLink && 'flex gap-2')}>
      <div className={cn('min-w-0', useArrowLink ? 'flex-1' : 'flex flex-col')}>
        <div className="flex items-center font-semibold text-label-value-14">
          <MilestoneListIcon milestone={milestone} />
          <span className="ml-1.5">{milestone.title}</span>
        </div>
        {milestone.description && (
          <div className="mt-1 max-w-[216px]">{milestone.description}</div>
        )}
        {!useArrowLink && (
          <CustomLink
            href={milestone.url}
            className="mt-1 ml-auto block w-fit text-paragraph-12"
          >
            {label}
          </CustomLink>
        )}
      </div>
      {useArrowLink && (
        <CustomLink
          href={milestone.url}
          underline={false}
          className="flex shrink-0 self-center text-paragraph-12"
          aria-label={label}
        >
          <ArrowRightIcon className="size-3.5" />
        </CustomLink>
      )}
    </div>
  )
}

function MilestoneListIcon({ milestone }: { milestone: Milestone }) {
  return (
    <SingleMilestoneIcon
      milestone={milestone}
      className="mt-px size-3.5 shrink-0"
    />
  )
}

function MilestoneDrawerContent({
  milestoneIndex,
  allMilestones,
}: {
  milestoneIndex: number
  allMilestones: Milestone[]
}) {
  const [selectedMilestoneIndex, setSelectedMilestoneIndex] =
    useState<number>(milestoneIndex)
  const tooltipMilestone = allMilestones[selectedMilestoneIndex]
  assert(tooltipMilestone)
  const hasNavigation = allMilestones.length > 1

  return (
    <>
      <DrawerHeader>
        <DialogTitle className="flex gap-1.5 font-bold">
          <SingleMilestoneIcon
            milestone={tooltipMilestone}
            className="size-[18px] shrink-0"
          />
          <span>{tooltipMilestone.title}</span>
        </DialogTitle>
        <p className="ml-6 text-secondary text-xs">
          {formatDate(tooltipMilestone.date.slice(0, 10))}
        </p>
        {tooltipMilestone.description && (
          <p className="text-sm leading-[140%]">
            {tooltipMilestone.description}
          </p>
        )}
        <CustomLink href={tooltipMilestone.url} className="mt-2">
          {getMilestoneLinkLabel(tooltipMilestone)}
        </CustomLink>
      </DrawerHeader>
      {hasNavigation && (
        <DrawerFooter className="flex flex-row items-center justify-between px-0 pt-6 pb-8">
          <Button
            size="sm"
            className="h-10 w-[120px] bg-brand px-3 text-primary-invert text-sm disabled:bg-brand/40"
            onClick={() => setSelectedMilestoneIndex((s) => s - 1)}
            aria-label="Previous milestone"
            disabled={selectedMilestoneIndex === 0}
          >
            <ChevronIcon className="mr-1 size-3 rotate-90" />
            Previous
          </Button>
          <div className="text-[13px] text-secondary">
            {selectedMilestoneIndex + 1} of {allMilestones.length}
          </div>
          <Button
            size="sm"
            className="h-10 w-[120px] bg-brand px-3 text-primary-invert text-sm disabled:bg-brand/40"
            onClick={() => setSelectedMilestoneIndex((s) => s + 1)}
            aria-label="Next milestone"
            disabled={selectedMilestoneIndex === allMilestones.length - 1}
          >
            Next
            <ChevronIcon className="-rotate-90 ml-1 size-3" />
          </Button>
        </DrawerFooter>
      )}
    </>
  )
}

type TimestampedMilestone = {
  timestamp: number
  milestones: Milestone[]
}

function ProjectMilestoneIcon({
  project,
  className,
}: {
  project: { name: string; icon: string }
  className?: string
}) {
  return (
    <img
      src={project.icon}
      alt={project.name}
      className={cn('size-5 rounded-full', className)}
    />
  )
}

function SingleMilestoneIcon({
  milestone,
  className,
}: {
  milestone: Milestone
  className?: string
}) {
  switch (milestone.type) {
    case 'project':
      return (
        <ProjectMilestoneIcon
          project={milestone.project}
          className={className}
        />
      )
    case 'general':
      return <GeneralMilestoneIcon className={className} />
    case 'incident':
      return <IncidentMilestoneIcon className={className} />
    case 'disclosure':
      return <DisclosureMilestoneIcon className={className} />
    default:
      assertUnreachable(milestone)
  }
}

export function getTimestampedMilestones<T extends { timestamp: number }>(
  data: T[] | undefined,
  milestones: Milestone[],
): TimestampedMilestone[] {
  if (!data || data.length < 2) return []

  const mappedMilestones = mapMilestones(milestones, data)
  return data.map((point) => ({
    timestamp: point.timestamp,
    milestones: mappedMilestones[point.timestamp] ?? [],
  }))
}

function mapMilestones<T extends { timestamp: number }>(
  milestones: Milestone[],
  data: T[],
): Record<number, Milestone[]> {
  const result: Record<number, Milestone[]> = {}

  // Snap each milestone to the largest datapoint at or before its timestamp.
  // The datapoint grid is resolution-aligned, so this floors the milestone to
  // the active resolution and keeps the marker on the same bucket as any data
  // movement it explains, at every zoom level. Milestones outside the grid are
  // omitted: those before the first datapoint, and those in a bucket after the
  // last datapoint. A milestone within the last bucket still snaps to (and
  // stays visible on) the last datapoint.
  const timestamps = data.map((point) => point.timestamp)
  const firstTimestamp = timestamps[0]
  const secondTimestamp = timestamps[1]
  const lastTimestamp = timestamps[timestamps.length - 1]
  if (
    firstTimestamp === undefined ||
    secondTimestamp === undefined ||
    lastTimestamp === undefined
  ) {
    return result
  }
  // The first two datapoints are always regular grid points, so their spacing
  // is the resolution period.
  const period = secondTimestamp - firstTimestamp

  for (const milestone of milestones) {
    const milestoneTimestamp = UnixTime.fromDate(new Date(milestone.date))
    if (milestoneTimestamp >= lastTimestamp + period) continue
    let bucket: number | undefined
    for (const timestamp of timestamps) {
      if (timestamp > milestoneTimestamp) break
      bucket = timestamp
    }
    if (bucket === undefined) continue

    let bucketMilestones = result[bucket]
    if (!bucketMilestones) {
      bucketMilestones = []
      result[bucket] = bucketMilestones
    }
    bucketMilestones.push(milestone)
  }

  return result
}

function getMilestoneLinkLabel(milestone: { linkLabel?: string }) {
  return milestone.linkLabel ?? 'Learn more'
}

function shouldUseArrowLink(
  milestone: Pick<Milestone, 'type'>,
  milestonesOnDateCount: number,
) {
  return milestone.type === 'project' || milestonesOnDateCount > 1
}
