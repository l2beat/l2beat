import type {
  PartyId,
  PartySentiment,
  PartyVerb,
  ProjectParties,
} from '@l2beat/config'
import type { RosetteValue } from '~/components/rosette/types'
import { PARTIES } from './partiesUi'

export const PARTY_INTRO =
  'Who can see your activity, stop you or take control?'

export const PARTY_RATING =
  'Each slice shows the worst rating for one role. The same operator can hold several roles.'

export const PARTY_RISK = {
  good: 'Low risk',
  warning: 'Limited protection',
  bad: 'High risk',
  neutral: 'Not applicable',
  UnderReview: 'Not reviewed',
} satisfies Record<PartySentiment, string>

export const PARTY_VERBS = {
  see: 'See',
  stop: 'Stop',
  take: 'Take',
} satisfies Record<PartyVerb, string>

/** Anchor of one party's block, which its rosette slice links. */
export function getPartyBlockId(id: PartyId): string {
  return `${PARTIES.sectionId}-${id}`
}

export interface PartyRosetteValue extends RosetteValue {
  id: PartyId
  href: string
  powers: Partial<
    Record<PartyVerb, { sentiment: PartySentiment; text: string }>
  >
}

/** One rosette slice per party, explained by the sentence of its worst cell. */
export function getPartyRosetteValues(
  parties: ProjectParties,
): PartyRosetteValue[] {
  return parties.slices.map((slice) => {
    const deciding =
      slice.cells.find((cell) => cell.verb === slice.verb) ?? slice.cells[0]
    return {
      id: slice.id,
      name: slice.label,
      powers: Object.fromEntries(
        slice.cells.map(({ verb, sentiment, text }) => [
          verb,
          { sentiment, text },
        ]),
      ),
      value: slice.value,
      sentiment: slice.sentiment,
      description: deciding?.text ?? '',
      href: `#${getPartyBlockId(slice.id)}`,
    }
  })
}
