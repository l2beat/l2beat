/**
 * Signing (`sign` in `formal/Scheme/Spec.lean`): stateless and deterministic.
 * Starting from `R0 = Trunc_20(Keccak-256(SK.prf | P | FRAME | m))`, the signer
 * increments `R` modulo `2^160` until `digest(R, P, root, m)` lands in the
 * kept `2^b` top-tree leaves (~1,024 tries for standard, 1 for automated). It
 * then signs the FORS instance, rebuilds the two height-5 lower trees, and
 * attaches the cached top-tree path plus the `20 - b` surrogates.
 */

import {
  MAX_COUNTER_TRIALS,
  MESSAGE_LEN,
  type Profile,
  SEED_LEN,
} from './constants'
import {
  EXPECTED_TRIALS,
  expectedGrindPermutations,
  keygenPermutations,
  progressOracles,
  SIGN_FIXED_PERMUTATIONS,
  TRIAL_PERMUTATIONS,
} from './cost'
import { digestIndex, digestLeaves, hMsg, initialRandomizer } from './digest'
import { SphincsError } from './errors'
import { forsSign } from './fors'
import { keyGenWith, type SecretKey } from './keyGen'
import { type Built, builtPath } from './merkle'
import { otsSign } from './ots'
import { encodeSignature } from './serialization'
import { buildTree } from './tree'
import {
  deriveSecrets,
  type Hash,
  type Secrets,
  type Xof,
} from './tweakableHash'
import { type Layer, layerHeight, otsKeyOfIndex } from './types'
import type { LayerSignature, Signature } from './verify'

/** Increment a 20-byte big-endian unsigned integer by 1 modulo 2^160. */
function incrementBe(bytes: Uint8Array): Uint8Array {
  const out = bytes.slice()
  for (let i = out.length - 1; i >= 0; i--) {
    const next = ((out[i] ?? 0) + 1) & 0xff
    out[i] = next
    if (next !== 0) break
  }
  return out
}

/** The key fields grinding the randomizer reads. */
export type GrindKey = Pick<
  SecretKey,
  'skPrf' | 'pkSeed' | 'root' | 'keptHeight'
>

/** Grind `R0, R0 + 1, ...` until the digest's top leaf lands below `2^b`. */
export function grindRandomizer(
  H: Hash,
  sk: GrindKey,
  msg: Uint8Array,
): { randomizer: Uint8Array; digest: Uint8Array; trials: number } {
  let R = initialRandomizer(H, sk.skPrf, sk.pkSeed, msg)
  const keptLeaves = 2 ** sk.keptHeight
  for (let attempt = 0; attempt < MAX_COUNTER_TRIALS; attempt++) {
    const d = hMsg(H, R, sk.pkSeed, sk.root, msg)
    const idx = digestIndex(d)
    if (otsKeyOfIndex('top', idx).leaf < keptLeaves) {
      return { randomizer: R, digest: d, trials: attempt + 1 }
    }
    R = incrementBe(R)
  }
  throw new SphincsError('noAdmissibleEncoding', undefined, 'top')
}

/** One-time signature plus path for a lower layer (`bottom` or `middle`). */
function signLowerLayer(
  H: Hash,
  pkSeed: Uint8Array,
  secrets: Secrets,
  layer: 'bottom' | 'middle',
  idx: number,
  tree: Built<Uint8Array>,
  msg: Uint8Array,
): LayerSignature {
  const key = otsKeyOfIndex(layer, idx)
  const ots = otsSign(H, pkSeed, secrets, key, msg)
  if (ots === null) {
    throw new SphincsError('noAdmissibleEncoding', undefined, layer)
  }
  return {
    counter: ots.counter,
    chainValues: ots.chainValues,
    path: builtPath(tree, layerHeight(layer), key.leaf),
  }
}

/** One-time signature plus cached kept-subtree path and surrogates for the top layer. */
function signTopLayer(
  H: Hash,
  sk: SecretKey,
  secrets: Secrets,
  idx: number,
  msg: Uint8Array,
): LayerSignature {
  const key = otsKeyOfIndex('top', idx)
  const ots = otsSign(H, sk.pkSeed, secrets, key, msg)
  if (ots === null) {
    throw new SphincsError('noAdmissibleEncoding', undefined, 'top')
  }
  const keptPath = builtPath(sk.kept, sk.keptHeight, key.leaf)
  return {
    counter: ots.counter,
    chainValues: ots.chainValues,
    path: [...keptPath, ...sk.surrogates],
  }
}

/** `sign` over explicit `(H, xof)` oracles given a prepared `SecretKey`. */
export function signWithKey(
  H: Hash,
  xof: Xof,
  sk: SecretKey,
  msg: Uint8Array,
): { signature: Signature; randomizerTrials: number } {
  const {
    randomizer,
    digest,
    trials: randomizerTrials,
  } = grindRandomizer(H, sk, msg)
  const idx = digestIndex(digest)
  const secrets = deriveSecrets(xof, sk.pkSeed, sk.seed)
  const fors = forsSign(H, sk.pkSeed, secrets, idx, digestLeaves(digest))

  const bottomTree = buildTree(
    H,
    sk.pkSeed,
    secrets,
    'bottom',
    otsKeyOfIndex('bottom', idx).tree,
  )
  const bottom = signLowerLayer(
    H,
    sk.pkSeed,
    secrets,
    'bottom',
    idx,
    bottomTree,
    fors.key,
  )

  const middleTree = buildTree(
    H,
    sk.pkSeed,
    secrets,
    'middle',
    otsKeyOfIndex('middle', idx).tree,
  )
  const middle = signLowerLayer(
    H,
    sk.pkSeed,
    secrets,
    'middle',
    idx,
    middleTree,
    bottomTree.value,
  )

  const top = signTopLayer(H, sk, secrets, idx, middleTree.value)

  return {
    signature: {
      randomizer,
      fors: fors.openings,
      bottom,
      middle,
      top,
    },
    randomizerTrials,
  }
}

export interface SignResult {
  /** 6,772 bytes. */
  signature: Uint8Array
  /** The WOTS+C counter of the bottom, middle and top layer. */
  counters: [number, number, number]
  /** The WOTS+C encodings each layer tried, `counter + 1`. */
  trials: [number, number, number]
  /** Digest attempts needed for the randomizer `R` to land in the kept top leaves. */
  randomizerTrials: number
}

function toSignResult(sig: Signature, randomizerTrials: number): SignResult {
  const counters: [number, number, number] = [
    sig.bottom.counter,
    sig.middle.counter,
    sig.top.counter,
  ]
  return {
    signature: encodeSignature(sig),
    counters,
    trials: [counters[0] + 1, counters[1] + 1, counters[2] + 1],
    randomizerTrials,
  }
}

/**
 * Sign a 40-byte message using a prepared `SecretKey` (without rebuilding the
 * top tree). Averages ~84,883 permutations for the standard profile.
 */
export function signWithSecretKey(
  secretKey: SecretKey,
  message: Uint8Array,
  onProgress?: (fraction: number) => void,
): SignResult {
  if (message.length !== MESSAGE_LEN) {
    throw new SphincsError('badMessageSize', message.length)
  }
  const expected =
    SIGN_FIXED_PERMUTATIONS +
    expectedGrindPermutations(secretKey.profile) +
    3 * EXPECTED_TRIALS * TRIAL_PERMUTATIONS
  const { H, xof } = progressOracles(expected, onProgress)
  const { signature, randomizerTrials } = signWithKey(
    H,
    xof,
    secretKey,
    message,
  )
  onProgress?.(1)
  return toSignResult(signature, randomizerTrials)
}

/**
 * Sign a 40-byte message directly from a 32-byte seed. Builds the kept top-tree
 * subtree once (`keygen`) and then signs.
 */
export function sign(
  seed: Uint8Array,
  message: Uint8Array,
  onProgress?: (fraction: number) => void,
  profile: Profile = 'standard',
): SignResult {
  if (seed.length !== SEED_LEN) {
    throw new SphincsError('badSeedSize', seed.length)
  }
  if (message.length !== MESSAGE_LEN) {
    throw new SphincsError('badMessageSize', message.length)
  }
  const expected =
    keygenPermutations(profile) +
    SIGN_FIXED_PERMUTATIONS +
    expectedGrindPermutations(profile) +
    3 * EXPECTED_TRIALS * TRIAL_PERMUTATIONS
  const { H, xof } = progressOracles(expected, onProgress)
  const { secretKey } = keyGenWith(H, xof, seed, profile)
  const { signature, randomizerTrials } = signWithKey(
    H,
    xof,
    secretKey,
    message,
  )
  onProgress?.(1)
  return toSignResult(signature, randomizerTrials)
}

export type { Layer }
