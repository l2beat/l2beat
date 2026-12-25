import { Fragment } from 'react'
import {
  TooltipHtmlCopyOnly,
  TooltipVisualOnly,
} from '../../core/tooltip/Tooltip'
import { RiskAnalysisUnderReview } from '../RiskAnalysisUnderReview'
import { RiskValue } from '../RiskValue'
import type { RosetteValue } from '../types'
import { PizzaRosetteWithLabels } from './PizzaRosetteWithLabels'

export function PizzaRosetteTooltip({
  values,
  isUnderReview,
  includeDescriptionsInHtml,
  title = 'Risk analysis',
}: {
  values: RosetteValue[]
  isUnderReview?: boolean
  includeDescriptionsInHtml?: boolean
  title?: string
}) {
  if (isUnderReview) {
    return <RiskAnalysisUnderReview title={title} />
  }

  return (
    <div className="flex flex-col">
      <span className="mb-3 text-heading-16">{title}</span>
      <div className="flex items-center gap-4">
        <TooltipVisualOnly>
          <PizzaRosetteWithLabels values={values} />
        </TooltipVisualOnly>
        <div className="flex flex-col gap-2.5">
          {values.map((value) => (
            <Fragment key={value.name}>
              <RiskValue {...value} />
              {includeDescriptionsInHtml &&
                value.sentiment !== 'UnderReview' && (
                  <TooltipHtmlCopyOnly>
                    <p>{value.description}</p>
                  </TooltipHtmlCopyOnly>
                )}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}
