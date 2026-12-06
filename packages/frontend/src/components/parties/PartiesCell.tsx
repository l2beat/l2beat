import type { ProjectParties } from '@l2beat/config'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { PizzaRosetteIcon } from '~/components/rosette/pizza/PizzaRosetteIcon'
import { PizzaRosetteTooltip } from '~/components/rosette/pizza/PizzaRosetteTooltip'
import { TableLink } from '~/components/table/TableLink'
import { getPartyRosetteValues, PARTIES } from './partiesUi'

interface Props {
  parties: ProjectParties
  /** The project page. */
  href: string
}

/** The five-party rosette of a summary row, linking to its section on the project page. */
export function PartiesCell({ parties, href }: Props) {
  const values = getPartyRosetteValues(parties)
  return (
    <Tooltip>
      <TooltipTrigger asChild disabledOnTouch>
        <TableLink
          href={`${href}#${PARTIES.sectionId}`}
          aria-label={PARTIES.rosetteTitle}
        >
          <PizzaRosetteIcon
            values={values}
            className="size-6 md:size-8"
            background={false}
            disableSectionLinking
          />
        </TableLink>
      </TooltipTrigger>
      <TooltipContent fitContent collisionPadding={16}>
        <PizzaRosetteTooltip title={PARTIES.rosetteTitle} values={values} />
      </TooltipContent>
    </Tooltip>
  )
}
