/**
 * Byte encodings of the public key and the signature (`Serialization.lean`,
 * FIPS 205 §9.1 and §9.2). Every field has a fixed size, so an encoding is the
 * fields concatenated, and decoding checks the total length only.
 *
 *     signature = [ R: 20 | FORS: 3740 | bottom: 904 | middle: 904 | top: 1204 ]
 *     FORS      = 17 openings, each [ secret: 20 | 10 path nodes: 200 ]
 *     layer     = [ counter: 4 | 40 chain values: 800 | h siblings: 20 h ]
 *
 * leanSPHINCS puts each layer's counter before its chain values.
 */

import { concatBytes } from './bytes'
import {
  COUNTER_LEN,
  FORS_TREES,
  LOWER_HEIGHT,
  layerSigSize,
  N,
  PUB_KEY_SIZE,
  RANDOMIZER_LEN,
  SIG_SIZE,
  TREE_OPENING_SIZE,
  V,
} from './constants'
import { SphincsError } from './errors'
import type { TreeOpening } from './fors'
import {
  type Layer,
  layerHeight,
  packDigests,
  splitChunks,
  splitDigests,
  toByte,
  toInt,
} from './types'
import type { LayerSignature, PublicKey, Signature } from './verify'

/** `encodePublicKey`: `P | PK.root`, 40 bytes. */
export function encodePublicKey(pk: PublicKey): Uint8Array {
  return concatBytes(pk.pkSeed, pk.root)
}

/** `treeOpeningBytes`: the 20-byte secret, then 10 path nodes from height 0 up. */
export function treeOpeningBytes(opening: TreeOpening): Uint8Array {
  return concatBytes(opening.secret, ...opening.path)
}

/** `encodeFors`: the 17 openings, tree 0 first, 3,740 bytes. */
export function encodeFors(openings: readonly TreeOpening[]): Uint8Array {
  return concatBytes(...openings.map(treeOpeningBytes))
}

/** `encodeLayerSignature`: `BE_32(c)`, the 40 chain values, then the siblings from the leaf up. */
export function encodeLayerSignature(sig: LayerSignature): Uint8Array {
  return concatBytes(
    toByte(COUNTER_LEN, sig.counter),
    packDigests(sig.chainValues),
    packDigests(sig.path),
  )
}

/** `encodeSignature`: 6,772 bytes. */
export function encodeSignature(sig: Signature): Uint8Array {
  return concatBytes(
    sig.randomizer,
    encodeFors(sig.fors),
    encodeLayerSignature(sig.bottom),
    encodeLayerSignature(sig.middle),
    encodeLayerSignature(sig.top),
  )
}

/** `decodePublicKey`: every 40-byte string is a public key. */
export function decodePublicKey(bytes: Uint8Array): PublicKey {
  if (bytes.length !== PUB_KEY_SIZE) {
    throw new SphincsError('badPublicKeySize', bytes.length)
  }
  return { pkSeed: bytes.slice(0, N), root: bytes.slice(N, 2 * N) }
}

/** `treeOpeningOfBytes`: one opening from its 220 bytes, the path at 20. */
export function treeOpeningOfBytes(bytes: Uint8Array): TreeOpening {
  return {
    secret: bytes.slice(0, N),
    path: splitDigests(bytes.subarray(N, TREE_OPENING_SIZE)),
  }
}

/** `decodeFors`: the 17 openings from the 3,740 bytes at an offset, tree `kappa` at `220 kappa`. */
export function decodeFors(bytes: Uint8Array, offset: number): TreeOpening[] {
  return splitChunks(
    bytes.subarray(offset, offset + FORS_TREES * TREE_OPENING_SIZE),
    TREE_OPENING_SIZE,
  ).map(treeOpeningOfBytes)
}

/** `decodeLayerSignature`: the counter, the 40 chain values at 4, the siblings at 804. */
export function decodeLayerSignature(
  layer: Layer,
  bytes: Uint8Array,
  offset: number,
): LayerSignature {
  const chains = offset + COUNTER_LEN
  const path = chains + V * N
  return {
    counter: toInt(bytes.subarray(offset, chains)),
    chainValues: splitDigests(bytes.subarray(chains, path)),
    path: splitDigests(bytes.subarray(path, path + layerHeight(layer) * N)),
  }
}

/** `forsOffset`: the FORS openings follow the randomizer, at 20. */
export const forsOffset = RANDOMIZER_LEN
/** `bottomOffset`: the bottom layer follows the 17 openings, at 3,760. */
export const bottomOffset = forsOffset + FORS_TREES * TREE_OPENING_SIZE
/** `middleOffset`: at 4,664. */
export const middleOffset = bottomOffset + layerSigSize(LOWER_HEIGHT)
/** `topOffset`: at 5,568; the top layer ends the signature. */
export const topOffset = middleOffset + layerSigSize(LOWER_HEIGHT)

/** `decodeSignature`: every 6,772-byte string decodes; decoding does not verify. */
export function decodeSignature(bytes: Uint8Array): Signature {
  if (bytes.length !== SIG_SIZE) {
    throw new SphincsError('badSignatureSize', bytes.length)
  }
  return {
    randomizer: bytes.slice(0, RANDOMIZER_LEN),
    fors: decodeFors(bytes, forsOffset),
    bottom: decodeLayerSignature('bottom', bytes, bottomOffset),
    middle: decodeLayerSignature('middle', bytes, middleOffset),
    top: decodeLayerSignature('top', bytes, topOffset),
  }
}
