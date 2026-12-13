/**
 * WOTS+C one-time signatures (`formal/Scheme/Spec.lean`): 36 hash chains of
 * 16 positions (0..15). Key `K = (l, tau, e)` signs an 18-byte value `M` with
 * the least 4-byte counter `c` whose 36 4-bit digits sum to `T = 340`, and
 * reveals chain `i` at the position its digit names.
 */

import { adrsChain, adrsEnc, adrsPk, adrsWotsPrf } from './address'
import { at, concatBytes } from './bytes'
import { CHAIN_LENGTH, COUNTER_LEN, MAX_COUNTER_TRIALS, V } from './constants'
import { codeword } from './encoding'
import { type Hash, type Secrets, th } from './tweakableHash'
import { type OtsKey, packDigests, toByte } from './types'
import { findFirst, chain as wotsChain } from './wots'

/** `wotsSecrets`: all `V = 36` chain starts from one SHAKE256 call. */
export function chainStarts(secrets: Secrets, key: OtsKey): Uint8Array[] {
  return secrets(V, adrsWotsPrf(key))
}

/** One step of chain `i` from position `mu` to `mu + 1`. */
export function chainStep(
  H: Hash,
  pkSeed: Uint8Array,
  key: OtsKey,
  i: number,
  mu: number,
  value: Uint8Array,
): Uint8Array {
  return th(H, pkSeed, adrsChain(key, i, mu), value)
}

/** Walk chain `i` for `steps` steps from position `start`. */
export function chain(
  H: Hash,
  pkSeed: Uint8Array,
  key: OtsKey,
  i: number,
  start: number,
  steps: number,
  value: Uint8Array,
): Uint8Array {
  if (start + steps >= CHAIN_LENGTH) throw new RangeError('Walk off the chain')
  return wotsChain(
    (mu, v) => chainStep(H, pkSeed, key, i, mu, v),
    start,
    steps,
    value,
  )
}

/** `WOTS_PK`: hash the 36 chain ends into the one-time key's Merkle leaf. */
export function otsLeafHash(
  H: Hash,
  pkSeed: Uint8Array,
  key: OtsKey,
  ends: readonly Uint8Array[],
): Uint8Array {
  return th(H, pkSeed, adrsPk(key), packDigests(ends))
}

/** `wotsPk`: the Merkle leaf of a one-time key from its secrets. */
export function otsPublicLeaf(
  H: Hash,
  pkSeed: Uint8Array,
  secrets: Secrets,
  key: OtsKey,
): Uint8Array {
  const starts = chainStarts(secrets, key)
  const ends = starts.map((start, i) =>
    chain(H, pkSeed, key, i, 0, CHAIN_LENGTH - 1, start),
  )
  return otsLeafHash(H, pkSeed, key, ends)
}

/**
 * The 18-byte prefix (144 bits = 36 4-bit digits) of
 * `Keccak-256(P | adrs(layer, tree, ENCODING, leaf) | M | BE_32(c))` (62 bytes in).
 */
export function encodingDigest(
  H: Hash,
  pkSeed: Uint8Array,
  key: OtsKey,
  msg: Uint8Array,
  counter: number,
): Uint8Array {
  return th(
    H,
    pkSeed,
    adrsEnc(key),
    concatBytes(msg, toByte(COUNTER_LEN, counter)),
  )
}

/** The 36-digit codeword a counter gives `msg`, or `null` if the digits do not sum to 340. */
export function encode(
  H: Hash,
  pkSeed: Uint8Array,
  key: OtsKey,
  msg: Uint8Array,
  counter: number,
): number[] | null {
  return codeword(encodingDigest(H, pkSeed, key, msg, counter))
}

/** The first counter from `c`, of at most `fuel`, whose digits sum to `TARGET_SUM`. */
export function findCounter(
  H: Hash,
  pkSeed: Uint8Array,
  key: OtsKey,
  msg: Uint8Array,
  c: number,
  fuel: number,
): { counter: number; codeword: number[] } | null {
  const found = findFirst(
    (counter) => encode(H, pkSeed, key, msg, counter),
    c,
    fuel,
  )
  return found && { counter: found.trial, codeword: found.value }
}

/**
 * `wotsSign`: the least counter `c < 2^32` whose digits sum to `T = 340`, and
 * chain `i` revealed at position `x_i`. Returns `null` if none is found.
 */
export function otsSign(
  H: Hash,
  pkSeed: Uint8Array,
  secrets: Secrets,
  key: OtsKey,
  msg: Uint8Array,
): { counter: number; chainValues: Uint8Array[] } | null {
  const found = findCounter(H, pkSeed, key, msg, 0, MAX_COUNTER_TRIALS)
  if (found === null) return null
  const x = found.codeword
  const starts = chainStarts(secrets, key)
  const chainValues = starts.map((start, i) =>
    chain(H, pkSeed, key, i, 0, at(x, i), start),
  )
  return { counter: found.counter, chainValues }
}

/**
 * `wotsPkFromSig`: the Merkle leaf a claimed one-time signature leads to, or
 * `null` when the counter's digits do not sum to `T = 340`.
 */
export function otsLeaf(
  H: Hash,
  pkSeed: Uint8Array,
  key: OtsKey,
  msg: Uint8Array,
  counter: number,
  y: readonly Uint8Array[],
): Uint8Array | null {
  const x = encode(H, pkSeed, key, msg, counter)
  if (x === null) return null
  const ends = y.map((value, i) =>
    chain(H, pkSeed, key, i, at(x, i), CHAIN_LENGTH - 1 - at(x, i), value),
  )
  return otsLeafHash(H, pkSeed, key, ends)
}
