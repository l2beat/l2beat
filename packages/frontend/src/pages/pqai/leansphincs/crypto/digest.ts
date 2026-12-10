/**
 * The message digest and the randomizer (`Digest.lean`). `H_msg` is MGF1 of
 * RFC 8017 on Keccak-256, and FIPS 205 Algorithm 19 splits its 34 bytes into
 * `md` (30 bytes: the 24 FORS leaves), `tree` (3 bytes, cut to 18 bits) and
 * `leaf` (1 byte), each read most significant bit first.
 */

import { concatBytes } from './bytes'
import {
  DIGEST_BYTES,
  DIGEST_CALLS,
  FORS_HEIGHT,
  FORS_TREES,
  HEIGHT,
  LEAF_INDEX_BYTES,
  LOWER_HEIGHT,
  MD_BYTES,
  N,
  SEED_TAG,
  TREE_INDEX_BYTES,
} from './constants'
import { type Hash, trunc } from './tweakableHash'
import { toByte, toInt } from './types'

/** `framedMessage`: `M' = 0x00 | 0x0b | "leanSPHINCS" | M`, 45 bytes (Algorithm 22, line 8). */
export function framedMessage(msg: Uint8Array): Uint8Array {
  return concatBytes(new Uint8Array([0, SEED_TAG.length]), SEED_TAG, msg)
}

/**
 * `prfMsg`: `R = PRF_msg(SK.prf, opt_rand, M') = Trunc_n(H(SK.prf | opt_rand | M'))`.
 * Signing passes `opt_rand = PK.seed`, so the input has 32 + 16 + 45 = 93 bytes.
 */
export function prfMsg(
  H: Hash,
  skPrf: Uint8Array,
  optRand: Uint8Array,
  msg: Uint8Array,
): Uint8Array {
  return trunc(N, H(concatBytes(skPrf, optRand, framedMessage(msg))))
}

/**
 * `H_msg(R, PK.seed, PK.root, M)` (`hMsg`): the first 34 bytes of two
 * Keccak-256 calls. Call `i` hashes `Z | BE_32(i)` with
 * `Z = R | PK.seed | PK.root | M`, 84 bytes, with no inner hash of `Z`.
 */
export function hMsg(
  H: Hash,
  rho: Uint8Array,
  pkSeed: Uint8Array,
  pkRoot: Uint8Array,
  msg: Uint8Array,
): Uint8Array {
  const z = concatBytes(rho, pkSeed, pkRoot, msg)
  const calls = Array.from({ length: DIGEST_CALLS }, (_, i) =>
    H(concatBytes(z, toByte(4, i))),
  )
  return trunc(DIGEST_BYTES, concatBytes(...calls))
}

/** `msbBit`: bit `p` of a byte string, most significant first; 0 past the end. */
export function msbBit(x: Uint8Array, p: number): number {
  return ((x[Math.floor(p / 8)] ?? 0) >> (7 - (p % 8))) % 2
}

/** `msbField`: the `width` bits from bit `offset`, most significant first, one integer of `base_2b`. */
export function msbField(x: Uint8Array, offset: number, width: number): number {
  let value = 0
  for (let j = 0; j < width; j++) value = 2 * value + msbBit(x, offset + j)
  return value
}

/** `digestLeaves`: `(s_0, ..., s_23) = base_2b(md, a, k)`, leaf `s_kappa` at bits `10 kappa` to `10 kappa + 9`. */
export function digestLeaves(d: Uint8Array): number[] {
  return Array.from({ length: FORS_TREES }, (_, kappa) =>
    msbField(d, FORS_HEIGHT * kappa, FORS_HEIGHT),
  )
}

/** `digestTree`: bytes 30 to 32 as a big-endian integer, cut to `h - h_0 = 18` bits. */
export function digestTree(d: Uint8Array): number {
  return (
    toInt(d.subarray(MD_BYTES, MD_BYTES + TREE_INDEX_BYTES)) %
    2 ** (HEIGHT - LOWER_HEIGHT)
  )
}

/** `digestLeaf`: byte 33, cut to `h_0 = 8` bits. */
export function digestLeaf(d: Uint8Array): number {
  const start = MD_BYTES + TREE_INDEX_BYTES
  return toInt(d.subarray(start, start + LEAF_INDEX_BYTES)) % 2 ** LOWER_HEIGHT
}

/** `digestIndex`: `idx = tree * 2^h_0 + leaf`, the bottom leaf the digest names, below 2^26. */
export function digestIndex(d: Uint8Array): number {
  return digestTree(d) * 2 ** LOWER_HEIGHT + digestLeaf(d)
}

export interface DigestFields {
  /** The leaf of each FORS tree, `s_0` to `s_23`, each below 1024. */
  leaves: number[]
  /** The bottom tree, below 2^18. */
  tree: number
  /** The leaf in that tree, below 2^8. */
  leaf: number
  /** `tree * 2^8 + leaf`, below 2^26. */
  idx: number
}

/** The fields a 34-byte digest names. Its bits 240 to 245 are not read (`digest_fields`). */
export function digestFields(d: Uint8Array): DigestFields {
  if (d.length !== DIGEST_BYTES) {
    throw new Error('A message digest has 34 bytes')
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
