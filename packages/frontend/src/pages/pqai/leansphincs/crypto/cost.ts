/**
 * Keccak-f[1600] permutation counts for key generation and signing
 * (`scripts/scheme.py` and `formal/Statements/Costs.lean`), so the page can
 * display exact numbers and show progress while running in the browser.
 */

import {
  CHAIN_LENGTH,
  COUNTER_LEN,
  FORS_HEIGHT,
  FORS_TREES,
  FRAMED_LEN,
  HASH_LEN,
  HEIGHT,
  LOWER_HEIGHT,
  N,
  PREFIX_LEN,
  PROFILE_KEPT_HEIGHT,
  type Profile,
  permutations,
  SEED_LEN,
  STANDARD_KEPT_HEIGHT,
  TARGET_SUM,
  TOP_HEIGHT,
  V,
} from './constants'
import { keccak256, shake256, shake256Permutations } from './keccak'
import {
  countingHash,
  countingXof,
  type Hash,
  type HashCount,
  type Xof,
} from './tweakableHash'

/** `|C|`: 36-digit base-16 strings whose digits sum to 340 (`n_sum(36, 16, 340)`). */
export const CODE_SIZE = 12971737023669964696945882972726250491320n

/** Expected counter trials per WOTS+C signature: `16^36 / |C|`, about 1,719. */
export const EXPECTED_TRIALS = Number(16n ** 36n) / Number(CODE_SIZE)

const STEP = permutations(PREFIX_LEN + N)
const NODE = permutations(PREFIX_LEN + 2 * N)
const KEYS_DERIVE = shake256Permutations(
  11 + 6 + 1 + 22 + SEED_LEN,
  N + HASH_LEN,
)
const WOTS_DERIVE = shake256Permutations(PREFIX_LEN + SEED_LEN, V * N)
const FORS_TREE_DERIVE = shake256Permutations(
  PREFIX_LEN + SEED_LEN,
  2 ** FORS_HEIGHT * N,
)
const WOTS_PK = permutations(PREFIX_LEN + V * N)
const OTS_LEAF = WOTS_DERIVE + V * (CHAIN_LENGTH - 1) * STEP + WOTS_PK

/** One Merkle tree of `height`: `2^height` one-time keys and `2^height - 1` nodes. */
function treePermutations(height: number): number {
  return 2 ** height * OTS_LEAF + (2 ** height - 1) * NODE
}

/**
 * Permutations of key generation for a profile keeping `2^b` top-tree leaves:
 * - Standard (`b = 10`): 565,258 permutations (556,041 hash calls)
 * - Automated (`b = 18`): 144,703,488 permutations (142,344,192 hash calls)
 */
export function keygenPermutations(profile: Profile = 'standard'): number {
  const b = PROFILE_KEPT_HEIGHT[profile]
  const surrogates =
    b < TOP_HEIGHT
      ? shake256Permutations(PREFIX_LEN + SEED_LEN, (TOP_HEIGHT - b) * N) +
        (TOP_HEIGHT - b) * NODE
      : 0
  return KEYS_DERIVE + treePermutations(b) + surrogates
}

/** Standard-profile key generation permutations: 565,258. */
export const KEYGEN_PERMUTATIONS = keygenPermutations('standard')

/** Automated-profile key generation permutations: 144,703,488. */
export const AUTOMATED_KEYGEN_PERMUTATIONS = keygenPermutations('automated')

/** Hypothetical single flat height-28 Merkle tree keygen permutations: ~148.2 billion. */
export const FLAT_TREE_KEYGEN_PERMUTATIONS =
  KEYS_DERIVE + treePermutations(HEIGHT)

/** Permutations to build the 1 middle and 1 bottom height-5 tree on demand at signing: 35,326. */
export const LOWER_TREES_SIGN_PERMUTATIONS = 2 * treePermutations(LOWER_HEIGHT)

/** Bytes of kept top-tree nodes and surrogates cached in `SecretKey`: 36,990 B (standard). */
export function secretKeyStateBytes(profile: Profile = 'standard'): number {
  const b = PROFILE_KEPT_HEIGHT[profile]
  return (2 ** (b + 1) - 1 + (TOP_HEIGHT - b)) * N
}

/** Expected permutations of grinding the randomizer `R` into the kept `2^b` top leaves. */
export function expectedGrindPermutations(
  profile: Profile = 'standard',
): number {
  return (
    2 ** (TOP_HEIGHT - PROFILE_KEPT_HEIGHT[profile]) *
    permutations(3 * N + FRAMED_LEN)
  )
}

/**
 * Fixed permutations of signing with a prepared `SecretKey` (excluding
 * randomizer grinding and WOTS+C counter trials):
 * initial randomizer + 16 FORS trees + FORS roots + 2 lower trees (h = 5)
 * + 3 WOTS+C secret derivations and chain walks (340 steps each) = 71,293.
 */
export const SIGN_FIXED_PERMUTATIONS =
  permutations(HASH_LEN + N + FRAMED_LEN) +
  FORS_TREES *
    (FORS_TREE_DERIVE +
      2 ** FORS_HEIGHT * STEP +
      (2 ** FORS_HEIGHT - 1) * NODE) +
  permutations(PREFIX_LEN + FORS_TREES * N) +
  2 * treePermutations(LOWER_HEIGHT) +
  3 * (WOTS_DERIVE + TARGET_SUM * STEP)

/** One WOTS+C counter trial: a 62-byte Keccak-256 call (1 permutation). */
export const TRIAL_PERMUTATIONS = permutations(PREFIX_LEN + N + COUNTER_LEN)

/** One randomizer grinding trial: a 132-byte digest call (1 permutation). */
export const GRIND_TRIAL_PERMUTATIONS = permutations(3 * N + FRAMED_LEN)

/** Expected total permutations for one standard-profile signature (with prepared key): ~76,707. */
export const EXPECTED_SIGN_PERMUTATIONS =
  SIGN_FIXED_PERMUTATIONS +
  expectedGrindPermutations('standard') +
  3 * EXPECTED_TRIALS * TRIAL_PERMUTATIONS

/** Default kept top-tree height for in-browser keygen and signing. */
export const DEFAULT_KEPT_HEIGHT = STANDARD_KEPT_HEIGHT

/**
 * Keccak-256 and SHAKE256 wrapped with a shared permutation counter to report
 * progress about every 4,096 permutations (never 1 until the caller finishes).
 */
export function progressOracles(
  expected: number,
  onProgress?: (fraction: number) => void,
): { H: Hash; xof: Xof; count: HashCount } {
  const count: HashCount = { hashCalls: 0, permutations: 0 }
  if (!onProgress) return { H: keccak256, xof: shake256, count }
  let next = 0
  const report = (c: HashCount) => {
    if (c.permutations < next) return
    next = c.permutations + 4096
    onProgress(Math.min(c.permutations / expected, 0.99))
  }
  return {
    count,
    H: countingHash(keccak256, report, count).H,
    xof: countingXof(shake256, report, count).xof,
  }
}
