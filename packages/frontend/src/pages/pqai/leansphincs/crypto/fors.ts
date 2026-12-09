/**
 * FORS (`Fors.lean`, FIPS 205 §8): the few-time signature under each bottom
 * leaf, 24 trees of 1024 leaves. Instance `idx` sits at the bottom key
 * `K_0(idx)`. A leaf is the hash of a secret; the message digest picks one
 * leaf per tree, and the signature reveals its secret and its 10 path nodes.
 * Node indices run across the trees: node `j` at height `z` of tree `kappa`
 * has tree index `kappa 2^(a - z) + j`.
 */

import { adrsFors, adrsFprf, adrsRoots } from './address'
import { at, concatBytes } from './bytes'
import { FORS_HEIGHT, FORS_TREES } from './constants'
import {
  type Built,
  build,
  builtPath,
  climb,
  type NodeHash,
  type Position,
} from './merkle'
import { type Hash, type Prf, th } from './tweakableHash'
import { packDigests } from './types'

/** `TreeOpening`: the opening of one FORS tree at one leaf. */
export interface TreeOpening {
  /** The secret of the leaf the digest picked. */
  secret: Uint8Array
  /** The leaf's 10 path nodes, from height 0 up. */
  path: Uint8Array[]
}

/** `forsTreeIndex`: the tree index of node `j` at height `z` of tree `kappa`. */
export function forsTreeIndex(kappa: number, z: number, j: number): number {
  return kappa * 2 ** (FORS_HEIGHT - z) + j
}

/** `forsSecret`: `sk_{kappa,s} = PRF(PK.seed, SK.seed, ADRS_fprf(idx, kappa 2^a + s))`. */
export function forsSecret(
  prf: Prf,
  idx: number,
  kappa: number,
  s: number,
): Uint8Array {
  return prf(adrsFprf(idx, forsTreeIndex(kappa, 0, s)))
}

/** `forsLeafHash`: `Y_{0,s} = F(PK.seed, ADRS_fors(idx, 0, kappa 2^a + s), sk_{kappa,s})`. */
export function forsLeafHash(
  H: Hash,
  pkSeed: Uint8Array,
  idx: number,
  kappa: number,
  s: number,
  secret: Uint8Array,
): Uint8Array {
  return th(H, pkSeed, adrsFors(idx, 0, forsTreeIndex(kappa, 0, s)), secret)
}

/** `forsNodeHash`: `Y_{z,j} = H(PK.seed, ADRS_fors(idx, z, kappa 2^(a-z) + j), Y_{z-1,2j} | Y_{z-1,2j+1})`. */
export function forsNodeHash(
  H: Hash,
  pkSeed: Uint8Array,
  idx: number,
  kappa: number,
): NodeHash<Uint8Array> {
  return (p: Position, left, right) =>
    th(
      H,
      pkSeed,
      adrsFors(idx, p.level, forsTreeIndex(kappa, p.level, p.index)),
      concatBytes(left, right),
    )
}

/** `forsLeaves`: `Y_{0,s}` computed from its secret. */
export function forsLeaves(
  H: Hash,
  pkSeed: Uint8Array,
  prf: Prf,
  idx: number,
  kappa: number,
): (s: number) => Uint8Array {
  return (s) =>
    forsLeafHash(H, pkSeed, idx, kappa, s, forsSecret(prf, idx, kappa, s))
}

/** `forsPkFromRoots`: `T_k` over the 24 roots, tree 0 first, the FORS public key. 432 bytes in. */
export function forsPkFromRoots(
  H: Hash,
  pkSeed: Uint8Array,
  idx: number,
  roots: readonly Uint8Array[],
): Uint8Array {
  return th(H, pkSeed, adrsRoots(idx), packDigests(roots))
}

/** `forsBuild`: every node of tree `kappa` of instance `idx`, each computed once. */
export function forsBuild(
  H: Hash,
  pkSeed: Uint8Array,
  prf: Prf,
  idx: number,
  kappa: number,
): Built<Uint8Array> {
  return build(
    forsNodeHash(H, pkSeed, idx, kappa),
    forsLeaves(H, pkSeed, prf, idx, kappa),
    { level: FORS_HEIGHT, index: 0 },
  )
}

/**
 * `treeOpen`: the opening of tree `kappa` at leaf `s`, with the tree's root.
 * The path is `P_z = Y_{z, floor(s / 2^z) xor 1}` for `z < 10`.
 */
export function treeOpen(
  H: Hash,
  pkSeed: Uint8Array,
  prf: Prf,
  idx: number,
  kappa: number,
  s: number,
): { opening: TreeOpening; root: Uint8Array } {
  const secret = forsSecret(prf, idx, kappa, s)
  const tree = forsBuild(H, pkSeed, prf, idx, kappa)
  return {
    opening: { secret, path: builtPath(tree, FORS_HEIGHT, s) },
    root: tree.value,
  }
}

/**
 * `Fors.sign(idx, s)` (`forsSign`): the opening of every tree at the leaf the
 * digest picked for it, tree 0 first, and the FORS public key.
 */
export function forsSign(
  H: Hash,
  pkSeed: Uint8Array,
  prf: Prf,
  idx: number,
  leaves: readonly number[],
): { openings: TreeOpening[]; key: Uint8Array } {
  const opened = Array.from({ length: FORS_TREES }, (_, kappa) =>
    treeOpen(H, pkSeed, prf, idx, kappa, at(leaves, kappa)),
  )
  const key = forsPkFromRoots(
    H,
    pkSeed,
    idx,
    opened.map((o) => o.root),
  )
  return { openings: opened.map((o) => o.opening), key }
}

/** `treeRecover`: the root of tree `kappa` an opening at leaf `s` leads to. */
export function treeRecover(
  H: Hash,
  pkSeed: Uint8Array,
  idx: number,
  kappa: number,
  s: number,
  opening: TreeOpening,
): Uint8Array {
  // Step 1: the leaf, from its revealed secret.
  const leaf = forsLeafHash(H, pkSeed, idx, kappa, s, opening.secret)
  // Step 2: climb from height 0 to the root.
  return climb(
    forsNodeHash(H, pkSeed, idx, kappa),
    { level: 0, index: s },
    leaf,
    opening.path,
  )
}

/** `Fors.recover(idx, s, openings)` (`forsRecover`): the FORS public key the openings lead to. */
export function forsRecover(
  H: Hash,
  pkSeed: Uint8Array,
  idx: number,
  leaves: readonly number[],
  openings: readonly TreeOpening[],
): Uint8Array {
  const roots = Array.from({ length: FORS_TREES }, (_, kappa) =>
    treeRecover(H, pkSeed, idx, kappa, at(leaves, kappa), at(openings, kappa)),
  )
  return forsPkFromRoots(H, pkSeed, idx, roots)
}
