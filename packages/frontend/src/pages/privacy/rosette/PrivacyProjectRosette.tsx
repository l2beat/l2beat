import { PizzaRosetteIcon } from '~/components/rosette/pizza/PizzaRosetteIcon'
import type { PrivacyAdversariesSummary } from '~/server/features/privacy/types'
import { cn } from '~/utils/cn'
import { getPrivacyAdversaryRosetteValues } from '../adversaries/privacyAdversaryUi'
import { PrivacyRosetteTrigger } from './PrivacyRosetteTrigger'

interface Props {
  adversaries: PrivacyAdversariesSummary
  /** This project's page. */
  href: string
  isUnderReview: boolean
  /** Overrides when the inline rosette hides (defaults to `xl:hidden` for standalone privacy pages). */
  hideIconClassName?: string
}

/** The rosette beside the promise, as the other risk stats set a dot beside their value. */
export function PrivacyProjectRosette({
  adversaries,
  href,
  isUnderReview,
  hideIconClassName = 'xl:hidden',
}: Props) {
  const values = getPrivacyAdversaryRosetteValues(adversaries)
  return (
    <PrivacyRosetteTrigger
      values={values}
      isUnderReview={isUnderReview}
      href={href}
      placement="project"
    >
      <span className="flex items-center gap-2 text-left">
        {/* Taller than the other stats' dots from md up; the margin keeps
            the rows level. Hidden when the big rosette beside the summary
            already shows the privacy adversaries. */}
        <PizzaRosetteIcon
          values={values}
          className={cn(
            'md:-my-1 size-6 shrink-0 md:size-8',
            hideIconClassName,
          )}
          isUnderReview={isUnderReview}
          background={false}
          disableSectionLinking
        />
        <span>{adversaries.promiseLabel}</span>
      </span>
    </PrivacyRosetteTrigger>
  )
}
