import { formatNumberWithCommas } from '@l2beat/shared-pure'

/**
 * A model of frame transactions with just enough detail to apply EIP-8141's
 * validity and public mempool rules, at the commit `EIP_8141_SPEC` pins. It checks
 * the order and flags of frames, not their code, so it assumes:
 * - every proof holds;
 * - every VERIFY frame approves exactly what its flags allow, and follows the
 *   mempool's opcode and storage rules.
 * The spec also lets DEFAULT and SENDER frames approve, which no relayed shape
 * uses, so here only VERIFY frames carry an approval scope.
 */

export type FrameMode = 'PROOF' | 'VERIFY' | 'SENDER' | 'DEFAULT'

export type ApprovalScope = 'execution' | 'payment' | 'both'

/** What a frame calls, as far as the rules care. */
export type FrameTarget =
  | 'secp256k1'
  | 'leanSphincs'
  | 'stark'
  | 'sender'
  | 'paymaster'
  | 'canonicalPaymaster'
  | 'expiry'
  | 'factory'
  | 'contract'

export interface FrameSpec {
  mode: FrameMode
  target: FrameTarget
  /** VERIFY frames only. */
  scope?: ApprovalScope
  /** SENDER and DEFAULT frames only. */
  batch?: boolean
  /** SENDER frames only. */
  value?: boolean
}

export const FRAME_MODES: FrameMode[] = ['PROOF', 'VERIFY', 'SENDER', 'DEFAULT']

export const TARGETS: Record<
  FrameMode,
  { target: FrameTarget; label: string }[]
> = {
  PROOF: [
    { target: 'secp256k1', label: 'secp256k1 verifier' },
    { target: 'leanSphincs', label: 'leanSPHINCS verifier' },
    { target: 'stark', label: 'STARK verifier contract' },
  ],
  VERIFY: [
    { target: 'sender', label: 'Sender' },
    { target: 'paymaster', label: 'Paymaster' },
    { target: 'canonicalPaymaster', label: 'Canonical paymaster' },
    { target: 'expiry', label: 'Expiry verifier' },
  ],
  SENDER: [{ target: 'contract', label: 'Any address' }],
  DEFAULT: [
    { target: 'factory', label: 'Factory' },
    { target: 'contract', label: 'Any contract' },
  ],
}

export const SCOPE_LABELS: Record<ApprovalScope, string> = {
  execution: 'Approves execution',
  payment: 'Approves payment',
  both: 'Approves execution and payment',
}

/** Gas of the protocol verifiers (160-bit leanSPHINCS per open PR #12932). A STARK checked by a contract needs more than MAX_VERIFY_GAS. */
const PROOF_GAS: Partial<Record<FrameTarget, number>> = {
  secp256k1: 3_000,
  leanSphincs: 23_500,
}

/**
 * Entry access charges (EIP-2929, as EIP-8038 reprices it), which count toward
 * MAX_VERIFY_GAS like the rest of a frame's execution limit. A protocol
 * verifier starts warm in its proof frame's own access sets. Other frames
 * share one set, which starts with only the sender warm among frame targets.
 */
const WARM_ACCESS = 100
const COLD_ACCOUNT_ACCESS = 3_000
/** EIP-8038's execution cost of creating an account: ACCOUNT_WRITE plus COLD_ACCOUNT_ACCESS. */
const CREATE_ACCESS = 12_000

export const MAX_FRAMES = 64
const MAX_VERIFY_GAS = 100_000
const MAX_TX_GAS = 16_777_216
const FRAME_TX_INTRINSIC_COST = 9_000
const FLOOR_GAS_PER_BYTE = 64
const PROOF_FLOOR_GAS_PER_BYTE = 48
/** Minimum RLP byte lengths of protocol proof frames (66-to-82-byte claim + proof + RLP framing). */
const MIN_PROOF_RLP_BYTES: Partial<Record<FrameTarget, number>> = {
  secp256k1: 164,
  leanSphincs: 6_889,
}
/** Signature bytes inside protocol proof frames priced at PROOF_FLOOR_GAS_PER_BYTE. */
const MIN_PROOF_BYTES: Partial<Record<FrameTarget, number>> = {
  secp256k1: 65,
  leanSphincs: 6_772,
}
const MIN_OTHER_FRAME_RLP_BYTES = 9

export function targetLabel(frame: FrameSpec) {
  return (
    TARGETS[frame.mode].find((t) => t.target === frame.target)?.label ??
    frame.target
  )
}

/** The frame's flags in words, or undefined when none is set. */
export function flagsLabel(frame: FrameSpec) {
  const parts = [
    frame.scope && SCOPE_LABELS[frame.scope],
    frame.batch && 'Atomic batch',
  ].filter(Boolean)
  return parts.length > 0 ? parts.join(', ') : undefined
}

/** The number of frames in the validation prefix, 0 when there is none. */
export function prefixLength(frames: FrameSpec[]) {
  const { payerFrame } = simulate(frames)
  return payerFrame === undefined ? 0 : payerFrame + 1
}

/** Whether the public mempool relays the transaction: valid, and its
 *  validation prefix one of the relayed shapes within the gas cap. */
export function isRelayed(frames: FrameSpec[]) {
  return simulate(frames).mempool?.relayed === true
}

export interface Verdict {
  /** Missing when the transaction is valid. */
  invalid?: { frame?: number; reason: string }
  /** The frame that approves payment, which ends the validation prefix. */
  payerFrame?: number
  /** Only for valid transactions. */
  mempool?: { relayed: boolean; reason: string }
}

export function simulate(frames: FrameSpec[]): Verdict {
  const staticError = checkStatic(frames)
  if (staticError) {
    return { invalid: staticError }
  }

  let executionApproved = false
  let paid = false
  let payerFrame: number | undefined
  for (const [i, frame] of frames.entries()) {
    if (frame.mode === 'SENDER' && !executionApproved) {
      return {
        invalid: {
          frame: i,
          reason:
            'A SENDER frame runs before any frame approves execution, so the transaction is invalid.',
        },
      }
    }
    if (
      frame.mode === 'VERIFY' &&
      frame.target === 'canonicalPaymaster' &&
      !frames
        .slice(0, i)
        .some((f) => f.mode === 'PROOF' && f.target === 'secp256k1')
    ) {
      return {
        invalid: {
          frame: i,
          reason:
            'A canonical paymaster checks its owner’s secp256k1 claim, so it reverts without a secp256k1 PROOF frame before it and makes the transaction invalid.',
        },
      }
    }
    if (
      frame.mode === 'VERIFY' &&
      frame.target === 'canonicalPaymaster' &&
      frame.scope !== 'payment'
    ) {
      return {
        invalid: {
          frame: i,
          reason:
            'A canonical paymaster always approves payment, so without the payment flag its approval reverts and makes the transaction invalid.',
        },
      }
    }
    if (frame.mode !== 'VERIFY' || !frame.scope) {
      continue
    }
    const approvesExecution = frame.scope !== 'payment'
    const approvesPayment = frame.scope !== 'execution'
    const revert = (reason: string): Verdict => ({
      invalid: {
        frame: i,
        reason: `${reason}, so its approval reverts and a failed VERIFY frame makes the transaction invalid.`,
      },
    })
    if (approvesExecution && executionApproved) {
      return revert('Execution is already approved')
    }
    if (approvesPayment && paid) {
      return revert('Payment is already approved')
    }
    if (frame.scope === 'payment' && !executionApproved) {
      return revert('Payment can be approved only after execution')
    }
    executionApproved = true
    if (approvesPayment) {
      paid = true
      payerFrame = i
    }
  }

  if (payerFrame === undefined) {
    return {
      invalid: {
        reason: 'No frame approves payment, so the transaction is invalid.',
      },
    }
  }
  return { payerFrame, mempool: checkMempool(frames, payerFrame) }
}

function checkStatic(
  frames: FrameSpec[],
): { frame?: number; reason: string } | undefined {
  if (frames.length === 0) {
    return { reason: 'A transaction needs at least one frame.' }
  }
  if (frames.length > MAX_FRAMES) {
    return { reason: `A transaction has at most ${MAX_FRAMES} frames.` }
  }
  let expiryFrames = 0
  for (const [i, frame] of frames.entries()) {
    const error = (reason: string) => ({ frame: i, reason })
    const next = frames[i + 1]
    if (frame.mode === 'PROOF' && i > 0 && frames[i - 1]?.mode !== 'PROOF') {
      return error('Proof frames must come before all other frames.')
    }
    if (frame.value && frame.mode !== 'SENDER') {
      return error('Only SENDER frames can send ETH.')
    }
    if (frame.batch && frame.mode !== 'SENDER' && frame.mode !== 'DEFAULT') {
      return error('Only SENDER and DEFAULT frames can be batched.')
    }
    if (frame.scope && frame.mode !== 'VERIFY') {
      return error('Only VERIFY frames approve here.')
    }
    if (frame.target === 'expiry') {
      if (++expiryFrames > 1) {
        return error('A transaction has at most one expiry frame.')
      }
      if (frame.scope) {
        return error('The expiry frame carries no flags.')
      }
    }
    if (frame.scope && frame.scope !== 'payment' && frame.target !== 'sender') {
      return error('Only the sender can approve execution.')
    }
    if (frame.batch && !next) {
      return error('An atomic batch needs a frame after it to batch with.')
    }
    if (frame.batch && next?.mode === 'VERIFY') {
      return error('An atomic batch can’t contain a VERIFY frame.')
    }
  }
  const minFloorGas =
    FRAME_TX_INTRINSIC_COST +
    frames.reduce((sum, f) => {
      if (f.mode !== 'PROOF') {
        return sum + MIN_OTHER_FRAME_RLP_BYTES * FLOOR_GAS_PER_BYTE
      }
      const rlpBytes =
        MIN_PROOF_RLP_BYTES[f.target] ?? MIN_OTHER_FRAME_RLP_BYTES
      const proofBytes = MIN_PROOF_BYTES[f.target] ?? 0
      return (
        sum +
        (rlpBytes - proofBytes) * FLOOR_GAS_PER_BYTE +
        proofBytes * PROOF_FLOOR_GAS_PER_BYTE
      )
    }, 0)
  if (minFloorGas > MAX_TX_GAS) {
    return {
      reason: `Its minimum calldata floor (${formatNumberWithCommas(minFloorGas)} gas) exceeds the ${formatNumberWithCommas(MAX_TX_GAS)}-gas transaction limit.`,
    }
  }
  return undefined
}

/** The validation prefixes the public mempool relays, after any proof and expiry frames. */
export const RELAYED_SHAPES: {
  name: string
  frames: ((f: FrameSpec) => boolean)[]
}[] = [
  { name: 'Self relay', frames: [isSelfVerify] },
  { name: 'Self relay, new account', frames: [isDeploy, isSelfVerify] },
  { name: 'Paymaster', frames: [isOnlyVerify, isPay] },
  { name: 'Paymaster, new account', frames: [isDeploy, isOnlyVerify, isPay] },
]

function checkMempool(
  frames: FrameSpec[],
  payerFrame: number,
): { relayed: boolean; reason: string } {
  const prefix = frames.slice(0, payerFrame + 1)
  let rest = prefix.filter((f) => f.mode !== 'PROOF')
  if (rest[0]?.target === 'expiry') {
    rest = rest.slice(1)
  }
  const shape = RELAYED_SHAPES.find(
    (s) =>
      s.frames.length === rest.length &&
      s.frames.every((matches, i) => {
        const frame = rest[i]
        return frame !== undefined && matches(frame)
      }),
  )
  if (!shape) {
    return { relayed: false, reason: shapeMismatch(rest) }
  }

  if (prefix.some((f) => f.target === 'stark')) {
    return {
      relayed: false,
      reason:
        'A STARK checked by a contract needs more than the 100,000 gas the mempool allows for validation.',
    }
  }
  // The cap covers the execution limits of the whole prefix: each proof
  // frame's verifier and its access, at least the target's access for
  // every other frame, and the account a deploy frame creates. What the
  // factory, initcode and VERIFY code run on top isn't modelled.
  const accessed = new Set<FrameTarget>(['sender'])
  const minimumGas = prefix.reduce((sum, f) => {
    if (f.mode === 'PROOF') {
      return sum + WARM_ACCESS + (PROOF_GAS[f.target] ?? 0)
    }
    const cold = !accessed.has(f.target)
    accessed.add(f.target)
    const created = isDeploy(f) ? CREATE_ACCESS : 0
    return sum + (cold ? COLD_ACCOUNT_ACCESS : WARM_ACCESS) + created
  }, 0)
  if (minimumGas > MAX_VERIFY_GAS) {
    return {
      relayed: false,
      reason: `Its validation prefix needs at least ${formatNumberWithCommas(minimumGas)} gas for its proofs, for entering each frame and for any account it creates, over the 100,000 the mempool allows.`,
    }
  }
  if (frames.slice(payerFrame + 1).some((f) => f.mode === 'VERIFY')) {
    return {
      relayed: false,
      reason:
        'A VERIFY frame after payment is approved could still make the transaction invalid.',
    }
  }

  const payer = prefix[payerFrame]?.target
  const note =
    payer === 'paymaster'
      ? ' Nodes relay one pending transaction at a time per paymaster that isn’t canonical.'
      : payer === 'canonicalPaymaster'
        ? ' Nodes reserve the canonical paymaster’s balance for it.'
        : shape.frames.includes(isPay)
          ? ' The sender pays in the paymaster’s place.'
          : ''
  const left = formatNumberWithCommas(MAX_VERIFY_GAS - minimumGas)
  const code = shape.frames.includes(isDeploy)
    ? 'its factory, initcode and VERIFY code fit'
    : 'its VERIFY code fits'
  return {
    relayed: true,
    reason: `Matches “${shape.name}”, provided ${code} in the ${left} gas of validation left.${note}`,
  }
}

function shapeMismatch(rest: FrameSpec[]) {
  if (rest.some((f) => f.mode === 'SENDER')) {
    return 'A SENDER frame runs inside the validation prefix, before anyone has paid.'
  }
  if (rest.some((f) => f.mode === 'DEFAULT' && !isDeploy(f))) {
    return 'A DEFAULT frame other than an unbatched deploy runs before anyone has paid.'
  }
  if (rest.some((f) => f.target === 'expiry')) {
    return 'The expiry frame must come right after the proof frames.'
  }
  if (rest.some((f) => f.mode === 'VERIFY' && !f.scope)) {
    return 'Its validation prefix has a VERIFY frame that approves nothing.'
  }
  if (rest.filter(isDeploy).length > 1) {
    return 'Its validation prefix deploys more than once.'
  }
  return 'Its validation prefix matches none of the four relayed shapes.'
}

function isSelfVerify(f: FrameSpec) {
  return f.mode === 'VERIFY' && f.target === 'sender' && f.scope === 'both'
}

function isOnlyVerify(f: FrameSpec) {
  return f.mode === 'VERIFY' && f.target === 'sender' && f.scope === 'execution'
}

function isPay(f: FrameSpec) {
  return f.mode === 'VERIFY' && f.scope === 'payment'
}

function isDeploy(f: FrameSpec) {
  return f.mode === 'DEFAULT' && f.target === 'factory' && !f.batch
}

/** A frame switched to `mode`, aimed at the mode's first target. */
export function withMode(mode: FrameMode): FrameSpec {
  const target = TARGETS[mode][0]?.target ?? 'contract'
  return withTarget({ mode, target }, target)
}

/** A frame aimed at `target`, with the approval a VERIFY frame there
 *  usually gives: the sender both, anyone else payment. */
export function withTarget(frame: FrameSpec, target: FrameTarget): FrameSpec {
  const scope: ApprovalScope | undefined =
    frame.mode !== 'VERIFY' || target === 'expiry'
      ? undefined
      : target === 'sender'
        ? 'both'
        : 'payment'
  return { ...frame, target, scope }
}
