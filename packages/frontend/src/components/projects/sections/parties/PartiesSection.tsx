import type { PartySentiment, ProjectParties } from '@l2beat/config'
import {
  getPartyBlockId,
  getPartyRosetteValues,
  PARTIES,
} from '~/components/parties/partiesUi'
import { PizzaRosetteIcon } from '~/components/rosette/pizza/PizzaRosetteIcon'
import { PrivacySentimentDot } from '~/pages/privacy/PrivacySentimentDot'
import { cn } from '~/utils/cn'
import { sentimentToOpaqueBgColor } from '~/utils/sentiment'
import { ProjectSection } from '../ProjectSection'
import type { ProjectSectionProps } from '../types'

export interface PartiesSectionProps extends ProjectSectionProps {
  parties: ProjectParties
}

/**
 * Prototype of the rosette proposal: what each of the five parties around the
 * app can see, stop or take. The rosette shows one colour per party, the rows
 * below carry the verbs.
 */
export function PartiesSection({
  parties,
  ...sectionProps
}: PartiesSectionProps) {
  const values = getPartyRosetteValues(parties)
  return (
    <ProjectSection {...sectionProps}>
      <div className="flex items-center gap-4">
        <PizzaRosetteIcon
          values={values}
          className="size-16 shrink-0 md:size-20"
          background={false}
        />
        <p className="text-paragraph-15 md:text-paragraph-16">
          {PARTIES.intro}
        </p>
      </div>
      <ul className="mt-6 flex flex-col divide-y divide-divider">
        {parties.slices.map((slice) => (
          <li
            key={slice.id}
            id={getPartyBlockId(slice.id)}
            className="flex scroll-mt-24 flex-col gap-3 py-4 first:pt-0 last:pb-0 md:flex-row md:gap-6"
          >
            <div className="flex shrink-0 flex-col gap-1 md:w-56">
              <span className="flex items-center gap-2 font-bold text-heading-18">
                <PartyDot sentiment={slice.sentiment} size="md" />
                {slice.label}
              </span>
              <span className="font-medium text-label-value-15">
                {slice.value}
              </span>
              <span className="text-paragraph-13 text-secondary">
                {capitalize(slice.description)}
              </span>
            </div>
            <ul className="flex min-w-0 flex-1 flex-col gap-2">
              {slice.cells.map((cell) => (
                <li
                  key={cell.verb}
                  className="flex items-baseline gap-3 text-paragraph-15 md:text-paragraph-16"
                >
                  <span className="flex w-16 shrink-0 items-center gap-1.5 font-medium text-paragraph-12 uppercase tracking-wide">
                    <PartyDot sentiment={cell.sentiment} />
                    {PARTIES.verbs[cell.verb]}
                  </span>
                  <span>{cell.text}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </ProjectSection>
  )
}

/** A cell without a colour gets a grey dot, the rosette's own grey. */
function PartyDot({
  sentiment,
  size = 'sm',
}: {
  sentiment: PartySentiment
  size?: 'sm' | 'md'
}) {
  if (sentiment === 'neutral' || sentiment === 'UnderReview') {
    return (
      <span
        className={cn(
          'shrink-0 rounded-full',
          sentimentToOpaqueBgColor(sentiment),
          size === 'md' ? 'size-6' : 'size-5',
        )}
      />
    )
  }
  return <PrivacySentimentDot sentiment={sentiment} size={size} />
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}
