import type { PrivacySummaryValue } from '@l2beat/config'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { ProjectRiskTooltipContent } from '~/components/projects/ProjectRiskTooltipContent'
import { PrivacySentimentDot } from '../../PrivacySentimentDot'
import { DotWithLabel } from './DotWithLabel'

export function PrivacyAssessmentCell({
  value,
}: {
  value: PrivacySummaryValue
}) {
  return (
    <Tooltip>
      <TooltipTrigger aria-label={value.value}>
        <DotWithLabel
          dot={<PrivacySentimentDot sentiment={value.sentiment} />}
          label={value.value}
        />
      </TooltipTrigger>
      <TooltipContent className="max-w-[320px]">
        <ProjectRiskTooltipContent risk={value} variant="table" />
      </TooltipContent>
    </Tooltip>
  )
}
