import type { Bn254Evacuation } from '~/server/features/privacy/bn254-evacuation/getBn254Evacuation'
import { formatTimestamp } from '~/utils/dates'
import { reachesPastAdvisory } from './bn254Advisory'

// Shared by the page and its markdown.
export const BN254_EVACUATION_SCOPE =
  'Privacy protocols reviewed on ETHBEAT that verify proofs over the BN254 curve and whose value we track. This page does not assess the attack. It follows what the protocols hold and what has left them since the advisory.'

export const BN254_EVACUATION_DATA_NOTES = {
  heading: 'How to read the figures',
  paragraphs: [
    'Value secured is in USD, so its change since the advisory includes price moves as well as withdrawals.',
    'The change is measured from the last value data point before the advisory. Deposits and withdrawals count from the advisory itself, for the tokens we index in each protocol, up to where all of them have synced.',
  ],
}

/**
 * When each figure was measured, and why one is missing while data catches up.
 * Flows get their own date only when it differs from the value's.
 */
export function getFreshnessNote({
  tvsBaselineTimestamp,
  tvsLatestTimestamp,
  totals,
}: Bn254Evacuation) {
  const at = (timestamp: number) =>
    formatTimestamp(timestamp, { mode: 'datetime' })
  const parts: string[] = []
  if (tvsLatestTimestamp !== undefined) {
    parts.push(
      reachesPastAdvisory(tvsLatestTimestamp)
        ? `Value as of ${at(tvsLatestTimestamp)}${tvsBaselineTimestamp !== undefined ? `, against ${at(tvsBaselineTimestamp)}` : ''}.`
        : `Value data reaches ${at(tvsLatestTimestamp)}, before the advisory, so its change shows once the next data point lands.`,
    )
  }
  if (totals.flows && totals.flows.indexedUntil !== tvsLatestTimestamp) {
    parts.push(
      reachesPastAdvisory(totals.flows.indexedUntil)
        ? `Deposits and withdrawals counted to ${at(totals.flows.indexedUntil)}.`
        : `Deposits and withdrawals are indexed to ${at(totals.flows.indexedUntil)}, before the advisory.`,
    )
  }
  return parts.join(' ')
}
