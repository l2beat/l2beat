/**
 * The cover attack on FORS, as the design note's section on lifetimes states
 * it. A forger tries digests: each lands on a random FORS instance, and wins
 * when every one of its 24 leaves was revealed by an earlier signature from
 * that instance. The proved lifetime is 98.2% of where this attack reaches
 * 127 bits, so these figures are estimates for this one attack, not
 * proofs.
 */

import { FORS_HEIGHT, FORS_TREES, HEIGHT } from './crypto/constants'

export const INSTANCES = 2 ** HEIGHT
export const TARGET_BITS = 127

/** The lifetime the Lean proof gives for this configuration (`h26_layered`). */
export const PROVED_LIFETIME = 1_182_000_000

/**
 * The bits of security at one instance that signed `r` distinct messages:
 * minus log2 of the chance that a digest landing there hits only revealed
 * leaves, `(1 - (1 - 2^-a)^r)^k`.
 */
export function instanceBits(
  r: number,
  trees = FORS_TREES,
  height = FORS_HEIGHT,
) {
  const miss = Math.log1p(-(2 ** -height))
  return (-trees * Math.log(-Math.expm1(r * miss))) / Math.LN2
}

/**
 * The bits of security of a key that signed `n` distinct messages: minus log2
 * of the chance that one digest wins, averaged over how many times its
 * instance signed. Those counts are Poisson with mean `n / 2^26`.
 */
export function coverBits(n: number, trees = FORS_TREES, height = FORS_HEIGHT) {
  const mean = n / INSTANCES
  const logMean = Math.log(mean)
  const terms: number[] = []
  const last = Math.ceil(mean * 6 + 400)
  let logFactorial = 0
  for (let r = 1; r <= last; r++) {
    logFactorial += Math.log(r)
    const logPoisson = -mean + r * logMean - logFactorial
    terms.push(logPoisson - instanceBits(r, trees, height) * Math.LN2)
  }
  const max = Math.max(...terms)
  const sum = terms.reduce((s, t) => s + Math.exp(t - max), 0)
  return -(max + Math.log(sum)) / Math.LN2
}

/** The most signatures for which the cover attack still needs 2^127 tries. */
export function coverLifetime(trees = FORS_TREES, height = FORS_HEIGHT) {
  let low = 1
  let high = 2 ** 40
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2)
    if (coverBits(mid, trees, height) >= TARGET_BITS) {
      low = mid
    } else {
      high = mid
    }
  }
  return low
}
