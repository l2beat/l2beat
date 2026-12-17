/**
 * Key generation (`keygen` in `formal/Scheme/Spec.lean`). The secret key starts
 * from a 32-byte seed `S` and a pruning profile `b` (`10` standard, `20`
 * automated). One SHAKE256 call derives `P` (20 bytes) and `SK.prf` (32 bytes),
 * then the signer builds the first `2^b` leaves of the height-20 top tree and
 * replaces the `20 - b` sibling subtrees above height `b` with SHAKE256
 * surrogates. Because `b` enters the key-derivation call and surrogates, the
 * two profiles yield distinct public keys from the same seed.
 */

import { adrsKeys, adrsSurrogate } from './address'
import { concatBytes } from './bytes'
import {
  HASH_LEN,
  N,
  PROFILE_KEPT_HEIGHT,
  type Profile,
  SEED_LEN,
  SEED_TAG,
  TOP_HEIGHT,
} from './constants'
import { keygenPermutations, progressOracles } from './cost'
import { SphincsError } from './errors'
import type { Built } from './merkle'
import { encodePublicKey } from './serialization'
import { buildTree, nodeHash } from './tree'
import { deriveSecrets, type Hash, type Xof } from './tweakableHash'
import type { PublicKey } from './verify'

/** What `SK.seed` expands to under a pruning profile `b`. */
export interface ExpandedKey {
  /** `P` (`PK.seed`): the first 20 bytes of the SHAKE256 output. */
  pkSeed: Uint8Array
  /** `SK.prf`: the remaining 32 bytes, keying the initial randomizer `R0`. */
  skPrf: Uint8Array
}

/**
 * The 74-byte input to the `KEYS` SHAKE256 derivation:
 * `"leanSPHINCS" | 0x00^8 | b | adrs(0, 0, KEYS) | S`.
 */
export function expandInput(seed: Uint8Array, keptHeight: number): Uint8Array {
  return concatBytes(
    SEED_TAG,
    new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, keptHeight]),
    adrsKeys(),
    seed,
  )
}

/** Derive `P` (20 bytes) and `SK.prf` (32 bytes) in one SHAKE256 call. */
export function expandKey(
  xof: Xof,
  seed: Uint8Array,
  keptHeight: number,
): ExpandedKey {
  const out = xof(expandInput(seed, keptHeight), N + HASH_LEN)
  return {
    pkSeed: out.slice(0, N),
    skPrf: out.slice(N, N + HASH_LEN),
  }
}

/**
 * The full prepared `SecretKey` of `formal/Scheme/Spec.lean`: keeps the built
 * top-tree subtree (`2^b` leaves) and the `20 - b` surrogates so signing does
 * not rebuild the top tree on every signature.
 */
export interface SecretKey {
  seed: Uint8Array
  pkSeed: Uint8Array
  skPrf: Uint8Array
  root: Uint8Array
  profile: Profile
  keptHeight: number
  kept: Built<Uint8Array>
  surrogates: Uint8Array[]
}

export interface KeyGenResult {
  /** `P | PK.root`, 40 bytes. */
  publicKey: Uint8Array
  pkSeed: Uint8Array
  root: Uint8Array
  skPrf: Uint8Array
  secretKey: SecretKey
}

/** `keygen` over explicit `(H, xof)` oracles. */
export function keyGenWith(
  H: Hash,
  xof: Xof,
  seed: Uint8Array,
  profile: Profile = 'standard',
): { pk: PublicKey; secretKey: SecretKey } {
  const b = PROFILE_KEPT_HEIGHT[profile]
  const { pkSeed, skPrf } = expandKey(xof, seed, b)
  const secrets = deriveSecrets(xof, pkSeed, seed)
  const kept = buildTree(H, pkSeed, secrets, 'top', 0, b)
  const surrogates =
    b < TOP_HEIGHT ? secrets(TOP_HEIGHT - b, adrsSurrogate()) : []
  const node = nodeHash(H, pkSeed, 'top', 0)
  let root = kept.value
  for (let j = 0; j < surrogates.length; j++) {
    const surrogate = surrogates[j]
    if (!surrogate) continue
    root = node({ level: b + j + 1, index: 0 }, root, surrogate)
  }
  const pk: PublicKey = { pkSeed, root }
  return {
    pk,
    secretKey: {
      seed,
      pkSeed,
      skPrf,
      root,
      profile,
      keptHeight: b,
      kept,
      surrogates,
    },
  }
}

/**
 * Generate a leanSPHINCS key pair from a 32-byte seed. Defaults to the
 * `standard` pruning profile (`b = 10`, 1,024 kept top leaves, 628,748
 * permutations).
 */
export function keyGen(
  seed: Uint8Array,
  onProgress?: (fraction: number) => void,
  profile: Profile = 'standard',
): KeyGenResult {
  if (seed.length !== SEED_LEN) {
    throw new SphincsError('badSeedSize', seed.length)
  }
  const { H, xof } = progressOracles(keygenPermutations(profile), onProgress)
  const { pk, secretKey } = keyGenWith(H, xof, seed, profile)
  onProgress?.(1)
  return {
    publicKey: encodePublicKey(pk),
    pkSeed: pk.pkSeed,
    root: pk.root,
    skPrf: secretKey.skPrf,
    secretKey,
  }
}
