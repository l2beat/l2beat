/**
 * Not in the Lean: `verifyWith` step by step, keeping every intermediate
 * value and counting the hash calls of each step, so a page can show the whole
 * computation. It makes the calls `verifyWith` makes, in the same order, and
 * stops where it stops: a layer whose counter does not give a codeword ends
 * verification.
 */

import { at, bytesEqual } from './bytes'
import {
  CHAIN_LENGTH,
  FORS_TREES,
  MESSAGE_LEN,
  PUB_KEY_SIZE,
  SIG_SIZE,
  TARGET_SUM,
} from './constants'
import { type DigestFields, digestFields, hMsg } from './digest'
import { codewordDigits, digitSum } from './encoding'
import { forsLeafHash, forsNodeHash, forsPkFromRoots } from './fors'
import { keccak256 } from './keccak'
import { climb } from './merkle'
import { chain, encodingDigest, otsLeafHash } from './ots'
import { decodePublicKey, decodeSignature } from './serialization'
import { fold } from './tree'
import { countingHash, type Hash, type HashCount } from './tweakableHash'
import { ALL_LAYERS, type Layer, type OtsKey, otsKeyOfIndex } from './types'
import type { PublicKey, Signature } from './verify'

export interface ForsTreeTrace {
  /** `kappa`, 0 to 15. */
  tree: number
  /** `s_kappa`, the leaf the digest picked, below 1024. */
  leafIndex: number
  /** The revealed secret `sk_{kappa,s}`. */
  secret: Uint8Array
  /** `Y_{0,s} = F(secret)`. */
  leafHash: Uint8Array
  /** The 10 path nodes from the signature, height 0 first. */
  path: Uint8Array[]
  /** The root the leaf and path climb to. */
  root: Uint8Array
}

export interface LayerTrace {
  layer: Layer
  /** `K_l(idx)`: the signing key's tree and leaf. */
  key: OtsKey
  /** `M_l`: the 18 bytes this layer signs (FORS public key, or the root below). */
  message: Uint8Array
  counter: number
  /** `D = th(P, adrs(l, tau, ENCODING, e), M | BE_32(c))` (18 bytes). */
  encoding: Uint8Array
  /** The 36 4-bit digits of `D`, most significant nibble first. */
  digits: number[]
  digitSum: number
  /** Whether the digit sum is 340. If not, verification ends here. */
  isCodeword: boolean
  /** The 36 revealed chain values from the signature. */
  chainValues: Uint8Array[]
  /** Each chain walked from its digit to position 15; `null` past a failure. */
  chainEnds: Uint8Array[] | null
  /** `X_l = T_v` of the chain ends, the key's one-time leaf. */
  leaf: Uint8Array | null
  /** The key's path from the signature, leaf first. */
  path: Uint8Array[]
  /** `M_{l+1}`: the root the leaf and path climb to. */
  root: Uint8Array | null
}

export type TraceStep =
  | 'digest'
  | 'forsLeavesAndPaths'
  | 'forsPublicKey'
  | 'encodings'
  | 'chainSteps'
  | 'otsLeaves'
  | 'treePaths'

export const TRACE_STEPS: readonly TraceStep[] = [
  'digest',
  'forsLeavesAndPaths',
  'forsPublicKey',
  'encodings',
  'chainSteps',
  'otsLeaves',
  'treePaths',
]

export type FailedAt = Layer | 'root' | 'size'

export interface SizeError {
  field: 'publicKey' | 'message' | 'signature'
  actual: number
  expected: number
}

export interface VerifyTrace {
  valid: boolean
  /**
   * `null` when valid. A layer when its counter does not encode its message as
   * a codeword, `'root'` when the top root is not `PK.root`, `'size'` when an
   * input has the wrong length (see `sizeError`).
   */
  failedAt: FailedAt | null
  sizeError: SizeError | null
  /** The decoded inputs; `null` on a size error. */
  publicKey: PublicKey | null
  signature: Signature | null
  /** The 32-byte Keccak-256 digest (bytes 0..23 are read). */
  digest: Uint8Array | null
  fields: DigestFields | null
  /** All 16 trees, tree 0 first. */
  fors: ForsTreeTrace[]
  forsPublicKey: Uint8Array | null
  /** The layers verification reached, bottom first; the last one failed if `failedAt` is a layer. */
  layers: LayerTrace[]
  /** `M_3`, the root the top layer climbs to; `null` if a layer failed. */
  computedRoot: Uint8Array | null
  /** `PK.root`. */
  expectedRoot: Uint8Array | null
  totals: HashCount
  steps: Record<TraceStep, HashCount>
}

function emptySteps(): Record<TraceStep, HashCount> {
  const steps = {} as Record<TraceStep, HashCount>
  for (const step of TRACE_STEPS)
    steps[step] = { hashCalls: 0, permutations: 0 }
  return steps
}

function sizeError(
  publicKey: Uint8Array,
  message: Uint8Array,
  signature: Uint8Array,
): SizeError | null {
  if (publicKey.length !== PUB_KEY_SIZE) {
    return {
      field: 'publicKey',
      actual: publicKey.length,
      expected: PUB_KEY_SIZE,
    }
  }
  if (message.length !== MESSAGE_LEN) {
    return { field: 'message', actual: message.length, expected: MESSAGE_LEN }
  }
  if (signature.length !== SIG_SIZE) {
    return { field: 'signature', actual: signature.length, expected: SIG_SIZE }
  }
  return null
}

/** Verify with Keccak-256, keeping every intermediate value and the cost of each step. */
export function verifyTrace(
  publicKey: Uint8Array,
  message: Uint8Array,
  signature: Uint8Array,
): VerifyTrace {
  const steps = emptySteps()
  const trace: VerifyTrace = {
    valid: false,
    failedAt: null,
    sizeError: sizeError(publicKey, message, signature),
    publicKey: null,
    signature: null,
    digest: null,
    fields: null,
    fors: [],
    forsPublicKey: null,
    layers: [],
    computedRoot: null,
    expectedRoot: null,
    totals: { hashCalls: 0, permutations: 0 },
    steps,
  }
  if (trace.sizeError) {
    trace.failedAt = 'size'
    return trace
  }

  const pk = decodePublicKey(publicKey)
  const sig = decodeSignature(signature)
  trace.publicKey = pk
  trace.signature = sig
  trace.expectedRoot = pk.root

  const counter = countingHash(keccak256)
  trace.totals = counter.count
  // Runs `f` with the counting hash and adds its calls to `step`.
  const measure = <T>(step: TraceStep, f: (H: Hash) => T): T => {
    const calls = counter.count.hashCalls
    const perms = counter.count.permutations
    const result = f(counter.H)
    steps[step].hashCalls += counter.count.hashCalls - calls
    steps[step].permutations += counter.count.permutations - perms
    return result
  }

  // Step 1: the digest names the index and the leaf of each FORS tree.
  const d = measure('digest', (H) =>
    hMsg(H, sig.randomizer, pk.pkSeed, pk.root, message),
  )
  const fields = digestFields(d)
  const idx = fields.idx
  trace.digest = d
  trace.fields = fields

  // Step 2: the openings lead to a FORS public key (`forsRecover`).
  for (let kappa = 0; kappa < FORS_TREES; kappa++) {
    const s = at(fields.leaves, kappa)
    const opening = at(sig.fors, kappa)
    const { leafHash, root } = measure('forsLeavesAndPaths', (H) => {
      // `treeRecover`: the leaf from the secret, then the climb.
      const leafHash = forsLeafHash(H, pk.pkSeed, idx, kappa, s, opening.secret)
      const root = climb(
        forsNodeHash(H, pk.pkSeed, idx, kappa),
        { level: 0, index: s },
        leafHash,
        opening.path,
      )
      return { leafHash, root }
    })
    trace.fors.push({
      tree: kappa,
      leafIndex: s,
      secret: opening.secret,
      leafHash,
      path: opening.path,
      root,
    })
  }
  const forsPk = measure('forsPublicKey', (H) =>
    forsPkFromRoots(
      H,
      pk.pkSeed,
      idx,
      trace.fors.map((t) => t.root),
    ),
  )
  trace.forsPublicKey = forsPk

  // Steps 3 to 5: each layer signs what the layer below leads to (`layerRoot`).
  let msg = forsPk
  for (const layer of ALL_LAYERS) {
    const layerSig = sig[layer]
    const key = otsKeyOfIndex(layer, idx)
    // `otsLeaf`, step 1: recompute the codeword.
    const encoding = measure('encodings', (H) =>
      encodingDigest(H, pk.pkSeed, key, msg, layerSig.counter),
    )
    const digits = codewordDigits(encoding)
    const sum = digitSum(digits)
    const layerTrace: LayerTrace = {
      layer,
      key,
      message: msg,
      counter: layerSig.counter,
      encoding,
      digits,
      digitSum: sum,
      isCodeword: sum === TARGET_SUM,
      chainValues: layerSig.chainValues,
      chainEnds: null,
      leaf: null,
      path: layerSig.path,
      root: null,
    }
    trace.layers.push(layerTrace)
    if (!layerTrace.isCodeword) {
      trace.failedAt = layer
      return trace
    }
    // `otsLeaf`, step 2: walk chain `i` from position `x_i` to position 15.
    const ends = measure('chainSteps', (H) =>
      layerSig.chainValues.map((value, i) =>
        chain(
          H,
          pk.pkSeed,
          key,
          i,
          at(digits, i),
          CHAIN_LENGTH - 1 - at(digits, i),
          value,
        ),
      ),
    )
    // `otsLeaf`, step 3: hash the ends into the leaf.
    const leaf = measure('otsLeaves', (H) =>
      otsLeafHash(H, pk.pkSeed, key, ends),
    )
    // Climb the key's path to its tree's root.
    const root = measure('treePaths', (H) =>
      fold(H, pk.pkSeed, layer, key.tree, key.leaf, leaf, layerSig.path),
    )
    layerTrace.chainEnds = ends
    layerTrace.leaf = leaf
    layerTrace.root = root
    msg = root
  }

  // Step 6: no layer failed, and the top root is the key's.
  trace.computedRoot = msg
  trace.valid = bytesEqual(msg, pk.root)
  if (!trace.valid) trace.failedAt = 'root'
  return trace
}
