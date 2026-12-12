/**
 * Compressed 22-byte addresses (`adrs` in `formal/Scheme/Spec.lean`, FIPS 205
 * `ADRSc` §11.2): layer (1 byte), tree (8 bytes), type (1 byte), key pair
 * (4 bytes), word 2 (4 bytes), and word 3 (4 bytes), all big-endian.
 */

import { ADRS_LEN } from './constants'
import { type Layer, layerNumber, type OtsKey, otsKeyOfIndex } from './types'

/** What one hash or SHAKE256 call computes, in the order of their codes 0 to 9. */
export const ADRS_TYPES = [
  'wotsHash',
  'wotsPk',
  'tree',
  'forsTree',
  'forsRoots',
  'wotsPrf',
  'forsPrf',
  'wotsEnc',
  'surrogate',
  'keys',
] as const

export type AdrsType = (typeof ADRS_TYPES)[number]

/** Codes 0 to 6 are FIPS 205's; 7 to 9 are leanSPHINCS's own. */
export const ADRS_TYPE_CODE: Record<AdrsType, number> = {
  wotsHash: 0,
  wotsPk: 1,
  tree: 2,
  forsTree: 3,
  forsRoots: 4,
  wotsPrf: 5,
  forsPrf: 6,
  wotsEnc: 7,
  surrogate: 8,
  keys: 9,
}

/** The spec name of each address type (`formal/Scheme/Spec.lean`). */
export const ADRS_TYPE_NAME: Record<AdrsType, string> = {
  wotsHash: 'CHAIN',
  wotsPk: 'WOTS_PK',
  tree: 'TREE',
  forsTree: 'FORS_TREE',
  forsRoots: 'FORS_ROOTS',
  wotsPrf: 'WOTS_PRF',
  forsPrf: 'FORS_PRF',
  wotsEnc: 'ENCODING',
  surrogate: 'SURROGATE',
  keys: 'KEYS',
}

/**
 * `adrs(layer, tree, typ, keypair, word2, word3)`: the 22 bytes of one
 * compressed address (`ADRSc`), big-endian.
 */
export function encodeAdrs(
  layer: number,
  tree: number,
  typeCode: number,
  keyPair = 0,
  word2 = 0,
  word3 = 0,
): Uint8Array {
  const out = new Uint8Array(ADRS_LEN)
  const view = new DataView(out.buffer)
  out[0] = layer & 0xff
  view.setUint32(1, Math.floor(tree / 2 ** 32))
  view.setUint32(5, tree >>> 0)
  out[9] = typeCode & 0xff
  view.setUint32(10, keyPair >>> 0)
  view.setUint32(14, word2 >>> 0)
  view.setUint32(18, word3 >>> 0)
  return out
}

export interface DecodedAdrs {
  layer: number
  /** Exact below 2^53; every tree the scheme addresses is below 2^23. */
  tree: number
  typeCode: number
  /** `null` for a code above 9. */
  type: AdrsType | null
  keyPair: number
  word2: number
  word3: number
}

/** The six fields of a 22-byte address, the inverse of `encodeAdrs`. */
export function decodeAdrs(bytes: Uint8Array): DecodedAdrs {
  if (bytes.length !== ADRS_LEN) throw new Error('An address has 22 bytes')
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const typeCode = bytes[9] ?? 0
  return {
    layer: bytes[0] ?? 0,
    tree: view.getUint32(1) * 2 ** 32 + view.getUint32(5),
    typeCode,
    type: ADRS_TYPES[typeCode] ?? null,
    keyPair: view.getUint32(10),
    word2: view.getUint32(14),
    word3: view.getUint32(18),
  }
}

/** An address of a type in tree `tree` of a layer, with its last three words. */
export function adrs(
  type: AdrsType,
  layer: Layer,
  tree: number,
  keyPair = 0,
  word2 = 0,
  word3 = 0,
): Uint8Array {
  return encodeAdrs(
    layerNumber(layer),
    tree,
    ADRS_TYPE_CODE[type],
    keyPair,
    word2,
    word3,
  )
}

/** An address of a one-time key, its tree's with its leaf as the key pair. */
export function keyAdrs(
  type: AdrsType,
  key: OtsKey,
  word2 = 0,
  word3 = 0,
): Uint8Array {
  return adrs(type, key.layer, key.tree, key.leaf, word2, word3)
}

/** `adrs(layer, tree, CHAIN, leaf, i, j)`: step `j` of chain `i`. */
export function adrsChain(key: OtsKey, i: number, j: number): Uint8Array {
  return keyAdrs('wotsHash', key, i, j)
}

/** `adrs(layer, tree, WOTS_PK, leaf)`: the Merkle leaf of a one-time key. */
export function adrsPk(key: OtsKey): Uint8Array {
  return keyAdrs('wotsPk', key, 0, 0)
}

/** `adrs(layer, tree, TREE, 0, z, i)`: node `i` at height `z` of a tree. */
export function adrsNode(
  layer: Layer,
  tree: number,
  z: number,
  i: number,
): Uint8Array {
  return adrs('tree', layer, tree, 0, z, i)
}

/** `adrs(layer, tree, WOTS_PRF, leaf)`: derives all `V` chain starts in one SHAKE256 call. */
export function adrsWotsPrf(key: OtsKey): Uint8Array {
  return keyAdrs('wotsPrf', key, 0, 0)
}

/** `adrs(layer, tree, ENCODING, leaf)`: the digest a one-time key signs. */
export function adrsEnc(key: OtsKey): Uint8Array {
  return keyAdrs('wotsEnc', key, 0, 0)
}

/** `adrs(0, tree, FORS_TREE, leaf, z, j)`: a FORS leaf (`z = 0`) or node. */
export function adrsFors(idx: number, z: number, j: number): Uint8Array {
  return keyAdrs('forsTree', otsKeyOfIndex('bottom', idx), z, j)
}

/** `adrs(0, tree, FORS_ROOTS, leaf)`: the FORS public key of instance `idx`. */
export function adrsRoots(idx: number): Uint8Array {
  return keyAdrs('forsRoots', otsKeyOfIndex('bottom', idx), 0, 0)
}

/** `adrs(0, tree, FORS_PRF, leaf, 0, c << A)`: derives all `2^A` leaf secrets of FORS tree `c`. */
export function adrsForsPrf(idx: number, firstLeafIndex: number): Uint8Array {
  return keyAdrs('forsPrf', otsKeyOfIndex('bottom', idx), 0, firstLeafIndex)
}

/** `adrs(2, 0, SURROGATE)`: derives the surrogate sibling nodes above the kept top-tree subtree. */
export function adrsSurrogate(): Uint8Array {
  return adrs('surrogate', 'top', 0, 0, 0, 0)
}

/** `adrs(0, 0, KEYS)`: derives `P` and `SK.prf` from `SK.seed`. */
export function adrsKeys(): Uint8Array {
  return adrs('keys', 'bottom', 0, 0, 0, 0)
}
