import type { PartyId, PartyVerb, ProjectParties } from '@l2beat/config'
import type { RosetteValue } from '~/components/rosette/types'

/** Wording of the parties section and its rosette, a prototype of the rosette proposal. */
export const PARTIES = {
  sectionId: 'parties',
  title: 'Five parties',
  rosetteTitle: 'Five parties',
  intro:
    'Three parties stand between you and your funds: the app, the servers it calls and whoever holds a key in the contracts. Two stand outside: the public and the codebreaker. Each row says what one of them can see, stop or take.',
  tooltip:
    'Five parties around every app: the app itself, its servers, the keyholders of its contracts, the public and the codebreaker. A slice takes the colour of the worst thing its party can do: see what the app hides, stop you, or take your funds.',
  verbs: { see: 'See', stop: 'Stop', take: 'Take' } satisfies Record<
    PartyVerb,
    string
  >,
} as const

/** Anchor of one party's block, which its rosette slice links. */
export function getPartyBlockId(id: PartyId): string {
  return `${PARTIES.sectionId}-${id}`
}

/** One rosette slice per party, explained by the sentence of its worst cell. */
export function getPartyRosetteValues(parties: ProjectParties): RosetteValue[] {
  return parties.slices.map((slice) => {
    const deciding =
      slice.cells.find((cell) => cell.verb === slice.verb) ?? slice.cells[0]
    return {
      name: slice.label,
      value: slice.value,
      sentiment: slice.sentiment,
      description: deciding?.text ?? '',
      href: `#${getPartyBlockId(slice.id)}`,
    }
  })
}
