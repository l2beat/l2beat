import { utcDay } from '../days'

/**
 * Ethereum's base fee over the 90 days to block 26,534,103 (1 Dec 2026), read
 * once with eth_feeHistory. A snapshot: nothing stores base fees per block yet,
 * so the page shows it as of its day until an indexer does.
 */
export const BASE_FEE_SNAPSHOT = {
  asOf: utcDay('2026-12-01'),
  days: 90,
  blocks: 648_000,
  medianGwei: 0.096,
  maxGwei: 252.75,
  maxDay: utcDay('2026-10-29'),
  /** Round values, with how many of the blocks went above each and the longest stretch above it */
  above: [
    { gwei: 5, blocks: 3_956, longestMinutes: 189 },
    { gwei: 20, blocks: 811, longestMinutes: 70 },
    { gwei: 50, blocks: 275, longestMinutes: 55 },
    { gwei: 300, blocks: 0, longestMinutes: 0 },
  ],
} as const

export type BaseFeeSnapshot = typeof BASE_FEE_SNAPSHOT

/** The 1-2-3-5 round value at or above the highest base fee: nothing would have waited */
function roundMaxBaseFee(maxGwei: number): number {
  const decade = 10 ** Math.floor(Math.log10(maxGwei))
  for (const step of [1, 2, 3, 5, 10]) {
    if (step * decade >= maxGwei) return step * decade
  }
  return 10 * decade
}

export type BaseFeeAdvice = BaseFeeSnapshot & { maxBaseFeeGwei: number }

export function getBaseFeeAdvice(): BaseFeeAdvice {
  return {
    ...BASE_FEE_SNAPSHOT,
    maxBaseFeeGwei: roundMaxBaseFee(BASE_FEE_SNAPSHOT.maxGwei),
  }
}
