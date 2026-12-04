import type {
  PrivacyExitWindow,
  PrivacySummaryValue,
  PrivacyWalkawayTest,
} from '@l2beat/config'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { ProjectRiskTooltipContent } from '~/components/projects/ProjectRiskTooltipContent'
import { TableLink } from '~/components/table/TableLink'
import { PrivacySentimentDot } from '../../PrivacySentimentDot'
import {
  PrivacyWalkawayTestIcon,
  PrivacyWalkawayTestTooltipContent,
} from '../../PrivacyWalkawayTestIcon'
import { DotWithLabel } from './DotWithLabel'

type PrivacyAssessmentValue = PrivacyExitWindow | PrivacySummaryValue

export function PrivacyAssessmentCell({
  value,
  walkawayTest,
  href,
}: {
  value: PrivacyAssessmentValue
  walkawayTest?: PrivacyWalkawayTest
  /** The section of the project page that explains the value. A tap only follows it, like the rosette. */
  href?: string
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        asChild={!!href}
        disabledOnTouch={!!href}
        aria-label={value.value}
      >
        <TableLink href={href}>
          <DotWithLabel
            // Wide enough that the link's hover area covers the icon.
            className={walkawayTest && 'min-w-12'}
            dot={
              <div className="relative">
                <PrivacySentimentDot sentiment={value.sentiment} />
                {walkawayTest && (
                  <PrivacyWalkawayTestIcon
                    passed={walkawayTest.passed}
                    className="-right-6 -translate-y-1/2 absolute top-1/2"
                  />
                )}
              </div>
            }
            label={value.value}
          />
        </TableLink>
      </TooltipTrigger>
      <TooltipContent className="max-w-[320px]">
        <ProjectRiskTooltipContent risk={value} variant="table" />
        {walkawayTest && (
          <PrivacyWalkawayTestTooltipContent walkawayTest={walkawayTest} />
        )}
      </TooltipContent>
    </Tooltip>
  )
}
