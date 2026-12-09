/**
 * The tweakable hash (`TweakableHash.lean`): `Th` hashes `PK.seed | ADRS | M`
 * with Keccak-256 and keeps the first `n = 16` bytes. It is FIPS 205's `F`,
 * `H` and `T_l` alike, laid out as the SHAKE instances of FIPS 205 §11.1.
 *
 * As in the Lean, every definition that hashes takes the hash `H` as an
 * argument, so a caller can count the calls by passing `countingHash`.
 */

import { concatBytes } from './bytes'
import { N } from './constants'
import { keccakPermutations } from './keccak'

/** `H`: a hash with a 32-byte output. EthLib passes Keccak-256 (`hash`). */
export type Hash = (input: Uint8Array) => Uint8Array

/** A secret source `Prf`: `PRF(PK.seed, SK.seed, ADRS)` as a function of the address. */
export type Prf = (adrs: Uint8Array) => Uint8Array

/** `Trunc_r`: the first `r` bytes of a byte string. */
export function trunc(r: number, x: Uint8Array): Uint8Array {
  return x.slice(0, r)
}

/** `thInput`: the bytes one tweakable hash call hashes, `PK.seed | ADRS | M`. */
export function thInput(
  pkSeed: Uint8Array,
  adrs: Uint8Array,
  payload: Uint8Array,
): Uint8Array {
  return concatBytes(pkSeed, adrs, payload)
}

/** `Th(PK.seed, ADRS, M) = Trunc_n(H(PK.seed | ADRS | M))` (`th`). */
export function th(
  H: Hash,
  pkSeed: Uint8Array,
  adrs: Uint8Array,
  payload: Uint8Array,
): Uint8Array {
  return trunc(N, H(thInput(pkSeed, adrs, payload)))
}

/**
 * `PRF(PK.seed, SK.seed, ADRS) = Th(PK.seed, ADRS, SK.seed)` (`prf`), FIPS
 * 205's `PRF`. `SK.seed` has 32 bytes, so the input has 80 bytes.
 */
export function prf(H: Hash, pkSeed: Uint8Array, skSeed: Uint8Array): Prf {
  return (adrs) => th(H, pkSeed, adrs, skSeed)
}

/** Hash calls and Keccak-f[1600] permutations made so far. */
export interface HashCount {
  hashCalls: number
  permutations: number
}

/**
 * Not in the Lean: `H` wrapped to count its calls and permutations, and to
 * report the running count to an optional callback.
 */
export function countingHash(
  H: Hash,
  onCall?: (count: HashCount) => void,
): { H: Hash; count: HashCount } {
  const count: HashCount = { hashCalls: 0, permutations: 0 }
  return {
    count,
    H: (input) => {
      count.hashCalls++
      count.permutations += keccakPermutations(input.length)
      const output = H(input)
      onCall?.(count)
      return output
    },
  }
}
