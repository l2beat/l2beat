/**
 * The message digest and randomizer (`digest` in `formal/Scheme/Spec.lean`).
 * `digest(R, P, root, m)` is a single Keccak-256 call over
 * `R | P | root | FRAME | m` (120 bytes, 1 permutation). Bytes 0..21 hold the
 * 17 FORS leaf indices (10 bits each, 170 bits; low 6 bits of byte 21 unread),
 * bytes 22..25 mod 2^25 hold the 25-bit bottom tree index (7 top bits unread),
 * and byte 26 mod 2^5 holds the 5-bit bottom leaf index (3 top bits unread).
 * Bytes 27..31 are unread.
 */

import { concatBytes } from './bytes'
import {
  DIGEST_BYTES,
  FORS_HEIGHT,
  FORS_TREES,
  FRAME,
  HEIGHT,
  LEAF_INDEX_BYTES,
  LOWER_HEIGHT,
  MD_BYTES,
  N,
  TREE_INDEX_BYTES,
} from './constants'
import { type Hash, trunc } from './tweakableHash'
import { toInt } from './types'

/** `FRAME | m`: 20-byte FIPS 205 context frame followed by the 40-byte message (60 bytes). */
export function framedMessage(msg: Uint8Array): Uint8Array {
  return concatBytes(FRAME, msg)
}

/**
 * Initial randomizer `R0 = Trunc_N(Keccak-256(SK.prf | P | FRAME | m))`
 * (112 bytes in, 1 permutation). When `b < 20`, signing increments `R` modulo
 * `2^(8N)` until the top leaf lands in `[0, 2^b)`.
 */
export function initialRandomizer(
  H: Hash,
  skPrf: Uint8Array,
  pkSeed: Uint8Array,
  msg: Uint8Array,
): Uint8Array {
  return trunc(N, H(concatBytes(skPrf, pkSeed, framedMessage(msg))))
}

/**
 * `digest`: `Keccak-256(R | P | root | FRAME | m)` (120 bytes, 1 permutation).
 * Returns the full 32-byte Keccak-256 output; bytes 0..26 are read.
 */
export function hMsg(
  H: Hash,
  rho: Uint8Array,
  pkSeed: Uint8Array,
  pkRoot: Uint8Array,
  msg: Uint8Array,
): Uint8Array {
  return H(concatBytes(rho, pkSeed, pkRoot, framedMessage(msg)))
}

/** `msbBit`: bit `p` of a byte string, most significant first; 0 past the end. */
export function msbBit(x: Uint8Array, p: number): number {
  return ((x[Math.floor(p / 8)] ?? 0) >> (7 - (p % 8))) % 2
}

/** `msbField`: the `width` bits from bit `offset`, most significant first. */
export function msbField(x: Uint8Array, offset: number, width: number): number {
  let value = 0
  for (let j = 0; j < width; j++) value = 2 * value + msbBit(x, offset + j)
  return value
}

/** The 17 FORS leaf indices, 10 bits each from bytes 0..21, MSB first. */
export function digestLeaves(d: Uint8Array): number[] {
  return Array.from({ length: FORS_TREES }, (_, kappa) =>
    msbField(d, FORS_HEIGHT * kappa, FORS_HEIGHT),
  )
}

/** Bytes 22..25 as a big-endian integer, cut to `30 - 5 = 25` bits (7 top bits unread). */
export function digestTree(d: Uint8Array): number {
  return (
    toInt(d.subarray(MD_BYTES, MD_BYTES + TREE_INDEX_BYTES)) %
    2 ** (HEIGHT - LOWER_HEIGHT)
  )
}

/** Byte 26, cut to `5` bits (3 top bits unread). */
export function digestLeaf(d: Uint8Array): number {
  const start = MD_BYTES + TREE_INDEX_BYTES
  return toInt(d.subarray(start, start + LEAF_INDEX_BYTES)) % 2 ** LOWER_HEIGHT
}

/** `index = tree * 2^5 + leaf`, the 30-bit hypertree leaf index, below 2^30. */
export function digestIndex(d: Uint8Array): number {
  return digestTree(d) * 2 ** LOWER_HEIGHT + digestLeaf(d)
}

export interface DigestFields {
  /** The leaf of each FORS tree, `s_0` to `s_16`, each below 1,024. */
  leaves: number[]
  /** The bottom tree, below 2^25. */
  tree: number
  /** The leaf in that tree, below 2^5 (32). */
  leaf: number
  /** `tree * 32 + leaf`, below 2^30. */
  idx: number
}

/** The fields a 32-byte digest names. Bits 170..182, 208..210 and bytes 27..31 are unread. */
export function digestFields(d: Uint8Array): DigestFields {
  if (d.length !== DIGEST_BYTES) {
    throw new Error(`A message digest has ${DIGEST_BYTES} bytes`)
  }
  const tree = digestTree(d)
  const leaf = digestLeaf(d)
  return {
    leaves: digestLeaves(d),
    tree,
    leaf,
    idx: tree * 2 ** LOWER_HEIGHT + leaf,
  }
}
