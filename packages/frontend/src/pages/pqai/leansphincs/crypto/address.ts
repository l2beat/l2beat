/**
 * Addresses (`Address.lean`): every addressed hash of a key is
 * `H(PK.seed | ADRS | M)`, and the 32-byte address `ADRS` names the call site.
 * It is FIPS 205's address (§4.2), eight big-endian 32-bit words, with one more
 * type for the WOTS+C encoding.
 */

import { ADRS_LEN } from './constants'
import { type Layer, layerNumber, type OtsKey, otsKeyOfIndex } from './types'

/** What one hash call computes (`AdrsType`), in the order of their codes 0 to 7. */
export const ADRS_TYPES = [
  'wotsHash',
  'wotsPk',
  'tree',
  'forsTree',
  'forsRoots',
  'wotsPrf',
  'forsPrf',
  'wotsEnc',
] as const

export type AdrsType = (typeof ADRS_TYPES)[number]

/** `AdrsType.code`: FIPS 205's codes 0 to 6, and 7 for the WOTS+C encoding. */
export const ADRS_TYPE_CODE: Record<AdrsType, number> = {
  wotsHash: 0,
  wotsPk: 1,
  tree: 2,
  forsTree: 3,
  forsRoots: 4,
  wotsPrf: 5,
  forsPrf: 6,
  wotsEnc: 7,
}

/** The FIPS 205 name of each type; `WOTS_ENC` is leanSPHINCS's own. */
export const ADRS_TYPE_FIPS_NAME: Record<AdrsType, string> = {
  wotsHash: 'WOTS_HASH',
  wotsPk: 'WOTS_PK',
  tree: 'TREE',
  forsTree: 'FORS_TREE',
  forsRoots: 'FORS_ROOTS',
  wotsPrf: 'WOTS_PRF',
  forsPrf: 'FORS_PRF',
  wotsEnc: 'WOTS_ENC',
}

/**
 * `enc(l, tau, t, u_1, u_2, u_3)` (`encodeAdrs`): the 32 bytes of one address.
 * The fields take 4, 12, 4, 4, 4 and 4 bytes, big-endian. Each word keeps its
 * value modulo 2^32, and the tree modulo 2^64 in the low 8 of its 12 bytes.
 * `word2` is the chain address or tree height, `word3` the hash address or
 * tree index.
 */
export function encodeAdrs(
  layer: number,
  tree: number,
  typeCode: number,
  keyPair: number,
  word2: number,
  word3: number,
): Uint8Array {
  const out = new Uint8Array(ADRS_LEN)
  const view = new DataView(out.buffer)
  view.setUint32(0, layer)
  // Bytes 4 to 7 stay zero: the tree is a 64-bit value in a 96-bit field.
  view.setUint32(8, Math.floor(tree / 2 ** 32))
  view.setUint32(12, tree % 2 ** 32)
  view.setUint32(16, typeCode)
  view.setUint32(20, keyPair)
  view.setUint32(24, word2)
  view.setUint32(28, word3)
  return out
}

export interface DecodedAdrs {
  layer: number
  /** Exact below 2^53; every tree the scheme addresses is below 2^18. */
  tree: number
  typeCode: number
  /** `null` for a code above 7. */
  type: AdrsType | null
  keyPair: number
  word2: number
  word3: number
}

/** The six fields of an address, the inverse of `encodeAdrs` (`encodeAdrs_inj`). */
export function decodeAdrs(bytes: Uint8Array): DecodedAdrs {
  if (bytes.length !== ADRS_LEN) throw new Error('An address has 32 bytes')
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const typeCode = view.getUint32(16)
  return {
    layer: view.getUint32(0),
    tree:
      view.getUint32(4) * 2 ** 64 +
      view.getUint32(8) * 2 ** 32 +
      view.getUint32(12),
    typeCode,
    type: ADRS_TYPES[typeCode] ?? null,
    keyPair: view.getUint32(20),
    word2: view.getUint32(24),
    word3: view.getUint32(28),
  }
}

/** `adrs`: an address of a type in tree `tree` of a layer, with its last three words. */
export function adrs(
  type: AdrsType,
  layer: Layer,
  tree: number,
  keyPair: number,
  word2: number,
  word3: number,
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

/** `keyAdrs`: an address of a one-time key, its tree's with its leaf as the key pair. */
export function keyAdrs(
  type: AdrsType,
  key: OtsKey,
  word2: number,
  word3: number,
): Uint8Array {
  return adrs(type, key.layer, key.tree, key.leaf, word2, word3)
}

/** `ADRS_chain(K, i, mu) = enc(l, tau, 0, e, i, mu)`: the step of chain `i` from position `mu`. */
export function adrsChain(key: OtsKey, i: number, mu: number): Uint8Array {
  return keyAdrs('wotsHash', key, i, mu)
}

/** `ADRS_pk(K) = enc(l, tau, 1, e, 0, 0)`: the Merkle leaf of a one-time key. */
export function adrsPk(key: OtsKey): Uint8Array {
  return keyAdrs('wotsPk', key, 0, 0)
}

/** `ADRS_node(l, tau, z, j) = enc(l, tau, 2, 0, z, j)`: node `j` at height `z` of a tree. */
export function adrsNode(
  layer: Layer,
  tree: number,
  z: number,
  j: number,
): Uint8Array {
  return adrs('tree', layer, tree, 0, z, j)
}

/** `ADRS_prf(K, i) = enc(l, tau, 5, e, i, 0)`: the start of chain `i` of a one-time key. */
export function adrsPrf(key: OtsKey, i: number): Uint8Array {
  return keyAdrs('wotsPrf', key, i, 0)
}

/** `ADRS_enc(K) = enc(l, tau, 7, e, 0, 0)`: the digest a one-time key signs. */
export function adrsEnc(key: OtsKey): Uint8Array {
  return keyAdrs('wotsEnc', key, 0, 0)
}

/** `ADRS_fors(idx, z, j) = enc(0, tau, 3, e, z, j)`: a FORS leaf (`z = 0`) or node. */
export function adrsFors(idx: number, z: number, j: number): Uint8Array {
  return keyAdrs('forsTree', otsKeyOfIndex('bottom', idx), z, j)
}

/** `ADRS_roots(idx) = enc(0, tau, 4, e, 0, 0)`: the FORS public key of instance `idx`. */
export function adrsRoots(idx: number): Uint8Array {
  return keyAdrs('forsRoots', otsKeyOfIndex('bottom', idx), 0, 0)
}

/** `ADRS_fprf(idx, j) = enc(0, tau, 6, e, 0, j)`: the secret of the FORS leaf of tree index `j`. */
export function adrsFprf(idx: number, j: number): Uint8Array {
  return keyAdrs('forsPrf', otsKeyOfIndex('bottom', idx), 0, j)
}
