import type {
  Bn254Evacuation,
  Bn254EvacuationProtocol,
} from '~/server/features/privacy/bn254-evacuation/getBn254Evacuation'
import { formatTimestamp } from '~/utils/dates'
import { reachesPastAdvisory } from './bn254Advisory'

// Shared by the page and its markdown.
export const BN254_EVACUATION_SCOPE =
  'Privacy protocols reviewed on ETHBEAT that verify proofs over the BN254 curve and whose value we track. This page does not assess the attack. It follows what the protocols hold and what has left them since the advisory.'

export const BN254_EVACUATION_DATA_NOTES = {
  heading: 'How to read the figures',
  paragraphs: [
    'Value secured is in USD, so its change since the advisory includes price moves as well as withdrawals.',
    'The change is measured from the last value data point before the advisory. Deposits and withdrawals count from the advisory itself, for the tokens we index in each protocol, up to the same time for every protocol. Where we do not index them, the table says so and the totals leave them out.',
  ],
}

/**
 * When each figure was measured, and which protocols the totals leave out while
 * data catches up. Flows get their own date only when it differs from the
 * value's.
 */
export function getFreshnessNote({
  protocols,
  baselineTimestamp,
  tvsTimestamp,
  flowsUntil,
}: Bn254Evacuation) {
  const at = (timestamp: number) =>
    formatTimestamp(timestamp, { mode: 'datetime' })
  const names = (included: (p: Bn254EvacuationProtocol) => boolean) =>
    protocols
      .filter(included)
      .map((p) => p.name)
      .join(', ')
  const parts: string[] = []

  if (tvsTimestamp !== undefined) {
    parts.push(
      reachesPastAdvisory(tvsTimestamp)
        ? `Value as of ${at(tvsTimestamp)}, against ${at(baselineTimestamp)}.`
        : `Value data reaches ${at(tvsTimestamp)}, before the advisory, so its change shows once the next data point lands.`,
    )
    const withoutValue = names((p) => p.tvs.current === undefined)
    if (withoutValue) parts.push(`Value leaves out ${withoutValue}: no data.`)
    const withoutBaseline = names(
      (p) => p.tvs.current !== undefined && p.tvs.atAdvisory === undefined,
    )
    if (withoutBaseline) {
      parts.push(
        `The change leaves out ${withoutBaseline}: no data at the advisory.`,
      )
    }
  }
  if (flowsUntil !== undefined) {
    if (flowsUntil !== tvsTimestamp) {
      parts.push(`Deposits and withdrawals counted to ${at(flowsUntil)}.`)
    }
    const awaiting = names((p) => p.flows === 'awaiting')
    if (awaiting) {
      parts.push(
        `Deposits and withdrawals leave out ${awaiting} until indexing reaches the advisory.`,
      )
    }
  }
  return parts.join(' ')
}
