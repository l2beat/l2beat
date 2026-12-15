import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { PizzaRosetteIcon } from '~/components/rosette/pizza/PizzaRosetteIcon'
import { PizzaRosetteTooltip } from '~/components/rosette/pizza/PizzaRosetteTooltip'
import type { RosetteValue } from '~/components/rosette/types'
import { TableLink } from '~/components/table/TableLink'
import { cn } from '~/utils/cn'
import { PARTIES } from './partiesUi'

interface Props {
  isUnderReview: boolean
  iconClassName?: string
  linkClassName?: string
  values: RosetteValue[]
  /** The project page. */
  href: string
}

/** The Sovereignty rosette, linking to its section on the project page. */
export function PartiesCell({
  values,
  href,
  isUnderReview,
  iconClassName,
  linkClassName,
}: Props) {
  return (
    <Tooltip contentInHtml>
      <TooltipTrigger asChild disabledOnTouch>
        <TableLink
          href={`${href}#${PARTIES.sectionId}`}
          aria-label={PARTIES.title}
          className={linkClassName}
        >
          <PizzaRosetteIcon
            values={values}
            className={cn('size-6 md:size-8', iconClassName)}
            isUnderReview={isUnderReview}
            background={false}
            disableSectionLinking
          />
        </TableLink>
      </TooltipTrigger>
      <TooltipContent fitContent collisionPadding={16}>
        <PizzaRosetteTooltip
          includeDescriptionsInHtml
          isUnderReview={isUnderReview}
          title={PARTIES.title}
          values={values}
        />
      </TooltipContent>
    </Tooltip>
  )
}
