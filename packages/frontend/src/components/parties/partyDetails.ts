import type {
  PartyId,
  PartyImprovement,
  PartySentiment,
  PartyVerb,
  ProjectParties,
} from '@l2beat/config'
import type { RosetteValue } from '~/components/rosette/types'
import { externalLinks } from '~/consts/externalLinks'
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

/** Copy of the improvements row, shared with the markdown alternate. */
export const IMPROVEMENTS = {
  detailsId: `${PARTIES.sectionId}-improvements`,
  getTitle: (projectName: string) => `What ${projectName} can improve`,
  intro:
    'Once a change is live and checked, its power gets the colour shown. Shipped one?',
  report: {
    title: 'Tell us on the forum',
    url: externalLinks.articles.privacyAdversariesFramework,
  },
} as const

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

interface PartyChange {
  text: string
  powers: {
    verb: PartyVerb
    from: PartySentiment
    to: PartyImprovement['to']
  }[]
}

/** Changes by party. Powers that the same change improves share one entry. */
export function getPartyImprovements(
  parties: ProjectParties,
): { id: PartyId; label: string; changes: PartyChange[] }[] {
  return parties.slices.flatMap(({ id, label, cells }) => {
    const powers = cells.flatMap(({ verb, sentiment: from, improvement }) =>
      improvement ? [{ verb, from, ...improvement }] : [],
    )
    if (powers.length === 0) return []
    const texts = [...new Set(powers.map((power) => power.text))]
    const changes = texts.map((text) => ({
      text,
      powers: powers
        .filter((power) => power.text === text)
        .map(({ verb, from, to }) => ({ verb, from, to })),
    }))
    return [{ id, label, changes }]
  })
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
