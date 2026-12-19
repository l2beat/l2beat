/**
 * The 160-bit leanSPHINCS parameter set (`formal/Scheme/Spec.lean` in
 * ethereum/lean-sphincs): Keccak-256 + SHAKE256, n = 20 bytes, FORS of 17
 * trees of height 10, WOTS+C of 40 chains of 16 positions with target sum 375,
 * and three hypertree layers of heights 5, 5 and 20 (bottom to top).
 */

import { concatBytes } from './bytes'

// Hash and object sizes

/** `N`: the bytes of a hash value, of `P` (`PK.seed`) and of a Merkle node. */
export const N = 20
/** The bytes of a compressed address `ADRSc` (FIPS 205 §11.2): 1 + 8 + 1 + 4 + 4 + 4. */
export const ADRS_LEN = 22
/** The bytes before the payload of an addressed hash: `P | ADRS`. */
export const PREFIX_LEN = N + ADRS_LEN
/** `MSG_LEN`: the bytes of a message (in EIP-8141, the 40-byte SHAKE256 signing hash). */
export const MESSAGE_LEN = 40
/** The bytes of the randomizer `R`. */
export const RANDOMIZER_LEN = N
/** The bytes of `SK.seed`, the whole secret key. */
export const SEED_LEN = 32
/** `"leanSPHINCS"` in ASCII: prefix of the key-derivation SHAKE256 call. */
export const SEED_TAG: Uint8Array = new TextEncoder().encode('leanSPHINCS')
/** The 18-byte parameter-set context string. */
export const CONTEXT_STRING = 'leanSPHINCS:160-v1'
export const CONTEXT: Uint8Array = new TextEncoder().encode(CONTEXT_STRING)
/** FIPS 205 message framing under `CONTEXT`: `0x00 || len(CONTEXT) || CONTEXT` (20 bytes). */
export const FRAME: Uint8Array = concatBytes(
  new Uint8Array([0x00, CONTEXT.length]),
  CONTEXT,
)
/** The bytes of a WOTS+C counter, a big-endian 32-bit word. */
export const COUNTER_LEN = 4
/** The bytes of one Keccak-256 output, and of `SK.prf`. */
export const HASH_LEN = 32
/** The bytes of `FRAME | M`: 20 + 40 = 60 bytes. */
export const FRAMED_LEN = FRAME.length + MESSAGE_LEN

// WOTS+C

/** `w`: the bits of a chain digit (4-bit nibbles, 0..15). */
export const W = 4
/** `W`: the positions of one hash chain, `2^w = 16`, from 0 to 15. */
export const CHAIN_LENGTH = 16
/** `V`: the chains of one one-time key, `8n / w = 160 / 4 = 40`. */
export const V = 40
/** `T`: the digit sum of a codeword, which replaces the Winternitz checksum. */
export const TARGET_SUM = 375
/** Chain steps one verification walks per one-time signature, `(16 - 1) * 40 - 375 = 225`. */
export const CHAIN_HASHES = (CHAIN_LENGTH - 1) * V - TARGET_SUM
/** `ATTEMPTS`: every 32-bit counter (and randomizer search limit). */
export const MAX_COUNTER_TRIALS = 2 ** 32

// The hypertree

/** `h_2`: the height of the top layer's one tree. */
export const TOP_HEIGHT = 20
/** `h_0 = h_1`: the height of each tree on the two lower layers. */
export const LOWER_HEIGHT = 5
/** `d`: the layers of the hypertree. */
export const LAYERS = 3
/** `h = h_0 + h_1 + h_2`: the bits of an index (30). */
export const HEIGHT = TOP_HEIGHT + 2 * LOWER_HEIGHT

// Pruning profiles (`Profile` in `formal/Scheme/Spec.lean`)

export type Profile = 'standard' | 'automated'

/** Kept top-tree height `b` for each pruning profile: `2^b` leaves kept. */
export const PROFILE_KEPT_HEIGHT: Record<Profile, number> = {
  standard: 10,
  automated: 20,
}

export const STANDARD_KEPT_HEIGHT = PROFILE_KEPT_HEIGHT.standard
export const AUTOMATED_KEPT_HEIGHT = PROFILE_KEPT_HEIGHT.automated

/** Proved signature limits at 159 bits (`Statements/Security.lean`). */
export const PROFILE_SIGNATURE_LIMIT: Record<Profile, number> = {
  standard: 130_687,
  automated: 33_981_680,
}

export const STANDARD_SIGNATURE_LIMIT = PROFILE_SIGNATURE_LIMIT.standard
export const AUTOMATED_SIGNATURE_LIMIT = PROFILE_SIGNATURE_LIMIT.automated

// FORS

/** `K`: the trees of one FORS instance. */
export const FORS_TREES = 17
/** `A`: the height of each FORS tree, 1,024 leaves. */
export const FORS_HEIGHT = 10

// The message digest (`digest` in `formal/Scheme/Spec.lean`, 1 Keccak-256 call)

/** The bytes of the FORS leaves: `ceil(17 * 10 / 8) = 22` (6 unread low bits in byte 21). */
export const MD_BYTES = Math.ceil((FORS_TREES * FORS_HEIGHT) / 8)
/** The bytes of the tree index: `ceil((30 - 5) / 8) = 4` (7 unread top bits in byte 22). */
export const TREE_INDEX_BYTES = Math.ceil((HEIGHT - LOWER_HEIGHT) / 8)
/** The bytes of the bottom leaf index: `ceil(5 / 8) = 1` (3 unread top bits in byte 26). */
export const LEAF_INDEX_BYTES = Math.ceil(LOWER_HEIGHT / 8)
/** The bytes read from the 32-byte Keccak-256 digest: 27 (bytes 27..31 unused). */
export const DIGEST_READ_BYTES = MD_BYTES + TREE_INDEX_BYTES + LEAF_INDEX_BYTES
/** Full output length of the single Keccak-256 digest call: 32 bytes. */
export const DIGEST_BYTES = HASH_LEN
/** The Keccak-256 calls of `digest`: 1. */
export const DIGEST_CALLS = 1

// Serialized sizes

/** Bytes in a public key: `P` (`PK.seed`), then `PK.root` (40 bytes). */
export const PUB_KEY_SIZE = 2 * N
/** Bytes in one FORS tree's opening: the secret, then `A` path nodes (220 bytes). */
export const TREE_OPENING_SIZE = N + FORS_HEIGHT * N

/** Bytes in one layer's signature of height `height`: counter, chain values, path. */
export function layerSigSize(height: number): number {
  return COUNTER_LEN + V * N + height * N
}

/** Bytes in a signature: randomizer, FORS openings, then the three layers (6,772). */
export const SIG_SIZE =
  RANDOMIZER_LEN +
  FORS_TREES * TREE_OPENING_SIZE +
  2 * layerSigSize(LOWER_HEIGHT) +
  layerSigSize(TOP_HEIGHT)

// The cost of verification

/** The bytes Keccak-256 / SHAKE256 absorbs per permutation of Keccak-f[1600]. */
export const KECCAK_RATE = 136

/** The permutations Keccak-256 makes on `len` bytes: `floor(len / 136) + 1`. */
export function permutations(len: number): number {
  return Math.floor(len / KECCAK_RATE) + 1
}

/** The hash calls of one valid verification: 900. */
export const VERIFY_HASH_CALLS =
  DIGEST_CALLS +
  FORS_TREES * (1 + FORS_HEIGHT) +
  1 +
  LAYERS * (1 + CHAIN_HASHES + 1) +
  HEIGHT

/** The permutations of one valid verification, counted call by call: 920. */
export const VERIFY_PERMUTATIONS =
  DIGEST_CALLS * permutations(3 * N + FRAMED_LEN) +
  FORS_TREES *
    (permutations(PREFIX_LEN + N) +
      FORS_HEIGHT * permutations(PREFIX_LEN + 2 * N)) +
  permutations(PREFIX_LEN + FORS_TREES * N) +
  LAYERS * permutations(PREFIX_LEN + N + COUNTER_LEN) +
  LAYERS *
    (CHAIN_HASHES * permutations(PREFIX_LEN + N) +
      permutations(PREFIX_LEN + V * N)) +
  HEIGHT * permutations(PREFIX_LEN + 2 * N)
