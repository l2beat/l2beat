/**
 * Signing (`Sign.lean`, FIPS 205 Algorithm 19): stateless and deterministic.
 * The digest picks the FORS instance `idx`, and each layer signs what the
 * layer below gives: the bottom key the FORS public key, the middle key the
 * root of bottom tree `idx >> 8`, the top key the root of middle tree
 * `idx >> 16`. One key must sign at most 2^30 messages.
 */

import { MESSAGE_LEN, SEED_LEN } from './constants'
import {
  EXPECTED_TRIALS,
  progressHash,
  SIGN_FIXED_PERMUTATIONS,
  TRIAL_PERMUTATIONS,
} from './cost'
import { digestIndex, digestLeaves, hMsg, prfMsg } from './digest'
import { SphincsError } from './errors'
import { forsSign } from './fors'
import { expandKey } from './keyGen'
import { type Built, builtPath } from './merkle'
import { otsSign } from './ots'
import { encodeSignature } from './serialization'
import { buildTree } from './tree'
import { type Hash, type Prf, prf } from './tweakableHash'
import { type Layer, layerHeight, otsKeyOfIndex } from './types'
import type { LayerSignature, Signature } from './verify'

/**
 * `signLayer`: the one-time signature of the layer's key on the way from
 * `idx` up, with the key's path read from its built tree. Throws when no
 * counter gives a codeword, with probability below `exp(-2^18)`.
 */
export function signLayer(
  H: Hash,
  pkSeed: Uint8Array,
  secrets: Prf,
  layer: Layer,
  idx: number,
  tree: Built<Uint8Array>,
  msg: Uint8Array,
): LayerSignature {
  const key = otsKeyOfIndex(layer, idx)
  const ots = otsSign(H, pkSeed, secrets, key, msg)
  if (ots === null) {
    throw new SphincsError('noAdmissibleEncoding', undefined, layer)
  }
  return {
    counter: ots.counter,
    chainValues: ots.chainValues,
    path: builtPath(tree, layerHeight(layer), key.leaf),
  }
}

/**
 * `signDerived`: sign from a source of secrets, `PK.seed`, the built top tree
 * (whose root is `PK.root`) and the randomizer `R`. Each tree is built once,
 * for both the key's path and the root the layer above signs.
 */
export function signDerived(
  H: Hash,
  secrets: Prf,
  pkSeed: Uint8Array,
  top: Built<Uint8Array>,
  rho: Uint8Array,
  msg: Uint8Array,
): Signature {
  // Step 1: the digest of the message under `R`.
  const d = hMsg(H, rho, pkSeed, top.value, msg)
  const idx = digestIndex(d)
  // Step 2: open the FORS instance at the digest's leaves.
  const fors = forsSign(H, pkSeed, secrets, idx, digestLeaves(d))
  // Step 3: sign up the hypertree, each layer what the layer below gives.
  const bottomTree = buildTree(
    H,
    pkSeed,
    secrets,
    'bottom',
    otsKeyOfIndex('bottom', idx).tree,
  )
  const bottom = signLayer(
    H,
    pkSeed,
    secrets,
    'bottom',
    idx,
    bottomTree,
    fors.key,
  )
  const middleTree = buildTree(
    H,
    pkSeed,
    secrets,
    'middle',
    otsKeyOfIndex('middle', idx).tree,
  )
  const middle = signLayer(
    H,
    pkSeed,
    secrets,
    'middle',
    idx,
    middleTree,
    bottomTree.value,
  )
  // The top key's tree is the one top tree, already built.
  const topSig = signLayer(
    H,
    pkSeed,
    secrets,
    'top',
    idx,
    top,
    middleTree.value,
  )
  return { randomizer: rho, fors: fors.openings, bottom, middle, top: topSig }
}

/** `Sign(SK, M)` over a hash `H` (`signWith`), FIPS 205's `slh_sign_internal`. */
export function signWith(
  H: Hash,
  seed: Uint8Array,
  msg: Uint8Array,
): Signature {
  // Step 1: the expanded key, then the top tree, for `PK.root` and the top path.
  const key = expandKey(H, seed)
  const secrets = prf(H, key.pkSeed, seed)
  const top = buildTree(H, key.pkSeed, secrets, 'top', 0)
  // Step 2: the randomizer, deterministic, with `opt_rand = PK.seed`.
  const rho = prfMsg(H, key.skPrf, key.pkSeed, msg)
  // Step 3: the digest, FORS and the three layers.
  return signDerived(H, secrets, key.pkSeed, top, rho, msg)
}

export interface SignResult {
  /** 7740 bytes. */
  signature: Uint8Array
  /** The counter of the bottom, middle and top layer. */
  counters: [number, number, number]
  /** The encodings each layer tried, `counter + 1`, since the search starts at 0. */
  trials: [number, number, number]
}

/**
 * `Sign(SK, M)` (`sign` over Keccak-256): sign a 32-byte message with the key
 * of a 32-byte seed. Rebuilds the top tree, the FORS instance and both lower
 * trees: 481,350 permutations plus one per counter trial, about 525,000 on
 * average. `onProgress` gets the fraction done, estimated with the average
 * counter search.
 */
export function sign(
  seed: Uint8Array,
  message: Uint8Array,
  onProgress?: (fraction: number) => void,
): SignResult {
  if (seed.length !== SEED_LEN) {
    throw new SphincsError('badSeedSize', seed.length)
  }
  if (message.length !== MESSAGE_LEN) {
    throw new SphincsError('badMessageSize', message.length)
  }
  const H = progressHash(
    SIGN_FIXED_PERMUTATIONS + 3 * EXPECTED_TRIALS * TRIAL_PERMUTATIONS,
    onProgress,
  )
  const sig = signWith(H, seed, message)
  onProgress?.(1)
  const counters: [number, number, number] = [
    sig.bottom.counter,
    sig.middle.counter,
    sig.top.counter,
  ]
  return {
    signature: encodeSignature(sig),
    counters,
    trials: [counters[0] + 1, counters[1] + 1, counters[2] + 1],
  }
}
