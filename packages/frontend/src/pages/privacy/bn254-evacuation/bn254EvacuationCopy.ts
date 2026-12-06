import type {
  Bn254Evacuation,
  Bn254EvacuationPool,
} from '~/server/features/privacy/bn254-evacuation/getBn254Evacuation'
import { formatTimestamp } from '~/utils/dates'
import { reachesPastAdvisory } from './bn254Advisory'

/**
 * The tracker's explanations, shared by the page and its markdown. The
 * examples come from the pools' own exit window ratings, so they follow the
 * reviews instead of restating them.
 */
export function getBn254EvacuationCopy(pools: Bn254EvacuationPool[]) {
  // Sorted by value, so each example is the pool with the most at stake.
  const immutable = pools.find((p) => p.exitWindow.value === 'Infinite')
  // A delayed path shows best what a finite window means.
  const finite =
    pools.find(
      (p) => p.exitWindow.value !== 'Infinite' && p.exitWindow.value !== 'None',
    ) ?? pools.find((p) => p.exitWindow.value !== 'Infinite')

  return {
    scope:
      'Privacy protocols reviewed on ETHBEAT that verify proofs over the BN254 curve and whose value we track. This page does not assess the attack. It follows what the protocols hold and what has left them since the advisory.',
    exitWindowHeading: 'Immutable and upgradeable pools',
    exitWindow: [
      `The exit window column is each pool's onchain exit window: how long users have before someone else can move their funds or block their exit. Where it is infinite${immutable ? `, as for ${immutable.name}` : ''}, no one can change the code that holds deposits, BN254 verifier included. If BN254 proofs can be forged there, withdrawing is the only protection deposits have.`,
      `Where it is finite, someone holds a permission over the contracts. For some pools that includes replacing the verifier, which can move it off BN254 but could also be used to take deposits.${finite ? ` ${finite.name}: ${finite.exitWindow.description}` : ''}`,
      'Each project page lists the contracts and permissions behind its rating.',
    ],
    dataHeading: 'How to read the figures',
    data: [
      'Value secured is in USD, so its change since the advisory includes price moves as well as withdrawals.',
      'The change is measured from the last value data point before the advisory. Deposits and withdrawals count from the advisory itself, for the tokens we index in each pool, up to where all of them have synced.',
    ],
  }
}

/** When each figure was measured, and why one is missing while data catches up. */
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
  if (totals.flows) {
    parts.push(
      reachesPastAdvisory(totals.flows.indexedUntil)
        ? `Deposits and withdrawals counted to ${at(totals.flows.indexedUntil)}.`
        : `Deposits and withdrawals are indexed to ${at(totals.flows.indexedUntil)}, before the advisory.`,
    )
  }
  return parts.join(' ')
}
