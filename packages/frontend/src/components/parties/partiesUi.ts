import type { PartyId, PartyVerb, ProjectParties } from '@l2beat/config'
import type { RosetteValue } from '~/components/rosette/types'

/** Wording of the Powers section and its rosette, a prototype of the rosette proposal. */
export const PARTIES = {
  sectionId: 'powers',
  title: 'Powers',
  rosetteTitle: 'Powers',
  intro:
    'Who can see private activity, stop you from using the app or take control? Each slice shows one party’s strongest power. Taking control includes acting in your name or blocking your last exit.',
  tooltip:
    'Each slice shows one party’s strongest power. It can expose private information, prevent ordinary use or put funds at risk.',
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
