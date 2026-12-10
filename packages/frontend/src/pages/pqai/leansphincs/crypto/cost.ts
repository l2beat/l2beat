/**
 * Not in the Lean: the work key generation and signing do, counted in
 * Keccak-f[1600] permutations, so a page can show progress.
 */

import {
  CHAIN_LENGTH,
  COUNTER_LEN,
  DIGEST_CALLS,
  FORS_HEIGHT,
  FORS_TREES,
  FRAMED_LEN,
  HASH_LEN,
  LOWER_HEIGHT,
  MESSAGE_LEN,
  N,
  PREFIX_LEN,
  permutations,
  SEED_LEN,
  SEED_TAG,
  TARGET_SUM,
  TOP_HEIGHT,
  V,
} from './constants'
import { keccak256 } from './keccak'
import { countingHash, type Hash } from './tweakableHash'

/** `|C|`: the 64-digit strings of digit sum 128 (`card_digitStrings_code`). */
export const CODE_SIZE = 23195210617839120199658819909693679n

/** Counter trials one one-time signature needs on average, `2^128 / |C|`, about 14,670. */
export const EXPECTED_TRIALS = Number(2n ** 128n / CODE_SIZE)

const EXPAND = 2 * permutations(SEED_TAG.length + SEED_LEN + 1)
const PRF = permutations(PREFIX_LEN + SEED_LEN)
const NODE = permutations(PREFIX_LEN + 2 * N)
const OTS_LEAF =
  V * PRF +
  V * (CHAIN_LENGTH - 1) * permutations(PREFIX_LEN + N) +
  permutations(PREFIX_LEN + V * N)

/** One tree of the hypertree: `2^h` one-time keys and `2^h - 1` nodes. */
function treePermutations(height: number): number {
  return 2 ** height * OTS_LEAF + (2 ** height - 1) * NODE
}

/** Key generation: the key expansion and the top tree, 271,361. */
export const KEYGEN_PERMUTATIONS = EXPAND + treePermutations(TOP_HEIGHT)

/**
 * Signing without the counter searches: the key expansion, the top tree, the
 * randomizer, the digest, the 24 FORS trees with each opened secret derived
 * again, `T_k`, the bottom and middle trees, and per layer 64 chain starts and
 * the 128 chain steps a codeword reveals.
 */
export const SIGN_FIXED_PERMUTATIONS =
  EXPAND +
  treePermutations(TOP_HEIGHT) +
  permutations(HASH_LEN + N + FRAMED_LEN) +
  DIGEST_CALLS * permutations(3 * N + MESSAGE_LEN + COUNTER_LEN) +
  FORS_TREES *
    (PRF +
      2 ** FORS_HEIGHT * (PRF + permutations(PREFIX_LEN + N)) +
      (2 ** FORS_HEIGHT - 1) * NODE) +
  permutations(PREFIX_LEN + FORS_TREES * N) +
  2 * treePermutations(LOWER_HEIGHT) +
  3 * (V * PRF + TARGET_SUM * permutations(PREFIX_LEN + N))

/** One counter trial: a 68-byte encoding. */
export const TRIAL_PERMUTATIONS = permutations(PREFIX_LEN + N + COUNTER_LEN)

/**
 * Keccak-256, reporting the fraction of `expected` permutations done to
 * `onProgress` about every 4096 permutations, and never 1 before the caller
 * reports the end.
 */
export function progressHash(
  expected: number,
  onProgress?: (fraction: number) => void,
): Hash {
  if (!onProgress) return keccak256
  let next = 0
  return countingHash(keccak256, (count) => {
    if (count.permutations < next) return
    next = count.permutations + 4096
    onProgress(Math.min(count.permutations / expected, 0.99))
  }).H
}
