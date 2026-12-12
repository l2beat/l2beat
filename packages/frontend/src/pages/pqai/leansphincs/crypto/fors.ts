/**
 * FORS (`formal/Scheme/Spec.lean`, FIPS 205 §8): the few-time signature under
 * each bottom leaf, 16 trees of 1,024 leaves. Instance `idx` sits at the bottom
 * key `(0, tree, leaf)`. Each tree derives all 1,024 of its leaf secrets in one
 * SHAKE256 call (`FORS_PRF`), hashes each into a leaf, and climbs to its root.
 */

import { adrsFors, adrsForsPrf, adrsRoots } from './address'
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
import { type Hash, type Secrets, th } from './tweakableHash'
import { packDigests } from './types'

/** The opening of one FORS tree at one leaf. */
export interface TreeOpening {
  /** The 18-byte secret of the leaf the digest picked. */
  secret: Uint8Array
  /** The leaf's 10 sibling hashes, from height 0 up. */
  path: Uint8Array[]
}

/** Tree index of node `j` at height `z` of FORS tree `kappa`. */
export function forsTreeIndex(kappa: number, z: number, j: number): number {
  return kappa * 2 ** (FORS_HEIGHT - z) + j
}

/** Derive all `2^10 = 1,024` leaf secrets of FORS tree `kappa` in one SHAKE256 call. */
export function forsTreeSecrets(
  secrets: Secrets,
  idx: number,
  kappa: number,
): Uint8Array[] {
  return secrets(2 ** FORS_HEIGHT, adrsForsPrf(idx, forsTreeIndex(kappa, 0, 0)))
}

/** Leaf hash of leaf `s` in FORS tree `kappa` from its secret. */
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

/** Internal node hash of FORS tree `kappa`. */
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

/** `FORS_ROOTS`: hash the 16 roots (tree 0 first) into the 18-byte FORS public key (328 B in). */
export function forsPkFromRoots(
  H: Hash,
  pkSeed: Uint8Array,
  idx: number,
  roots: readonly Uint8Array[],
): Uint8Array {
  return th(H, pkSeed, adrsRoots(idx), packDigests(roots))
}

/** Open FORS tree `kappa` at leaf `s`, returning the opening and the tree's root. */
export function treeOpen(
  H: Hash,
  pkSeed: Uint8Array,
  secrets: Secrets,
  idx: number,
  kappa: number,
  s: number,
): { opening: TreeOpening; root: Uint8Array } {
  const sk = forsTreeSecrets(secrets, idx, kappa)
  const tree: Built<Uint8Array> = build(
    forsNodeHash(H, pkSeed, idx, kappa),
    (j) => forsLeafHash(H, pkSeed, idx, kappa, j, at(sk, j)),
    { level: FORS_HEIGHT, index: 0 },
  )
  return {
    opening: { secret: at(sk, s), path: builtPath(tree, FORS_HEIGHT, s) },
    root: tree.value,
  }
}

/** `forsSign`: open all 16 FORS trees and compute the FORS public key. */
export function forsSign(
  H: Hash,
  pkSeed: Uint8Array,
  secrets: Secrets,
  idx: number,
  leaves: readonly number[],
): { openings: TreeOpening[]; key: Uint8Array } {
  const opened = Array.from({ length: FORS_TREES }, (_, kappa) =>
    treeOpen(H, pkSeed, secrets, idx, kappa, at(leaves, kappa)),
  )
  const key = forsPkFromRoots(
    H,
    pkSeed,
    idx,
    opened.map((o) => o.root),
  )
  return { openings: opened.map((o) => o.opening), key }
}

/** Recover the root of FORS tree `kappa` from its opening at leaf `s`. */
export function treeRecover(
  H: Hash,
  pkSeed: Uint8Array,
  idx: number,
  kappa: number,
  s: number,
  opening: TreeOpening,
): Uint8Array {
  const leaf = forsLeafHash(H, pkSeed, idx, kappa, s, opening.secret)
  return climb(
    forsNodeHash(H, pkSeed, idx, kappa),
    { level: 0, index: s },
    leaf,
    opening.path,
  )
}

/** `forsPkFromSig`: recover the FORS public key from all 16 openings. */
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
