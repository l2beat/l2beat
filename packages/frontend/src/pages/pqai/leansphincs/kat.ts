import { fromHex } from './crypto/bytes'
import { SIGN_FIXED_PERMUTATIONS, TRIAL_PERMUTATIONS } from './crypto/cost'
import kat from './crypto/kat.json'
import { decodeSignature } from './crypto/serialization'

/**
 * EthLib's known answer, from an independent implementation: the key of
 * `SK.seed[i] = 37 i + 11 mod 256` signing `M[i] = 7 i + 3`.
 */
export const KAT = {
  seed: fromHex(kat.seed),
  publicKey: fromHex(kat.publicKey),
  message: fromHex(kat.message),
  signature: fromHex(kat.signature),
}

const decoded = decodeSignature(KAT.signature)

/** The counter of the bottom, middle and top layer. */
export const KAT_COUNTERS = [
  decoded.bottom.counter,
  decoded.middle.counter,
  decoded.top.counter,
] as const

/** The permutations signing the known answer took, its counter searches included. */
export const KAT_SIGN_PERMUTATIONS =
  SIGN_FIXED_PERMUTATIONS +
  KAT_COUNTERS.reduce((sum, c) => sum + (c + 1) * TRIAL_PERMUTATIONS, 0)
