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

/** `|C|`: 40-digit base-16 strings whose digits sum to 375 (`n_sum(40, 16, 375)`). */
export const CODE_SIZE = 724418366804487518629039186501598504944906880n

/** Expected counter trials per WOTS+C signature: `16^40 / |C|`, about 2,017. */
export const EXPECTED_TRIALS = Number(16n ** 40n) / Number(CODE_SIZE)

const STEP = permutations(PREFIX_LEN + N)
const NODE = permutations(PREFIX_LEN + 2 * N)
const KEYS_DERIVE = shake256Permutations(
  11 + 8 + 1 + 22 + SEED_LEN,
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
 * - Standard (`b = 10`): 628,748 permutations
 * - Automated (`b = 20`): 643,825,664 permutations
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

/** Standard-profile key generation permutations: 628,748. */
export const KEYGEN_PERMUTATIONS = keygenPermutations('standard')

/** Automated-profile key generation permutations: 643,825,664. */
export const AUTOMATED_KEYGEN_PERMUTATIONS = keygenPermutations('automated')

/** Hypothetical single flat height-30 Merkle tree keygen permutations: ~659.3 billion. */
export const FLAT_TREE_KEYGEN_PERMUTATIONS =
  KEYS_DERIVE + treePermutations(HEIGHT)

/**
 * One-permutation Keccak-256 calls a second on one Apple M4 Pro core, rounded.
 * Key generation is mostly such short calls: a chain step hashes 62 bytes and a
 * tree node 82. Measured on 17 Dec 2026 with OpenSSL 4.1.0: `openssl speed
 * -seconds 3 -bytes 62 -evp KECCAK-256` gave 312 MB/s (5.0 million calls) and
 * `-bytes 82` gave 415 MB/s (5.1 million calls).
 */
const LAPTOP_HASHES_PER_SECOND = 5_000_000

/** Hashing time alone on that core: "126 ms", "2 minutes", "37 hours". */
export function laptopTime(permutations: number): string {
  const seconds = permutations / LAPTOP_HASHES_PER_SECOND
  if (seconds < 1) return `${Math.round(seconds * 1_000)} ms`
  if (seconds < 120) return `${Math.round(seconds)} seconds`
  if (seconds < 3_600) return `${Math.round(seconds / 60)} minutes`
  return `${Math.round(seconds / 3_600)} hours`
}

/** Permutations to build the 1 middle and 1 bottom height-5 tree on demand at signing: 39,294. */
export const LOWER_TREES_SIGN_PERMUTATIONS = 2 * treePermutations(LOWER_HEIGHT)

/** Bytes of kept top-tree nodes and surrogates cached in `SecretKey`: 41,140 B (standard). */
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
 * initial randomizer + 17 FORS trees + FORS roots + 2 lower trees (h = 5)
 * + 3 WOTS+C secret derivations and chain walks (375 steps each) = 77,807.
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

/** One WOTS+C counter trial: a 66-byte Keccak-256 call (1 permutation). */
export const TRIAL_PERMUTATIONS = permutations(PREFIX_LEN + N + COUNTER_LEN)

/** One randomizer grinding trial: a 120-byte digest call (1 permutation). */
export const GRIND_TRIAL_PERMUTATIONS = permutations(3 * N + FRAMED_LEN)

/** Expected total permutations for one standard-profile signature (with prepared key): ~84,883. */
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
