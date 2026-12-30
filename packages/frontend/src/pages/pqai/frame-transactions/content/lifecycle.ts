/**
 * How a frame transaction runs: modes, flags and the validation prefix.
 * Research's copy, following EIP-8141 at the commit `EIP_8141_SPEC` pins.
 * Prose is Markdown.
 */
import { eip8141 } from '../../article/content/sources'
import type { TableData } from '../../article/content/table'
import type { FrameMode } from '../frames'

export const LIFECYCLE_INTRO =
  'Instead of one monolithic call, a frame transaction executes a sequence of frames from top to bottom. Every frame runs in one of four **modes** that control who calls it, what it is allowed to do, and what happens if it fails.'

export interface ModeInfo {
  mode: FrameMode
  value: number
  caller: string
  does: string
  onFailure: string
}

export const MODES: ModeInfo[] = [
  {
    mode: 'PROOF',
    value: 3,
    caller: 'Entry point',
    does: 'Statelessly verifies a cryptographic proof for a `(verifier, key, msg)` claim. Reads no chain state.',
    onFailure: 'Transaction invalid',
  },
  {
    mode: 'VERIFY',
    value: 1,
    caller: 'Entry point',
    does: 'Runs validation code (read-only) and executes the `APPROVE` opcode to authorize execution from the sender, designate a gas payer, or both.',
    onFailure: 'Transaction invalid',
  },
  {
    mode: 'SENDER',
    value: 2,
    caller: 'Sender',
    does: 'Executes as the sender account, calling contracts and sending ETH. Running a `SENDER` frame before execution is approved invalidates the transaction.',
    onFailure: 'Frame reverts',
  },
  {
    mode: 'DEFAULT',
    value: 0,
    caller: 'Entry point',
    does: 'Calls a contract without impersonating the sender, used for account factories, post-call paymaster refunds, or neutral setup calls.',
    onFailure: 'Frame reverts',
  },
]

const FLAGS: { name: string; bits: string; meaning: string }[] = [
  {
    name: 'Approval scope',
    bits: '0, 1',
    meaning:
      'Restricts what `APPROVE` may grant in this frame: execution, payment, or both.',
  },
  {
    name: 'Atomic batch',
    bits: '2',
    meaning:
      'Links this frame with the next so that if either reverts, both revert together.',
  },
]

export const FLAGS_TABLE: TableData = {
  headers: ['Flag', 'Bits', 'Meaning'],
  rows: FLAGS.map((f) => [f.name, f.bits, f.meaning]),
}

export const LIFECYCLE: { title: string; body: string }[] = [
  {
    title: 'Envelope checks',
    body: 'Before any frame runs, the node checks the outer transaction fields: chain ID, sender nonce, and that `max_fee` covers the maximum possible gas cost.',
  },
  {
    title: 'Proofs',
    body: 'All `PROOF` frames run statelessly (reading no chain state). Every cryptographic claim must pass, or the entire transaction is rejected as invalid.',
  },
  {
    title: 'Approval',
    body: '`VERIFY` frames check claims and execute the `APPROVE` opcode to authorize execution, gas payment, or both. Once payment is approved, the payer is charged the maximum fee up front.',
  },
  {
    title: 'Execution',
    body: 'Remaining frames run in sequence. A reverted `SENDER` or `DEFAULT` frame fails on its own without undoing earlier frames, unless linked with the atomic-batch flag. A `VERIFY` frame that fails still makes the whole transaction invalid.',
  },
  {
    title: 'Settlement',
    body: 'Any unspent gas budget is refunded to the payer, and the receipt records each frame’s individual status.',
  },
]

export const PREFIX_NOTE =
  'Every frame up to and including the one that approves payment forms the **validation prefix**, regardless of mode. Because nobody has committed to paying gas until that approval succeeds, the public mempool only relays self-paying transactions where the sender approves execution and payment in one frame (optionally preceded by an EIP-7997 self-deploy frame). Other valid transactions still work onchain through a private mempool or block builder.'

export const LIFECYCLE_SOURCES = [
  eip8141('behavior', 'behavior'),
  eip8141('validation prefix', 'validation-prefix-and-execution-body'),
  eip8141('mode', 'mode'),
  eip8141('flags', 'flags'),
  eip8141('APPROVE', 'approve-instruction-0xaa'),
]

/** Today's transaction, step by step, for the comparison that opens the guide. */
export const TODAY_STEPS = [
  'Recover sender from one secp256k1 signature',
  'Sender pays gas up front',
  'Run one top-level call (to, value, data)',
]

/** A frame transaction's parts, beside today's steps. */
export const FRAME_STEPS: { tag: string; text: string; inPrefix: boolean }[] = [
  {
    tag: 'PROOF',
    text: 'Verify any signature or ZK proof statelessly',
    inPrefix: true,
  },
  {
    tag: 'VERIFY',
    text: 'Account code approves acting, payer approves gas',
    inPrefix: true,
  },
  {
    tag: 'SENDER / DEFAULT',
    text: 'Run multiple calls, or batch them atomically',
    inPrefix: false,
  },
]

/** The order frames usually run in, by mode. */
export const FRAME_ORDER: {
  modes: FrameMode[]
  label: string
  inPrefix: boolean
}[] = [
  { modes: ['PROOF'], label: 'Signatures and proofs', inPrefix: true },
  {
    modes: ['VERIFY'],
    label: 'The account, then the payer, approve',
    inPrefix: true,
  },
  {
    modes: ['SENDER', 'DEFAULT'],
    label: 'Calls and transfers',
    inPrefix: false,
  },
]

export const FRAME_ORDER_NOTE =
  'The usual order. The prefix ends at the frame that approves payment, whatever its mode: a new account’s deploy runs in a DEFAULT frame before it, and a SENDER frame can run before payment is approved.'
