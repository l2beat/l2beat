/**
 * The tweakable hash and secret derivation (`formal/Scheme/Spec.lean`):
 * - `th(P, address, x) = keccak256(P | address | x)[0..N-1]` (18 bytes)
 * - `secrets(P, S, count, address) = chunks(shake256(P | address | S, count * N), N)`
 *
 * Separating public hashes (Keccak-256, suffix 0x01) from secret derivation
 * (SHAKE256, suffix 0x1f) ensures `SK.seed` never enters Keccak-256 and lets
 * one SHAKE256 call produce an entire WOTS+C key or FORS tree of secrets.
 */

import { concatBytes } from './bytes'
import { N } from './constants'
import { keccakPermutations, shake256Permutations } from './keccak'
import { splitDigests } from './types'

/** `H`: a 32-byte hash (Keccak-256). */
export type Hash = (input: Uint8Array) => Uint8Array

/** `Xof`: an extendable-output function (SHAKE256). */
export type Xof = (input: Uint8Array, length: number) => Uint8Array

/** `Secrets`: `count` secrets of `N` bytes from one SHAKE256 call at `address`. */
export type Secrets = (count: number, address: Uint8Array) => Uint8Array[]

/** `Trunc_r`: the first `r` bytes of a byte string. */
export function trunc(r: number, x: Uint8Array): Uint8Array {
  return x.slice(0, r)
}

/** `thInput`: the bytes one tweakable hash call hashes, `P | ADRS | payload`. */
export function thInput(
  pkSeed: Uint8Array,
  adrs: Uint8Array,
  payload: Uint8Array,
): Uint8Array {
  return concatBytes(pkSeed, adrs, payload)
}

/** `th(P, address, x) = Trunc_N(Keccak-256(P | address | x))`. */
export function th(
  H: Hash,
  pkSeed: Uint8Array,
  adrs: Uint8Array,
  payload: Uint8Array,
): Uint8Array {
  return trunc(N, H(thInput(pkSeed, adrs, payload)))
}

/** `secrets(P, S, count, address)`: `count` secrets from one SHAKE256 call, `N` bytes each. */
export function deriveSecrets(
  xof: Xof,
  pkSeed: Uint8Array,
  skSeed: Uint8Array,
): Secrets {
  return (count, adrs) =>
    splitDigests(xof(concatBytes(pkSeed, adrs, skSeed), count * N))
}

/** Hash calls and Keccak-f[1600] permutations made so far. */
export interface HashCount {
  hashCalls: number
  permutations: number
}

/**
 * Wraps `H` (Keccak-256) to count its calls and Keccak-f[1600] permutations,
 * optionally sharing a `HashCount` object with `countingXof`.
 */
export function countingHash(
  H: Hash,
  onCall?: (count: HashCount) => void,
  sharedCount?: HashCount,
): { H: Hash; count: HashCount } {
  const count: HashCount = sharedCount ?? { hashCalls: 0, permutations: 0 }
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

/** Wraps `Xof` (SHAKE256) to count its calls and Keccak-f[1600] permutations. */
export function countingXof(
  xof: Xof,
  onCall?: (count: HashCount) => void,
  sharedCount?: HashCount,
): { xof: Xof; count: HashCount } {
  const count: HashCount = sharedCount ?? { hashCalls: 0, permutations: 0 }
  return {
    count,
    xof: (input, length) => {
      count.hashCalls++
      count.permutations += shake256Permutations(input.length, length)
      const output = xof(input, length)
      onCall?.(count)
      return output
    },
  }
}
