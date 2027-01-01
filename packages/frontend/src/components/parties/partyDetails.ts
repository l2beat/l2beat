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
  start: 'Start here',
  intro:
    'A rating moves to the colour shown once the change is live and we have checked it. Discuss a plan or report a change on',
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

interface PartyChange {
  text: string
  /** The one change of the project we would make first. */
  start: boolean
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

/**
 * Changes by party, the party to start with first. Powers that the same change
 * improves share one entry.
 */
export function getPartyImprovements(
  parties: ProjectParties,
): PartyMilestone[] {
  const milestones = getMilestones(parties)
  const isStart = ({ next, later }: PartyMilestone) =>
    [...next, ...later].some(({ start }) => start)
  return [
    ...milestones.filter(isStart),
    ...milestones.filter((milestone) => !isStart(milestone)),
  ]
}

function getMilestones(parties: ProjectParties): PartyMilestone[] {
  return parties.slices.flatMap(({ id, label, sentiment, cells }) => {
    const powers = cells.flatMap(
      ({ property, sentiment: from, improvement }) =>
        improvement ? [{ property, from, ...improvement }] : [],
    )
    if (powers.length === 0) return []
    const texts = [...new Set(powers.map((power) => power.text))]
    const changes = texts.map((text) => ({
      text,
      start: powers.some((power) => power.text === text && power.start),
      powers: powers
        .filter((power) => power.text === text)
        .map(({ property, from, to }) => ({ property, from, to })),
    }))
    changes.sort((a, b) => Number(b.start) - Number(a.start))
    const isNext = ({ powers }: PartyChange) =>
      powers.some(({ from }) => from === sentiment)
    const next = changes.filter(isNext)
    return [
      {
        id,
        label,
        from: sentiment,
        to: getWorst(
          cells.map(
            ({ property, sentiment }) =>
              next
                .flatMap((change) => change.powers)
                .find((power) => power.property === property)?.to ?? sentiment,
          ),
        ),
        next,
        later: changes.filter((change) => !isNext(change)),
      },
    ]
  })
}

/**
 * Says whether one change moves the slice or all under `next` are needed.
 * Undefined if another power keeps the slice where it is.
 */
export function getPartyStep({
  from,
  to,
  next,
}: Pick<PartyMilestone, 'from' | 'to' | 'next'>): string | undefined {
  if (from === to || (to !== 'good' && to !== 'warning')) return undefined
  const colour = to === 'good' ? 'green' : 'yellow'
  return next.length === 1
    ? `This change turns the slice ${colour}.`
    : `Together these changes turn the slice ${colour}.`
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
