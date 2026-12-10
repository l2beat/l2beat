/**
 * The leanSPHINCS parameter set (`Constants.lean`): lifetime 2^30,
 * Keccak-256, FORS of 24 trees of height 10, WOTS+C of 64 chains of 4
 * positions with target sum 128, and three layers of heights 8, 8 and 10.
 */

// Hash and object sizes

/** `n`: the bytes of a hash value, of `PK.seed` and of a Merkle node. */
export const N = 16
/** The bytes of an address `ADRS`: eight 32-bit words (FIPS 205 §4.2). */
export const ADRS_LEN = 32
/** The bytes before the payload of an addressed hash: `PK.seed | ADRS`. */
export const PREFIX_LEN = N + ADRS_LEN
/** The message is a 256-bit message hash; the caller hashes the real message. */
export const MESSAGE_LEN = 32
/** The bytes of the randomizer `R`. */
export const RANDOMIZER_LEN = N
/** The bytes of `SK.seed`, the whole secret key. */
export const SEED_LEN = 32
/** `"leanSPHINCS"` in ASCII: hashed before `SK.seed`, and the context of `PRF_msg`. */
export const SEED_TAG: Uint8Array = new TextEncoder().encode('leanSPHINCS')
/** The bytes of a WOTS+C counter, a big-endian 32-bit word. */
export const COUNTER_LEN = 4
/** The bytes of one Keccak-256 output, and of `SK.prf`. */
export const HASH_LEN = 32
/** The bytes of `M' = 0x00 | len(ctx) | ctx | M`, the framed message of `PRF_msg`. */
export const FRAMED_LEN = 2 + SEED_TAG.length + MESSAGE_LEN

// WOTS+C

/** `w`: the bits of a chain position. */
export const W = 2
/** The positions of one hash chain, `2^w = 4`, from 0 to 3. */
export const CHAIN_LENGTH = 4
/** `v`: the chains of one one-time key, `8n / w`. */
export const V = 64
/** `T`: the digit sum of a codeword, which replaces the Winternitz checksum. */
export const TARGET_SUM = 128
/** Chain steps one verification walks per one-time signature, `(2^w - 1) v - T`. */
export const CHAIN_HASHES = 64
/** `C_max`: every 32-bit counter. */
export const MAX_COUNTER_TRIALS = 2 ** 32

// The hypertree

/** `h_2`: the height of the top layer's one tree. */
export const TOP_HEIGHT = 10
/** `h_0 = h_1`: the height of each tree on the two lower layers. */
export const LOWER_HEIGHT = 8
/** `d`: the layers of the hypertree. */
export const LAYERS = 3
/** `h = h_0 + h_1 + h_2`: the bits of an index. */
export const HEIGHT = TOP_HEIGHT + 2 * LOWER_HEIGHT

// FORS

/** `k`: the trees of one FORS instance. */
export const FORS_TREES = 24
/** `a`: the height of each FORS tree, 1024 leaves. */
export const FORS_HEIGHT = 10

// The message digest (FIPS 205 Algorithm 19 splits it into whole bytes)

/** The bytes of `md`, the FORS leaves: `ceil(k a / 8) = 30`. */
export const MD_BYTES = Math.ceil((FORS_TREES * FORS_HEIGHT) / 8)
/** The bytes of the tree index: `ceil((h - h_0) / 8) = 3`. */
export const TREE_INDEX_BYTES = Math.ceil((HEIGHT - LOWER_HEIGHT) / 8)
/** The bytes of the bottom leaf index: `ceil(h_0 / 8) = 1`. */
export const LEAF_INDEX_BYTES = Math.ceil(LOWER_HEIGHT / 8)
/** `m`: the bytes of `H_msg`, 34. */
export const DIGEST_BYTES = MD_BYTES + TREE_INDEX_BYTES + LEAF_INDEX_BYTES
/** The Keccak-256 calls of `H_msg`, `ceil(m / 32) = 2`. */
export const DIGEST_CALLS = Math.ceil(DIGEST_BYTES / HASH_LEN)

// The signature limit

/** The signatures one key may make. The signer does not count; the caller must. */
export const SIGNATURE_LIMIT = 2 ** 30

// Serialized sizes

/** Bytes in a public key: `PK.seed`, then `PK.root`. */
export const PUB_KEY_SIZE = 2 * N
/** Bytes in one FORS tree's opening: the secret, then `a` path nodes. */
export const TREE_OPENING_SIZE = N + FORS_HEIGHT * N

/** Bytes in one layer's signature of height `height`: counter, chain values, path. */
export function layerSigSize(height: number): number {
  return COUNTER_LEN + V * N + height * N
}

/** Bytes in a signature: randomizer, FORS openings, then the three layers. */
export const SIG_SIZE =
  RANDOMIZER_LEN +
  FORS_TREES * TREE_OPENING_SIZE +
  2 * layerSigSize(LOWER_HEIGHT) +
  layerSigSize(TOP_HEIGHT)

// The cost of verification

/** The bytes Keccak-256 absorbs per permutation of Keccak-f[1600]. */
export const KECCAK_RATE = 136

/** The permutations Keccak-256 makes on `len` bytes: `floor(len / 136) + 1`. */
export function permutations(len: number): number {
  return Math.floor(len / KECCAK_RATE) + 1
}

/** The permutations of one verification, counted call by call: 515. */
export const VERIFY_PERMUTATIONS =
  DIGEST_CALLS * permutations(3 * N + MESSAGE_LEN + COUNTER_LEN) +
  FORS_TREES *
    (permutations(PREFIX_LEN + N) +
      FORS_HEIGHT * permutations(PREFIX_LEN + 2 * N)) +
  permutations(PREFIX_LEN + FORS_TREES * N) +
  LAYERS * permutations(PREFIX_LEN + N + COUNTER_LEN) +
  LAYERS * (CHAIN_HASHES + permutations(PREFIX_LEN + V * N)) +
  HEIGHT * permutations(PREFIX_LEN + 2 * N)
