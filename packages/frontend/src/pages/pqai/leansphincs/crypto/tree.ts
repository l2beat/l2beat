/**
 * The trees of the hypertree (`Tree.lean`, FIPS 205 §6): Merkle trees whose
 * leaves are one-time keys. Tree `tau` of layer `l` has nodes `X_{z,j}` for
 * `z <= h_l`, and the top tree's root is `PK.root`.
 */

import { adrsNode } from './address'
import { concatBytes } from './bytes'
import {
  type Built,
  build,
  climb,
  type NodeHash,
  type Position,
  root,
} from './merkle'
import { otsPublicLeaf } from './ots'
import { type Hash, type Prf, th } from './tweakableHash'
import { type Layer, layerHeight } from './types'

/** `nodeHash`: `X_{z,j} = H(PK.seed, ADRS_node(l, tau, z, j), X_{z-1,2j} | X_{z-1,2j+1})`. */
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

/** `leaves`: `X_{0,e}`, the leaf of one-time key `e` of tree `tree` of a layer. */
export function leaves(
  H: Hash,
  pkSeed: Uint8Array,
  prf: Prf,
  layer: Layer,
  tree: number,
): (e: number) => Uint8Array {
  return (e) => otsPublicLeaf(H, pkSeed, prf, { layer, tree, leaf: e })
}

/** `treeRoot`: the root of tree `tree` of a layer, its one node at the top height. */
export function treeRoot(
  H: Hash,
  pkSeed: Uint8Array,
  prf: Prf,
  layer: Layer,
  tree: number,
): Uint8Array {
  return root(
    nodeHash(H, pkSeed, layer, tree),
    leaves(H, pkSeed, prf, layer, tree),
    layerHeight(layer),
  )
}

/** `buildTree`: every node of tree `tree` of a layer, each computed once. */
export function buildTree(
  H: Hash,
  pkSeed: Uint8Array,
  prf: Prf,
  layer: Layer,
  tree: number,
): Built<Uint8Array> {
  return build(
    nodeHash(H, pkSeed, layer, tree),
    leaves(H, pkSeed, prf, layer, tree),
    { level: layerHeight(layer), index: 0 },
  )
}

/** `Tree.fold` (`fold`): the root a path leads to from the leaf of key `e`, as `xmss_pkFromSig` climbs. */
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
