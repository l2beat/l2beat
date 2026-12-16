/**
 * The cover attack on FORS under hypertree pruning (`formal/Scheme/Spec.lean`).
 * A key keeping `2^b` top-tree leaves (`b = 10` standard, `b = 18` automated)
 * signs with `2^(b + 10)` of the `2^28` FORS instances. A forger's random
 * digest lands inside that kept slice with probability `2^-(18 - b)`, and
 * wins if every one of its 16 chosen leaves was already revealed by an earlier
 * signature at that instance.
 */

import {
  FORS_HEIGHT,
  FORS_TREES,
  LOWER_HEIGHT,
  PROFILE_KEPT_HEIGHT,
  PROFILE_SIGNATURE_LIMIT,
  type Profile,
  TOP_HEIGHT,
} from './crypto/constants'

export const TARGET_BITS = 143

/** Proved single-user SUF-CMA signature limits at 143 bits (`Statements/Security.lean`). */
export const PROVED_LIMITS = PROFILE_SIGNATURE_LIMIT

/** Reachable FORS instances for a pruning profile (`2^(b + 10)`). */
export function reachableInstances(profile: Profile): number {
  return 2 ** (PROFILE_KEPT_HEIGHT[profile] + 2 * LOWER_HEIGHT)
}

/**
 * Bits of security at one FORS instance that signed `r` distinct messages:
 * minus log2 of the chance that a digest landing there hits only revealed
 * leaves, `(1 - (1 - 2^-a)^r)^k`.
 */
export function instanceBits(
  r: number,
  trees = FORS_TREES,
  height = FORS_HEIGHT,
): number {
  const miss = Math.log1p(-(2 ** -height))
  return (-trees * Math.log(-Math.expm1(r * miss))) / Math.LN2
}

/**
 * Bits of security against the FORS cover attack after `n` distinct messages
 * under `profile`: the `18 - b` pruning bits (digests landing on unkept
 * surrogate leaves cannot win a cover attack) plus the Poisson-averaged cover
 * bits across the `2^(b + 10)` reachable instances.
 */
export function coverBits(
  n: number,
  profile: Profile = 'standard',
  trees = FORS_TREES,
  height = FORS_HEIGHT,
): number {
  const keptB = PROFILE_KEPT_HEIGHT[profile]
  const instances = 2 ** (keptB + 2 * LOWER_HEIGHT)
  const mean = n / instances
  const logMean = Math.log(mean)
  const terms: number[] = []
  const last = Math.ceil(mean * 6 + 400)
  let logFactorial = 0
  let max = Number.NEGATIVE_INFINITY
  for (let r = 1; r <= last; r++) {
    logFactorial += Math.log(r)
    const logPoisson = -mean + r * logMean - logFactorial
    const term = logPoisson - instanceBits(r, trees, height) * Math.LN2
    terms.push(term)
    if (term > max) max = term
  }
  let sum = 0
  for (const t of terms) sum += Math.exp(t - max)
  const conditionalBits = -(max + Math.log(sum)) / Math.LN2
  return TOP_HEIGHT - keptB + conditionalBits
}

/** Most signatures for which the cover attack alone still needs at least 2^143 tries. */
export function coverLifetime(
  profile: Profile = 'standard',
  trees = FORS_TREES,
  height = FORS_HEIGHT,
): number {
  let low = 1
  let high = reachableInstances(profile) * 16
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2)
    if (coverBits(mid, profile, trees, height) >= TARGET_BITS) {
      low = mid
    } else {
      high = mid
    }
  }
  return low
}
