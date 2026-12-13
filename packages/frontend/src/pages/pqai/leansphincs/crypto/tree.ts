/**
 * The Merkle trees of the hypertree (`treeNode` in `formal/Scheme/Spec.lean`):
 * leaves are WOTS+C one-time keys, and each internal node hashes its two
 * children under address type `TREE`.
 */

import { adrsNode } from './address'
import { concatBytes } from './bytes'
import {
  type Built,
  build,
  climb,
  type NodeHash,
  type Position,
} from './merkle'
import { otsPublicLeaf } from './ots'
import { type Hash, type Secrets, th } from './tweakableHash'
import { type Layer, layerHeight } from './types'

/** `treeNode`: hash two children into node `(z, i)` of tree `tree` on `layer`. */
export function nodeHash(
  H: Hash,
  pkSeed: Uint8Array,
  layer: Layer,
  tree: number,
): NodeHash<Uint8Array> {
  return (p: Position, left, right) =>
    th(
      H,
      pkSeed,
      adrsNode(layer, tree, p.level, p.index),
      concatBytes(left, right),
    )
}

/** The Merkle leaf of one-time key `e` in `tree` on `layer`. */
export function leaves(
  H: Hash,
  pkSeed: Uint8Array,
  secrets: Secrets,
  layer: Layer,
  tree: number,
): (e: number) => Uint8Array {
  return (e) => otsPublicLeaf(H, pkSeed, secrets, { layer, tree, leaf: e })
}

/**
 * Build a full Merkle subtree of height `height` (defaults to the full layer
 * height) starting at leaf 0 of `tree` on `layer`. Used for lower trees
 * (height 5) and for the kept subtree of height `b` (10 or 18) of the top tree.
 */
export function buildTree(
  H: Hash,
  pkSeed: Uint8Array,
  secrets: Secrets,
  layer: Layer,
  tree: number,
  height = layerHeight(layer),
): Built<Uint8Array> {
  return build(
    nodeHash(H, pkSeed, layer, tree),
    leaves(H, pkSeed, secrets, layer, tree),
    { level: height, index: 0 },
  )
}

/** Climb an authentication path `pi` from leaf `e` to the tree's root. */
export function fold(
  H: Hash,
  pkSeed: Uint8Array,
  layer: Layer,
  tree: number,
  e: number,
  leaf: Uint8Array,
  pi: readonly Uint8Array[],
): Uint8Array {
  return climb(
    nodeHash(H, pkSeed, layer, tree),
    { level: 0, index: e },
    leaf,
    pi,
  )
}
