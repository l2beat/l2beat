import type { ProjectCropStatus } from '@l2beat/config'
import type { ReactNode } from 'react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { CropPlant } from './CropPlant'
import type { CropSentiment } from './crops'

/** A plant with whatever explains it behind a tooltip. */
export function CropBadge({
  status,
  sentiment,
  delay,
  jitterKey,
  label,
  children,
}: {
  status: ProjectCropStatus
  sentiment: CropSentiment
  delay: number
  jitterKey?: string
  /** Read out instead of the art. */
  label: string
  /** The tooltip. */
  children: ReactNode
}) {
  return (
    // The tooltip holds links, so the pointer must be able to move into it.
    <Tooltip disableHoverableContent={false}>
      <TooltipTrigger asChild>
        {/* The tooltip anchors to the trigger, so only the plant inside lifts. */}
        <span className="group/crop block">
          <CropPlant
            status={status}
            sentiment={sentiment}
            delay={delay}
            jitterKey={jitterKey}
            label={label}
            className="group-hover/crop:-translate-y-0.5 h-14 w-14 justify-center transition-transform duration-200"
          />
        </span>
      </TooltipTrigger>
      <TooltipContent className="max-w-[360px]">{children}</TooltipContent>
    </Tooltip>
  )
}
