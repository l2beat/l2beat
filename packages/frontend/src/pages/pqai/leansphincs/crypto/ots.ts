/**
 * WOTS+C one-time signatures (`Ots.lean`): 64 hash chains of 4 positions,
 * hashed as FIPS 205's WOTS+ (§5). Key `K = (l, tau, e)` signs a 16-byte
 * message `M` with the least counter `c` whose digest is a codeword, and
 * reveals chain `i` at the position its digit names.
 */

import { adrsChain, adrsEnc, adrsPk, adrsPrf } from './address'
import { at, concatBytes } from './bytes'
import { CHAIN_LENGTH, COUNTER_LEN, MAX_COUNTER_TRIALS, V } from './constants'
import { codeword } from './encoding'
import { type Hash, type Prf, th } from './tweakableHash'
import { type OtsKey, packDigests, toByte } from './types'
import { findFirst, chain as wotsChain } from './wots'

/** `chainStarts`: `C_{i,0} = PRF(PK.seed, SK.seed, ADRS_prf(K, i))`, chain 0 first. */
export function chainStarts(prf: Prf, key: OtsKey): Uint8Array[] {
  return Array.from({ length: V }, (_, i) => prf(adrsPrf(key, i)))
}

/** `chainStep`: `C_{i,mu+1} = F(PK.seed, ADRS_chain(K, i, mu), C_{i,mu})`. */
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

/** `chain`: walk chain `i` for `steps` steps from position `start`, FIPS 205's `chain`. */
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

/** `otsLeafHash`: `T_v(PK.seed, ADRS_pk(K), C_{0,3} | ... | C_{63,3})`, the key's Merkle leaf. */
export function otsLeafHash(
  H: Hash,
  pkSeed: Uint8Array,
  key: OtsKey,
  ends: readonly Uint8Array[],
): Uint8Array {
  return th(H, pkSeed, adrsPk(key), packDigests(ends))
}

/** `otsPublicLeaf`: the leaf of a key from its secrets, FIPS 205's `wots_pkGen`. */
export function otsPublicLeaf(
  H: Hash,
  pkSeed: Uint8Array,
  prf: Prf,
  key: OtsKey,
): Uint8Array {
  const starts = chainStarts(prf, key)
  const ends = starts.map((start, i) =>
    chain(H, pkSeed, key, i, 0, CHAIN_LENGTH - 1, start),
  )
  return otsLeafHash(H, pkSeed, key, ends)
}

/**
 * The digest inside `encode`: `D = Th(PK.seed, ADRS_enc(K), M | BE_32(c))`,
 * 68 bytes in all.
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

/** `Enc(K, M, c)` (`encode`): the codeword a counter gives a message, or `null`. */
export function encode(
  H: Hash,
  pkSeed: Uint8Array,
  key: OtsKey,
  msg: Uint8Array,
  counter: number,
): number[] | null {
  return codeword(encodingDigest(H, pkSeed, key, msg, counter))
}

/** `Internal.findCounter`: the first counter from `c`, of at most `fuel`, that gives a codeword. */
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
 * `Wots.sign(K, M)` (`otsSign`): the least counter `c < 2^32` whose encoding
 * is a codeword `x`, and chain `i` revealed at position `x_i`. `null` when no
 * counter gives a codeword.
 */
export function otsSign(
  H: Hash,
  pkSeed: Uint8Array,
  prf: Prf,
  key: OtsKey,
  msg: Uint8Array,
): { counter: number; chainValues: Uint8Array[] } | null {
  // Step 1: search the counter until the encoding is a codeword.
  const found = findCounter(H, pkSeed, key, msg, 0, MAX_COUNTER_TRIALS)
  if (found === null) return null
  // Step 2: reveal each chain at the position its digit names, chain 0 first.
  const x = found.codeword
  const starts = chainStarts(prf, key)
  const chainValues = starts.map((start, i) =>
    chain(H, pkSeed, key, i, 0, at(x, i), start),
  )
  return { counter: found.counter, chainValues }
}

/**
 * `Wots.leaf(K, M, c, y)` (`otsLeaf`): the leaf a claimed one-time signature
 * leads to, FIPS 205's `wots_pkFromSig`. `null` when the counter does not
 * encode the message as a codeword.
 */
export function otsLeaf(
  H: Hash,
  pkSeed: Uint8Array,
  key: OtsKey,
  msg: Uint8Array,
  counter: number,
  y: readonly Uint8Array[],
): Uint8Array | null {
  // Step 1: recompute the codeword.
  const x = encode(H, pkSeed, key, msg, counter)
  if (x === null) return null
  // Step 2: walk chain `i` from position `x_i` to position 3, chain 0 first.
  const ends = y.map((value, i) =>
    chain(H, pkSeed, key, i, at(x, i), CHAIN_LENGTH - 1 - at(x, i), value),
  )
  // Step 3: hash the ends into the leaf.
  return otsLeafHash(H, pkSeed, key, ends)
}
