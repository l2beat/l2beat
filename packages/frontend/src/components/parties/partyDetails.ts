import type { PartyId, PartyVerb, ProjectParties } from '@l2beat/config'
import type { RosetteValue } from '~/components/rosette/types'
import { PARTIES } from './partiesUi'

export const PARTY_INTRO =
  'Who can see private activity, stop you from using the app or take control? Each slice shows one party’s strongest power. Taking control includes acting in your name or blocking your last exit.'

export const PARTY_VERBS = {
  see: 'See',
  stop: 'Stop',
  take: 'Take',
} satisfies Record<PartyVerb, string>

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
