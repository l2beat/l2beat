/**
 * Byte conversions, the layers of the hypertree and where a one-time key sits
 * (`Types.lean`). Integers are read and written big-endian, as FIPS 205's
 * `toInt` and `toByte` do.
 */

import { concatBytes } from './bytes'
import { LOWER_HEIGHT, N, TOP_HEIGHT } from './constants'

/** `toInt(X, k)` (FIPS 205 Algorithm 2): the integer whose big-endian bytes these are. */
export function toInt(x: Uint8Array): number {
  let value = 0
  for (const byte of x) value = value * 256 + byte
  return value
}

/** `toByte(x, k)` (FIPS 205 Algorithm 3): the `k` low bytes of `x`, most significant first. */
export function toByte(k: number, x: number): Uint8Array {
  const out = new Uint8Array(k)
  let rest = x
  for (let i = k - 1; i >= 0; i--) {
    out[i] = rest % 256
    rest = Math.floor(rest / 256)
  }
  return out
}

/** The bytes of a list of digests, in order (`packDigests`). */
export function packDigests(ds: readonly Uint8Array[]): Uint8Array {
  return concatBytes(...ds)
}

/** Cut a byte field into consecutive chunks of `size` bytes (`splitChunks`). */
export function splitChunks(bytes: Uint8Array, size: number): Uint8Array[] {
  return Array.from({ length: bytes.length / size }, (_, i) =>
    bytes.slice(i * size, (i + 1) * size),
  )
}

/** Cut a byte field into consecutive 20-byte digests (`splitDigests`). */
export function splitDigests(bytes: Uint8Array): Uint8Array[] {
  return splitChunks(bytes, N)
}

/**
 * One of the three layers of the hypertree (`Layer`), counted from the bottom.
 * - bottom: 2^25 trees of height 5 (32 leaves), whose one-time keys sign FORS public keys.
 * - middle: 2^20 trees of height 5 (32 leaves), whose keys sign roots of bottom trees.
 * - top: one tree of height 20 (1,048,576 leaves), whose keys sign roots of middle trees.
 */
export type Layer = 'bottom' | 'middle' | 'top'

/** The layers from the bottom up, the order a signature and verification take. */
export const ALL_LAYERS: readonly Layer[] = ['bottom', 'middle', 'top']

/** `Layer.toNat`: the layer word of its addresses. */
export function layerNumber(layer: Layer): number {
  return layer === 'bottom' ? 0 : layer === 'middle' ? 1 : 2
}

/** `Layer.height`: `h_l`, the height of each tree of the layer. */
export function layerHeight(layer: Layer): number {
  return layer === 'top' ? TOP_HEIGHT : LOWER_HEIGHT
}

/** `Layer.below`: `beta_l`, the index bits below the layer. */
export function layerBelow(layer: Layer): number {
  return layer === 'bottom'
    ? 0
    : layer === 'middle'
      ? LOWER_HEIGHT
      : 2 * LOWER_HEIGHT
}

/** A one-time key `K = (l, tau, e)`: its layer, its tree, and its leaf (`OtsKey`). */
export interface OtsKey {
  layer: Layer
  tree: number
  leaf: number
}

/**
 * `position(idx, layer)` in `formal/Scheme/Spec.lean`: the key of a layer on
 * the way from 30-bit index `idx` up to the root. Bottom: tree `idx >> 5`,
 * leaf `idx mod 32`. Middle: tree `idx >> 10`, leaf `(idx >> 5) mod 32`. Top:
 * tree 0, leaf `idx >> 10`.
 */
export function otsKeyOfIndex(layer: Layer, idx: number): OtsKey {
  const below = layerBelow(layer)
  const height = layerHeight(layer)
  return {
    layer,
    tree: Math.floor(idx / 2 ** (below + height)),
    leaf: Math.floor(idx / 2 ** below) % 2 ** height,
  }
}
