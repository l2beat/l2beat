import type {
  PartyId,
  PartyImprovement,
  PartyProperty,
  PartySentiment,
  PartySlice,
  ProjectParties,
} from '@l2beat/config'
import upperFirst from 'lodash/upperFirst'
import type { RosetteValue } from '~/components/rosette/types'
import { externalLinks } from '~/consts/externalLinks'
import { PARTIES } from './partiesUi'

export const PARTY_RATING =
  'Each slice is one party in the colour of its worst rating for privacy, liveness and safety.'

/** Explains the numbers beside the rosette in the summary. */
export const PARTY_COUNTS =
  'The numbers count the red and yellow ratings behind the slices, 11 per project. Fewer red ratings rank higher, then fewer yellow ones.'

/** Introduces the one action a project's ratings cover. */
export const PARTY_SCOPE_LABEL = 'Rated action'

export const PARTY_RATING_LINK = 'Rating rules'

export const PARTY_RISK = {
  good: 'Low risk',
  warning: 'Limited risk',
  bad: 'High risk',
  neutral: 'Not applicable',
  UnderReview: 'Not reviewed',
} satisfies Record<PartySentiment, string>

export const PARTY_PROPERTIES = {
  privacy: 'Privacy',
  liveness: 'Liveness',
  safety: 'Safety',
} satisfies Record<PartyProperty, string>

/** Copy of the improvements row, shared with the markdown alternate. */
export const IMPROVEMENTS = {
  detailsId: `${PARTIES.sectionId}-improvements`,
  title: 'Improvements',
  today: 'Rosette today',
  after: 'Rosette after these changes',
  later: 'Then',
  intro:
    'A rating moves to the colour shown once the change is live and we have checked it. Report a change on',
  report: {
    title: 'the forum',
    url: externalLinks.articles.privacyAdversariesFramework,
  },
} as const

/** Anchor of one party's block, which its rosette slice links. */
export function getPartyBlockId(id: PartyId): string {
  return `${PARTIES.sectionId}-${id}`
}

/** Who holds the position here, or who could in general. */
export function getPartyHolder({ who, description }: PartySlice): string {
  return who ?? upperFirst(description)
}

export interface PartyRosetteValue extends RosetteValue {
  id: PartyId
  href: string
  powers: Partial<
    Record<PartyProperty, { sentiment: PartySentiment; text: string }>
  >
}

/** The red and yellow ratings, which order the summary. */
export function countRatings(values: Pick<PartyRosetteValue, 'powers'>[]) {
  const ratings = values.flatMap(({ powers }) =>
    Object.values(powers).map((power) => power.sentiment),
  )
  const count = (sentiment: PartySentiment) =>
    ratings.filter((rating) => rating === sentiment).length
  return {
    red: count('bad'),
    yellow: count('warning'),
    open: count('UnderReview'),
    total: ratings.length - count('neutral'),
  }
}

/** The same numbers as a sentence for the project page. */
export function getRatingCount(parties: ProjectParties): string {
  const { red, yellow, total } = countRatings(getPartyRosetteValues(parties))
  return `${red} red and ${yellow} yellow of ${total} ratings.`
}

interface PartyChange {
  text: string
  powers: {
    property: PartyProperty
    from: PartySentiment
    to: PartyImprovement['to']
  }[]
}

interface PartyMilestone {
  id: PartyId
  label: string
  from: PartySentiment
  /** The colour of the slice once every change under `next` is live. */
  to: PartySentiment
  next: PartyChange[]
  /** Changes that improve a power without moving the slice yet. */
  later: PartyChange[]
}

/** Changes by party. Powers that the same change improves share one entry. */
export function getPartyImprovements(
  parties: ProjectParties,
): PartyMilestone[] {
  return parties.slices.flatMap(({ id, label, sentiment, cells }) => {
    const powers = cells.flatMap(
      ({ property, sentiment: from, improvement }) =>
        improvement ? [{ property, from, ...improvement }] : [],
    )
    if (powers.length === 0) return []
    const texts = [...new Set(powers.map((power) => power.text))]
    const changes = texts.map((text) => ({
      text,
      powers: powers
        .filter((power) => power.text === text)
        .map(({ property, from, to }) => ({ property, from, to })),
    }))
    const isNext = ({ powers }: PartyChange) =>
      powers.some(({ from }) => from === sentiment)
    return [
      {
        id,
        label,
        from: sentiment,
        to: getWorst(
          cells.map((cell) =>
            cell.sentiment === sentiment
              ? (cell.improvement?.to ?? cell.sentiment)
              : cell.sentiment,
          ),
        ),
        next: changes.filter(isNext),
        later: changes.filter((change) => !isNext(change)),
      },
    ]
  })
}

const WORST_FIRST: PartySentiment[] = [
  'bad',
  'warning',
  'UnderReview',
  'good',
  'neutral',
]

function getWorst(sentiments: PartySentiment[]): PartySentiment {
  return WORST_FIRST.find((s) => sentiments.includes(s)) ?? 'neutral'
}

/** The rosette once every listed change is live. */
export function getImprovedRosetteValues(
  parties: ProjectParties,
): RosetteValue[] {
  return parties.slices.map(({ label, cells }) => ({
    name: label,
    value: '',
    sentiment: getWorst(
      cells.map(({ sentiment, improvement }) => improvement?.to ?? sentiment),
    ),
  }))
}

/** One rosette slice per party, explained by the sentence of its worst cell. */
export function getPartyRosetteValues(
  parties: ProjectParties,
): PartyRosetteValue[] {
  return parties.slices.map((slice) => {
    const deciding =
      slice.cells.find((cell) => cell.property === slice.property) ??
      slice.cells[0]
    return {
      id: slice.id,
      name: slice.label,
      powers: Object.fromEntries(
        slice.cells.map(({ property, sentiment, text }) => [
          property,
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
