import { fromHex } from './crypto/bytes'
import {
  GRIND_TRIAL_PERMUTATIONS,
  SIGN_FIXED_PERMUTATIONS,
  TRIAL_PERMUTATIONS,
} from './crypto/cost'
import kat from './crypto/kat.json'
import { decodeSignature } from './crypto/serialization'

/**
 * Known-answer test vector from `formal/Tests/Spec.lean` in
 * `ethereum/lean-sphincs` (standard profile, `b = 10`): seed `0x80..0x9f`
 * (32 bytes) signing message `0xa0..0xc7` (40 bytes).
 */
export const KAT = {
  seed: fromHex(kat.seed),
  publicKey: fromHex(kat.publicKey),
  message: fromHex(kat.message),
  signature: fromHex(kat.signature),
}

const decoded = decodeSignature(KAT.signature)

/** The WOTS+C counter of the bottom, middle and top layer. */
export const KAT_COUNTERS = [
  decoded.bottom.counter,
  decoded.middle.counter,
  decoded.top.counter,
] as const

/** Digest attempts needed for the KAT randomizer `R` to hit a kept top leaf. */
export const KAT_RANDOMIZER_TRIALS = 877

/** Permutations signing the KAT took from a prepared key (grinding + 3 counter searches). */
export const KAT_SIGN_PERMUTATIONS =
  SIGN_FIXED_PERMUTATIONS +
  KAT_RANDOMIZER_TRIALS * GRIND_TRIAL_PERMUTATIONS +
  KAT_COUNTERS.reduce((sum, c) => sum + (c + 1) * TRIAL_PERMUTATIONS, 0)
