/**
 * Verification (`Verify.lean`, FIPS 205 Algorithm 20).
 * 1. Hash `R` and `M` into the digest `H_msg(R, PK.seed, PK.root, M)`, and
 *    read `idx` and the 24 FORS leaves from it.
 * 2. Recover the FORS public key `M_0 = Fors.recover(idx, s, openings)`.
 * 3. For `l = 0, 1, 2`: `X_l = Wots.leaf(K_l(idx), M_l, c_l, sigma_l)`, then
 *    `M_{l+1} = Tree.fold(K_l(idx), X_l, P_l)`.
 * 4. Accept when no `Wots.leaf` fails and `M_3` is `PK.root`.
 * A valid signature costs 491 hash calls and 515 Keccak-f[1600] permutations.
 */

import { bytesEqual } from './bytes'
import { MESSAGE_LEN } from './constants'
import { digestIndex, digestLeaves, hMsg } from './digest'
import { SphincsError } from './errors'
import { forsRecover, type TreeOpening } from './fors'
import { keccak256 } from './keccak'
import { otsLeaf } from './ots'
import { decodePublicKey, decodeSignature } from './serialization'
import { fold } from './tree'
import type { Hash } from './tweakableHash'
import { type Layer, otsKeyOfIndex } from './types'

/** `PublicKey`: `PK = (PK.seed, PK.root)`, 16 bytes each. */
export interface PublicKey {
  pkSeed: Uint8Array
  root: Uint8Array
}

/** `LayerSignature`: a one-time signature and the path of its key. */
export interface LayerSignature {
  /** The counter under which the signed message encodes to a codeword. */
  counter: number
  /** 64 values, chain `i` revealed at the position its digit names. */
  chainValues: Uint8Array[]
  /** The key's path from the leaf up: 8 nodes, or 10 on the top layer. */
  path: Uint8Array[]
}

/** `Signature`: the randomizer, the FORS openings, and one signature per layer. */
export interface Signature {
  randomizer: Uint8Array
  fors: TreeOpening[]
  bottom: LayerSignature
  middle: LayerSignature
  top: LayerSignature
}

/**
 * `layerRoot`: the root one layer's signature leads to from the message it
 * signs, or `null` when the counter does not encode the message as a codeword.
 */
export function layerRoot(
  H: Hash,
  pkSeed: Uint8Array,
  layer: Layer,
  idx: number,
  msg: Uint8Array,
  sig: LayerSignature,
): Uint8Array | null {
  const key = otsKeyOfIndex(layer, idx)
  // Recover the key's leaf from the one-time signature.
  const leaf = otsLeaf(H, pkSeed, key, msg, sig.counter, sig.chainValues)
  if (leaf === null) return null
  // Climb the key's path to its tree's root.
  return fold(H, pkSeed, layer, key.tree, key.leaf, leaf, sig.path)
}

/**
 * `Ver(PK, M, sigma)` over a hash `H` (`verifyWith`). A layer that fails ends
 * verification, before any later hash call.
 */
export function verifyWith(
  H: Hash,
  pk: PublicKey,
  msg: Uint8Array,
  sig: Signature,
): boolean {
  // Step 1: the digest names the index and the leaf of each FORS tree.
  const d = hMsg(H, sig.randomizer, pk.pkSeed, pk.root, msg)
  const idx = digestIndex(d)
  // Step 2: the openings lead to a FORS public key.
  const forsPk = forsRecover(H, pk.pkSeed, idx, digestLeaves(d), sig.fors)
  // Step 3: the bottom key signs the FORS public key.
  const bottomRoot = layerRoot(H, pk.pkSeed, 'bottom', idx, forsPk, sig.bottom)
  if (bottomRoot === null) return false
  // Step 4: the middle key signs the bottom root.
  const middleRoot = layerRoot(
    H,
    pk.pkSeed,
    'middle',
    idx,
    bottomRoot,
    sig.middle,
  )
  if (middleRoot === null) return false
  // Step 5: the top key signs the middle root.
  const root = layerRoot(H, pk.pkSeed, 'top', idx, middleRoot, sig.top)
  if (root === null) return false
  // Step 6: no layer failed, and the top root is the key's.
  return bytesEqual(root, pk.root)
}

/**
 * `Ver(PK, M, sigma)` (`verify`) on bytes, with Keccak-256. Throws
 * `SphincsError` when an input has the wrong length, as the EthLib vectors
 * reject it (output `null`); otherwise returns whether the signature verifies.
 */
export function verify(
  publicKey: Uint8Array,
  message: Uint8Array,
  signature: Uint8Array,
): boolean {
  const pk = decodePublicKey(publicKey)
  if (message.length !== MESSAGE_LEN) {
    throw new SphincsError('badMessageSize', message.length)
  }
  const sig = decodeSignature(signature)
  return verifyWith(keccak256, pk, message, sig)
}
