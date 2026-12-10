/**
 * Key generation (`KeyGen.lean`, FIPS 205 Algorithm 18). The secret key is
 * `SK.seed` alone: two hashes of it under the scheme's name give `PK.seed`
 * and `SK.prf`, and it regenerates every chain, every FORS secret and the
 * public key.
 */

import { concatBytes } from './bytes'
import { N, SEED_LEN, SEED_TAG } from './constants'
import { KEYGEN_PERMUTATIONS, progressHash } from './cost'
import { SphincsError } from './errors'
import { encodePublicKey } from './serialization'
import { treeRoot } from './tree'
import { type Hash, type Prf, prf, trunc } from './tweakableHash'
import type { PublicKey } from './verify'

/** `ExpandedKey`: what `SK.seed` expands to. */
export interface ExpandedKey {
  /** The first 16 bytes of the hash under domain 0. */
  pkSeed: Uint8Array
  /** The whole 32-byte hash under domain 1, the key of `PRF_msg`. */
  skPrf: Uint8Array
}

/** `expandInput`: the 44 bytes `"leanSPHINCS" | SK.seed | BE_8(domain)`. */
export function expandInput(seed: Uint8Array, domain: number): Uint8Array {
  return concatBytes(SEED_TAG, seed, new Uint8Array([domain]))
}

/** `expandKey`: `PK.seed` from domain 0, then `SK.prf` from domain 1. */
export function expandKey(H: Hash, seed: Uint8Array): ExpandedKey {
  const pkSeed = trunc(N, H(expandInput(seed, 0)))
  const skPrf = H(expandInput(seed, 1))
  return { pkSeed, skPrf }
}

/** `publicKeyOf`: `PK.seed`, then the root of the top tree (`2^10` one-time keys). */
export function publicKeyOf(
  H: Hash,
  pkSeed: Uint8Array,
  secrets: Prf,
): PublicKey {
  return { pkSeed, root: treeRoot(H, pkSeed, secrets, 'top', 0) }
}

export interface KeyGenResult {
  /** `PK.seed | PK.root`, 32 bytes. */
  publicKey: Uint8Array
  pkSeed: Uint8Array
  root: Uint8Array
  /** Secret, like the seed: the key of `PRF_msg`. */
  skPrf: Uint8Array
}

/**
 * `Gen` (`keyGenWith` over Keccak-256): the public key of a 32-byte seed.
 * Builds the top tree, 271,361 permutations. `onProgress` gets the fraction
 * done.
 */
export function keyGen(
  seed: Uint8Array,
  onProgress?: (fraction: number) => void,
): KeyGenResult {
  if (seed.length !== SEED_LEN) {
    throw new SphincsError('badSeedSize', seed.length)
  }
  const H = progressHash(KEYGEN_PERMUTATIONS, onProgress)
  const key = expandKey(H, seed)
  const pk = publicKeyOf(H, key.pkSeed, prf(H, key.pkSeed, seed))
  onProgress?.(1)
  return {
    publicKey: encodePublicKey(pk),
    pkSeed: pk.pkSeed,
    root: pk.root,
    skPrf: key.skPrf,
  }
}
