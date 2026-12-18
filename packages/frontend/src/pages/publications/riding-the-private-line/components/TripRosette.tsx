import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { PizzaRosetteIcon } from '~/components/rosette/pizza/PizzaRosetteIcon'
import { PizzaRosetteTooltip } from '~/components/rosette/pizza/PizzaRosetteTooltip'
import type { RosetteValue } from '~/components/rosette/types'
import { getPrivacyAdversariesSectionHref } from '~/pages/privacy/adversaries/privacyAdversaryUi'
import { WATCHERS } from '../trips/trips'
import type { Trip } from '../trips/types'

/**
 * The five verdicts of the trip on show, as the privacy pages draw them, with
 * a link to the project's review. The verdicts are this trip's, frozen with
 * the snapshot, and can differ from the review's today.
 */
export function TripRosette({
  trip,
  projectHref,
}: {
  trip: Trip
  projectHref: string
}) {
  const values: RosetteValue[] = WATCHERS.map(({ id, name }) => {
    const verdict = trip.verdicts[id]
    return {
      name,
      value: verdict.value,
      sentiment: verdict.sentiment,
      description: verdict.short,
    }
  })
  const label = `${trip.name}: ${values.map(({ name, value }) => `${name}, ${value}`).join('; ')}. Open the review.`
  return (
    <Tooltip>
      <TooltipTrigger asChild disabledOnTouch>
        <a
          href={getPrivacyAdversariesSectionHref(projectHref)}
          aria-label={label}
          className="flex shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-brand"
        >
          <PizzaRosetteIcon
            values={values}
            className="size-14 md:size-16"
            background={false}
            disableSectionLinking
          />
        </a>
      </TooltipTrigger>
      <TooltipContent fitContent collisionPadding={16}>
        <PizzaRosetteTooltip
          title={
            trip.projected
              ? `${trip.name}, our projection`
              : `On the ${trip.name.toLowerCase()}`
          }
          values={values}
        />
      </TooltipContent>
    </Tooltip>
  )
}
