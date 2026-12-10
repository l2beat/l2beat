/**
 * Byte encodings of the public key and the signature (`Serialization.lean`,
 * FIPS 205 §9.1 and §9.2). Every field has a fixed size, so an encoding is the
 * fields concatenated, and decoding checks the total length only.
 *
 *     signature = [ R: 16 | FORS: 4224 | bottom: 1156 | middle: 1156 | top: 1188 ]
 *     FORS      = 24 openings, each [ secret: 16 | 10 path nodes: 160 ]
 *     layer     = [ counter: 4 | 64 chain values: 1024 | h siblings: 16 h ]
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

/** `encodePublicKey`: `PK.seed | PK.root`, 32 bytes. */
export function encodePublicKey(pk: PublicKey): Uint8Array {
  return concatBytes(pk.pkSeed, pk.root)
}

/** `treeOpeningBytes`: the 16-byte secret, then 10 path nodes from height 0 up. */
export function treeOpeningBytes(opening: TreeOpening): Uint8Array {
  return concatBytes(opening.secret, ...opening.path)
}

/** `encodeFors`: the 24 openings, tree 0 first, 4224 bytes. */
export function encodeFors(openings: readonly TreeOpening[]): Uint8Array {
  return concatBytes(...openings.map(treeOpeningBytes))
}

/** `encodeLayerSignature`: `BE_32(c)`, the 64 chain values, then the siblings from the leaf up. */
export function encodeLayerSignature(sig: LayerSignature): Uint8Array {
  return concatBytes(
    toByte(COUNTER_LEN, sig.counter),
    packDigests(sig.chainValues),
    packDigests(sig.path),
  )
}

/** `encodeSignature`: 7740 bytes. */
export function encodeSignature(sig: Signature): Uint8Array {
  return concatBytes(
    sig.randomizer,
    encodeFors(sig.fors),
    encodeLayerSignature(sig.bottom),
    encodeLayerSignature(sig.middle),
    encodeLayerSignature(sig.top),
  )
}

/** `decodePublicKey`: every 32-byte string is a public key. */
export function decodePublicKey(bytes: Uint8Array): PublicKey {
  if (bytes.length !== PUB_KEY_SIZE) {
    throw new SphincsError('badPublicKeySize', bytes.length)
  }
  return { pkSeed: bytes.slice(0, N), root: bytes.slice(N, 2 * N) }
}

/** `treeOpeningOfBytes`: one opening from its 176 bytes, the path at 16. */
export function treeOpeningOfBytes(bytes: Uint8Array): TreeOpening {
  return {
    secret: bytes.slice(0, N),
    path: splitDigests(bytes.subarray(N, TREE_OPENING_SIZE)),
  }
}

/** `decodeFors`: the 24 openings from the 4224 bytes at an offset, tree `kappa` at `176 kappa`. */
export function decodeFors(bytes: Uint8Array, offset: number): TreeOpening[] {
  return splitChunks(
    bytes.subarray(offset, offset + FORS_TREES * TREE_OPENING_SIZE),
    TREE_OPENING_SIZE,
  ).map(treeOpeningOfBytes)
}

/** `decodeLayerSignature`: the counter, the chain values at 4, the siblings at 1028. */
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

/** `forsOffset`: the FORS openings follow the randomizer, at 16. */
export const forsOffset = RANDOMIZER_LEN
/** `bottomOffset`: the bottom layer follows the 24 openings, at 4240. */
export const bottomOffset = forsOffset + FORS_TREES * TREE_OPENING_SIZE
/** `middleOffset`: at 5396. */
export const middleOffset = bottomOffset + layerSigSize(LOWER_HEIGHT)
/** `topOffset`: at 6552; the top layer ends the signature. */
export const topOffset = middleOffset + layerSigSize(LOWER_HEIGHT)

/** `decodeSignature`: every 7740-byte string decodes; decoding does not verify. */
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
