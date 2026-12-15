/**
 * The frame transactions explainer, shared by the page and its markdown
 * version. Follows EIP-8141 at the commit pinned in content/eip8141.ts. Prose
 * is Markdown.
 */

import { eip8141, SPEC_DATE } from '../content/eip8141'
import { call, discord, eip, pr, type Source } from '../content/sources'
import { type DatedEvent, SCOPE_DECISION_DATE } from '../content/tracker'
import { getCostsSnapshot } from '../costs/getCosts'
import type { FrameMode, FrameSpec } from './frames'

export { SPEC_DATE, SPEC_SOURCE } from '../content/eip8141'
export type { FrameMode } from './frames'

const spec = eip8141

export const INTRO = [
  'Today, every Ethereum transaction hardcodes a single secp256k1 signature check and a single top-level call. Frame transactions (EIP-8141) replace that fixed template with an ordered list of independent calls, called **frames**, that separate verifying a signature, approving execution, paying for gas, and running calls.',
  'Because the account’s own code decides what counts as a valid authorization, any account can switch to a post-quantum signature scheme, batch multiple calls atomically, or let a third-party sponsor pay its gas. Unlike ERC-4337, validation runs natively without bundlers or an EntryPoint contract, and unlike EIP-7702, accounts are no longer tied to an ECDSA key.',
].join('\n\n')

export const STATUS =
  'Draft specification scheduled for Hegotá. Names, gas costs, and reserved verifier addresses may still change.'

export const TOC: { id: string; title: string }[] = [
  { id: 'lifecycle', title: 'Lifecycle' },
  { id: 'examples', title: 'Walkthroughs' },
  { id: 'builder', title: 'Build your own' },
  { id: 'proofs', title: 'Proof frames' },
  { id: 'mempool', title: 'Mempool rules' },
  { id: 'checklist', title: 'Checklist' },
  { id: 'opcodes', title: 'Opcodes' },
  { id: 'fields', title: 'Format changes' },
  { id: 'gas', title: 'Gas' },
  { id: 'open-questions', title: 'Open questions' },
  { id: 'timeline', title: 'Timeline and devnets' },
]

export const LIFECYCLE_INTRO =
  'Instead of one monolithic call, a frame transaction executes a sequence of frames from top to bottom. Every frame runs in one of four **modes** that control who calls it, what it is allowed to do, and what happens if it fails.'

export const FIELDS_INTRO =
  'Moving validation into frames reshapes the transaction envelope itself. The hardcoded ECDSA signature (`y_parity`, `r`, `s`) disappears, execution calls move into the `frames` list, and `sender` becomes an explicit field because nodes can no longer recover it from an ECDSA signature.'

export const EXAMPLES_INTRO =
  'Each example below lists its frames in run order. Shaded rows belong to the **validation prefix**, running until payment is approved, while plain rows run during **execution**. Each card also notes whether the public mempool relays it, using rules we cover in detail further down.'

export const BUILDER_INTRO =
  'Start from any example below, then reorder frames, change modes, or toggle flags to test EIP-8141’s validity rules against the stricter public mempool rules covered further down.'

export const OPCODES_INTRO =
  'EIP-8141 adds six opcodes so smart accounts and paymasters can inspect the transaction’s frames, check verified claims, and signal approval.'

/** Fields of a transaction, drawn as one row and described together. */
export interface FieldGroup {
  fields: string[]
  /** Moved into frames, dropped, or new in frame transactions. */
  fate?: 'frames' | 'removed' | 'new'
  /** Missing for fields that stay as they are. */
  note?: string
}

/** Today's fields (EIP-1559, with EIP-7702's authorization list), and where each went. */
export const TODAY_FIELDS: FieldGroup[] = [
  { fields: ['chain_id', 'nonce', 'max_priority_fee_per_gas'] },
  {
    fields: ['max_fee_per_gas'],
    note: 'Replaced by `max_fee`',
  },
  {
    fields: ['to', 'value', 'data', 'gas_limit'],
    fate: 'frames',
    note: 'Move inside each frame',
  },
  {
    fields: ['y_parity', 'r', 's'],
    fate: 'frames',
    note: 'Replaced by `PROOF` frames',
  },
  {
    fields: ['access_list'],
    fate: 'removed',
    note: 'Removed (superseded by block access lists)',
  },
  {
    fields: ['authorization_list'],
    fate: 'removed',
    note: 'Removed (relies on ECDSA)',
  },
]

/** A frame transaction's fields outside its frames. */
export const FRAME_TX_FIELDS: FieldGroup[] = [
  {
    fields: [
      'chain_id',
      'nonce',
      'max_priority_fee_per_gas',
      'blob_versioned_hashes',
    ],
  },
  {
    fields: ['sender'],
    fate: 'new',
    note: 'Stated explicitly instead of recovered from a signature',
  },
  {
    fields: ['max_fee'],
    fate: 'new',
    note: 'Single wei budget covering all gas, including blobs',
  },
  {
    fields: ['nonce_keys'],
    fate: 'new',
    note: 'Reserved empty list for future keyed nonces (EIP-8250)',
  },
]

/** The fields of each frame, in RLP order. */
export const FRAME_FIELDS = [
  'mode',
  'flags',
  'target',
  'limits',
  'value',
  'data',
]

export const FRAME_FIELDS_NOTE =
  '`limits` sets separate execution gas and state gas caps for the frame. On `PROOF` frames, `data` carries the 64-byte claim (`key || msg`) followed by the proof.'

export const FIELD_SOURCES = [
  spec('payload encoding', 'payload-encoding'),
  spec('no authorization list', 'no-authorization-list'),
  spec('no access list', 'no-access-list'),
]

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

export const FLAGS: { name: string; bits: string; meaning: string }[] = [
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
    body: 'Remaining frames run in sequence. A reverted frame fails on its own without undoing earlier frames, unless linked with the atomic-batch flag.',
  },
  {
    title: 'Settlement',
    body: 'Any unspent gas budget is refunded to the payer, and the receipt records each frame’s individual status.',
  },
]

export const PREFIX_NOTE =
  'Every frame up to and including the one that approves payment forms the **validation prefix**, regardless of mode. Because nobody has committed to paying gas until that approval succeeds, the public mempool only relays a few restricted prefix shapes, which we walk through later on this page. Other valid transactions still work onchain through a private mempool or block builder.'

export const LIFECYCLE_SOURCES = [
  spec('behavior', 'behavior'),
  spec('validation prefix', 'validation-prefix-and-execution-body'),
  spec('mode', 'mode'),
  spec('flags', 'flags'),
  spec('APPROVE', 'approve-instruction-0xaa'),
]

export interface ExampleFrame extends FrameSpec {
  /** Names the target where the generic name says too little. */
  label?: string
  data: string
}

export interface FrameExample {
  id: string
  title: string
  /** The example's name as a builder preset. */
  short: string
  frames: ExampleFrame[]
  /** What the frames do, in a sentence or two. */
  explanation: string
  /** Whether the public mempool relays it. */
  mempool: string
}

const SIGNATURE_PROOF: ExampleFrame = {
  mode: 'PROOF',
  target: 'secp256k1',
  data: '64-byte claim + 65-byte signature',
}

const PQ_PROOF: ExampleFrame = {
  mode: 'PROOF',
  target: 'leanSphincs',
  data: '64-byte claim + 36-byte public key + 5,646-byte signature',
}

const SENDER_APPROVES: ExampleFrame = {
  mode: 'VERIFY',
  target: 'sender',
  scope: 'both',
  data: '',
}

const SEND_ETH: ExampleFrame = {
  mode: 'SENDER',
  target: 'contract',
  label: 'Recipient',
  value: true,
  data: '',
}

export const EXAMPLES: FrameExample[] = [
  {
    id: 'eoa-transfer',
    title: 'Send ETH from a standard EOA',
    short: 'EOA transfer',
    frames: [SIGNATURE_PROOF, SENDER_APPROVES, SEND_ETH],
    explanation:
      'When an account has no contract code, Ethereum runs built-in **default code** that executes the `APPROVE` opcode if a valid secp256k1 claim exists for the sender’s address. This lets existing EOAs send frame transactions without deploying a wallet contract, though they remain on secp256k1.',
    mempool: 'Relayed.',
  },
  {
    id: 'pq-transfer',
    title: 'Send ETH from a post-quantum account',
    short: 'Post-quantum transfer',
    frames: [PQ_PROOF, SENDER_APPROVES, SEND_ETH],
    explanation:
      'Frame 0 verifies the 5,646-byte leanSPHINCS signature natively, using the proof-frame mechanism covered in the next section. In frame 1, the account’s code checks that verified claim and executes the `APPROVE` opcode, allowing frame 2 to transfer ETH. Note that the account is only truly post-quantum once no old secp256k1 key can act for it.',
    mempool: 'Relayed.',
  },
  {
    id: 'deploy',
    title: 'First transaction from a new smart account',
    short: 'New account',
    frames: [
      {
        mode: 'PROOF',
        target: 'secp256k1',
        label: 'A verifier',
        data: 'The owner’s signature',
      },
      { mode: 'DEFAULT', target: 'factory', data: 'Initcode and salt' },
      SENDER_APPROVES,
      SEND_ETH,
    ],
    explanation:
      'Frame 1 calls a factory to deploy the smart account at the sender’s counterfactual address right before frame 2 asks that newly deployed code to approve the transaction. Because anyone watching the mempool could copy frame 1 and front-run the deployment, the initcode must produce the same safe account regardless of who calls the factory.',
    mempool:
      'Relayed, provided the deployment reads storage only at the sender. The factory’s code can run, but it can’t read the factory’s own storage.',
  },
  {
    id: 'batch',
    title: 'Approve and swap, all or nothing',
    short: 'Batch',
    frames: [
      SIGNATURE_PROOF,
      SENDER_APPROVES,
      {
        mode: 'SENDER',
        target: 'contract',
        label: 'Token',
        batch: true,
        data: '`approve(DEX, amount)`',
      },
      { mode: 'SENDER', target: 'contract', label: 'DEX', data: '`swap(...)`' },
    ],
    explanation:
      'Setting the **Atomic batch** flag on frame 2 ties it to frame 3: if the DEX swap reverts, the token approval is rolled back as well. One caveat for indexers and wallets: the receipt still marks frame 2 as succeeded (with empty logs), so a batch’s frame statuses must be read together.',
    mempool: 'Relayed.',
  },
  {
    id: 'sponsor',
    title: 'Pay gas in a token through a sponsor',
    short: 'Sponsor',
    frames: [
      SIGNATURE_PROOF,
      { mode: 'VERIFY', target: 'sender', scope: 'execution', data: '' },
      {
        mode: 'VERIFY',
        target: 'paymaster',
        label: 'Sponsor',
        scope: 'payment',
        data: 'Sponsor data',
      },
      {
        mode: 'SENDER',
        target: 'contract',
        label: 'Token',
        data: '`transfer(sponsor, fee)`',
      },
      {
        mode: 'SENDER',
        target: 'contract',
        label: 'Any contract',
        data: 'The call',
      },
      {
        mode: 'DEFAULT',
        target: 'contract',
        label: 'Sponsor',
        data: 'Refund, optional',
      },
    ],
    explanation:
      'Validation splits into two steps: the sender approves execution in frame 1, then the sponsor inspects frame 3 to verify that it pays enough tokens and approves gas payment in frame 2. A canonical paymaster uses an owner secp256k1 proof frame with empty payment-frame data instead of custom sponsor data. Because the sender could still drain its token balance before frame 3 runs, the sponsor bears that risk.',
    mempool:
      'Relayed one pending transaction at a time per sponsor, unless the sponsor is a canonical paymaster.',
  },
  {
    id: 'pay-after',
    title: 'Withdraw to a new address and pay gas from it',
    short: 'Pay after withdrawing',
    frames: [
      SIGNATURE_PROOF,
      { mode: 'VERIFY', target: 'sender', scope: 'execution', data: '' },
      {
        mode: 'SENDER',
        target: 'contract',
        label: 'Privacy pool',
        data: 'Withdrawal to the sender, with its proof',
      },
      { mode: 'VERIFY', target: 'sender', scope: 'payment', data: '' },
    ],
    explanation:
      'Payment approval does not have to happen before the first `SENDER` frame, only execution approval does. Here, a brand-new address with zero ETH withdraws funds from a privacy pool in frame 2, then uses that freshly received ETH to approve gas payment in frame 3. If frame 3 fails, the entire transaction (including the withdrawal) is invalid.',
    mempool:
      'Not relayed: frame 2 runs before anyone has paid for gas, which falls outside the four shapes the public mempool allows, detailed further down. The transaction is still valid onchain and can be included via a private mempool.',
  },
  {
    id: 'app-proof',
    title: 'Call an app with a STARK proof',
    short: 'STARK proof',
    frames: [
      PQ_PROOF,
      {
        mode: 'PROOF',
        target: 'stark',
        data: 'Program, input hash, STARK',
      },
      SENDER_APPROVES,
      {
        mode: 'SENDER',
        target: 'contract',
        label: 'Application',
        data: 'The call',
      },
    ],
    explanation:
      'Proof frames are not limited to account signatures, as covered in the next section. Frame 1 verifies an application-level STARK proof for a program and input hash. During execution, the application checks that verified claim via an opcode without ever touching the raw STARK bytes.',
    mempool:
      'Not relayed: verifying a STARK inside a contract exceeds the public mempool’s 100,000-gas validation limit, detailed further down. The transaction is still valid onchain and can reach a block through a private mempool.',
  },
]

export const EXAMPLE_SOURCES = [spec('examples', 'examples')]

export interface VerifierInfo {
  name: string
  address: string
  key: string
  proof: string
  gas: number
}

export const PROTOCOL_VERIFIERS: VerifierInfo[] = [
  {
    name: 'secp256k1',
    address: '0x81a1',
    key: 'Signer address',
    proof: '65-byte signature',
    gas: 3_000,
  },
  {
    name: 'leanSPHINCS',
    address: '0x81a3',
    key: 'Public key hash (keccak256 of 36-byte pk)',
    proof: '36-byte public key + 5,646-byte signature',
    gas: 21_200,
  },
]

export const PROOFS_INTRO = [
  'Instead of passing raw signature bytes into an account contract, frame transactions can place any signature or ZK proof in a dedicated **`PROOF` frame** at the start of the transaction. Proof frames are optional, since accounts can also pass proofs directly into `VERIFY` or `SENDER` frames. Each proof frame carries a 64-byte **`claim`** (`key || msg`) followed by the raw proof bytes, where a zero `msg` stands for the transaction’s **signature hash**.',
  'Clients verify every proof frame before any other frame runs, and if even one proof fails, the entire transaction is invalid. Later frames can never inspect the raw proof bytes. Instead, account and app contracts use the `HASCLAIM(verifier, key, msg)` opcode, listed in the opcodes section below, to confirm that a valid proof was supplied.',
].join('\n\n')

export const PROTOCOL_VERIFIERS_NOTE =
  'Verified natively by Ethereum clients and callable only from `PROOF` frames. Addresses are provisional.'

export const PROOF_RATIONALE: { title: string; body: string }[] = [
  {
    title: 'Forward compatibility with aggregation',
    body: 'Carrying a multi-kilobyte post-quantum signature or a 100+ kB STARK in every transaction eats into block bandwidth, calldata gas, and verification throughput. Because later frames cannot read proof bytes and the signature hash commits only to claims and proof lengths, a future upgrade (EIP-8288) can strip individual proofs before block inclusion and replace them with one block-wide aggregate proof without breaking user signatures or changing execution.',
  },
  {
    title: 'Claim-only protocol verifiers',
    body: 'Protocol verifiers are reserved addresses that only a `PROOF` frame can invoke, rather than normal precompiles. If contracts could call a leanSPHINCS precompile directly on calldata, those signatures could never be stripped and aggregated later. Claim-only addresses also let `ECRECOVER` precompile pricing evolve independently.',
  },
  {
    title: 'Pure verification and isolated gas',
    body: 'Verifiers run with no access to chain storage, balances, or block context, use their own EIP-2929 warm and cold access sets, and charge their full execution gas limit. A state change cannot invalidate pending proofs in the mempool, and replacing a proof with an aggregate later cannot alter gas refunds or warm addresses for subsequent frames.',
  },
  {
    title: 'Extensible and non-EVM verifiers',
    body: 'Identifying verifiers by address instead of a fixed scheme enum lets new signature schemes and proof systems ship as contracts or new protocol verifiers without changing the transaction format. Because the pure context does not depend on EVM state, a future fork can also add non-EVM verifiers such as `0xEF`-prefixed RISC-V programs that are cheaper to prove in a STARK.',
  },
]

export const CONTRACT_VERIFIERS =
  'Any deployed, non-delegated contract can act as a verifier. It runs in the pure context on `key || msg || proof` and signals rejection by reverting, so a verifier that returns `false` without reverting will mistakenly accept every proof. Because validators still execute an EVM contract verifier directly, its proof bytes remain in the transaction unless a future aggregate proves that verifier’s full execution.'

export const PROOF_SOURCES = [
  spec('proof frames', 'proof-frames'),
  spec('why proof frames', 'proof-frames-instead-of-a-signature-list'),
  spec('claim-only verifiers', 'claim-only-protocol-verifiers'),
  spec('pure verification', 'pure-verification'),
  spec('aggregation', 'aggregation'),
  spec('non-EVM verifiers', 'non-evm-verifiers'),
  eip(8288),
]

/** On top of what its frames use. */
export const GAS_RULES: { charge: string; gas: string }[] = [
  { charge: 'Every transaction', gas: '12,000' },
  { charge: 'Each frame', gas: '475' },
  {
    charge: 'Each frame that sends ETH to another address',
    gas: '6,000',
  },
  { charge: 'Data', gas: 'EIP-7976 rates, proofs as non-zero bytes' },
  { charge: 'Floor, paid if larger', gas: '12,000 + 64 per RLP frame byte' },
]

/** The minimal leanSPHINCS transfer from our cost scripts, term by term. */
export const PQ_TRANSFER = getCostsSnapshot().pqTransfer

export const GAS_NOTE =
  'Each frame sets its own **execution gas** and **state gas** limits, isolating frames so one call cannot drain another’s budget. At the transaction level, `max_fee` sets one unified cap in wei: the payer fronts the maximum possible cost upon approval and is refunded whatever goes unspent.'

export const GAS_SOURCES = [
  spec('gas accounting', 'gas-accounting'),
  spec('fee budget', 'fee-budget'),
  spec('two-dimensional gas budgets', 'two-dimensional-gas-budgets'),
  { label: 'Our cost breakdown', href: '/pqai#costs' },
]

export const CHECKLIST: { title: string; body: string }[] = [
  {
    title: 'Estimate gas per frame',
    body: 'Compute separate execution gas and state gas limits for every frame. Raising a state gas limit always raises `max_gas`. Raising an execution gas limit raises it when standard gas exceeds the calldata floor plus state gas, or when it lengthens a frame’s RLP encoding. The upfront deposit remains capped by `max_fee`.',
  },
  {
    title: 'Read per-frame receipt statuses',
    body: 'Frame transaction receipts have no single top-level pass/fail bit. Instead, each frame is individually marked succeeded, failed, or skipped.',
  },
  {
    title: 'Transaction hash differs from signature hash',
    body: 'The signature hash omits raw proof bytes and commits only to their length, while the transaction hash binds the signature hash with a hash of the proof witnesses (`keccak(0x06 || rlp([sig_hash, witness_hash]))`). [PR #12882](https://github.com/ethereum/EIPs/pull/12882) is under review to drop `witness_hash` so the transaction hash omits raw proofs while remaining distinct from the signature hash.',
  },
  {
    title: 'Bind account approval to the signature hash',
    body: 'Account validation should pass `TXPARAM(SIG_HASH)` as `msg` in `HASCLAIM(verifier, key, msg)`. Other `msg` values exist for app proofs, offchain permits, and paymaster quotes, so accepting a different message during account validation lets an attacker replay the proof alongside different frames.',
  },
  {
    title: 'Hardcode verifiers by address',
    body: 'Never accept a verifier address from user input or rely on `EXTCODEHASH` checks, because an earlier frame or upgrade could alter its code.',
  },
  {
    title: 'Audit `tx.origin` assumptions',
    body: 'Inside each frame, `ORIGIN` is that frame’s caller, either the entry point or the sender, so legacy `tx.origin == msg.sender` checks behave differently.',
  },
  {
    title: 'Queue one transaction per sender',
    body: 'The public mempool allows only one pending frame transaction per sender at a time. Replacing it typically requires bumping both fee parameters by at least 10%, the conventional node-configured default.',
  },
  {
    title: 'Track leanSPHINCS signature counts',
    body: 'EIP-8141 sets key limits of 340,000 distinct signatures for standard users and 32,610,000 for automated users. Neither Ethereum nor leanSPHINCS enforces this limit onchain.',
  },
]

export const CHECKLIST_SOURCES = [
  spec('receipt encoding', 'receipt-encoding'),
  spec('backwards compatibility', 'backwards-compatibility'),
  spec('security considerations', 'security-considerations'),
  pr(12882),
]

export const MEMPOOL_INTRO =
  'Because validation runs before anyone commits to paying gas, an attacker could spam nodes with transactions that burn CPU and then invalidate one another. To prevent that denial-of-service vector, the public mempool only relays transactions whose validation prefix follows one of four predictable shapes and reads no external state that someone else could change. Any other valid frame transaction can still be included onchain through a private mempool or block builder.'

export interface MempoolPrefix {
  name: string
  payer: string
  frames: { mode: FrameMode; label: string }[]
}

const DEPLOY = { mode: 'DEFAULT', label: 'Deploys the account' } as const
const SELF_VERIFY = {
  mode: 'VERIFY',
  label: 'Sender approves execution and payment',
} as const
const ONLY_VERIFY = {
  mode: 'VERIFY',
  label: 'Sender approves execution',
} as const
const PAY = { mode: 'VERIFY', label: 'Paymaster approves payment' } as const

/** The four validation prefixes the public mempool relays. */
export const MEMPOOL_PREFIXES: MempoolPrefix[] = [
  { name: 'Self relay', payer: 'Sender', frames: [SELF_VERIFY] },
  {
    name: 'Self relay, new account',
    payer: 'Sender',
    frames: [DEPLOY, SELF_VERIFY],
  },
  { name: 'Paymaster', payer: 'Paymaster', frames: [ONLY_VERIFY, PAY] },
  {
    name: 'Paymaster, new account',
    payer: 'Paymaster',
    frames: [DEPLOY, ONLY_VERIFY, PAY],
  },
]

export const MEMPOOL_PREFIXES_NOTE =
  'Any of these four shapes may be preceded by zero or more `PROOF` frames and, after any `PROOF` frames, up to one expiry frame: a `VERIFY` frame that rejects the transaction after a timestamp deadline.'

export const MEMPOOL_LIMITS: { value: string; label: string }[] = [
  {
    value: '100,000',
    label: 'Execution gas for the validation prefix, proof frames included',
  },
  { value: '500,000', label: 'State gas for the validation prefix' },
  { value: '1', label: 'Pending transaction per sender' },
  {
    value: '1',
    label: 'Pending transaction per paymaster, unless it is canonical',
  },
]

export const MEMPOOL_ALLOWED = [
  'Transaction fields, including the signature hash',
  'The sender’s nonce, code and storage',
  'The factory’s code, in a deploy frame',
  'Other contracts’ code, as verifiers or through calls',
  'Block `TIMESTAMP`, only through the canonical expiry frame',
]

export const MEMPOOL_BANNED = [
  'Block data such as `NUMBER` and `BASEFEE`, plus `TIMESTAMP` outside the expiry frame',
  'Balances, through `BALANCE` or `SELFBALANCE`',
  'Other accounts’ storage',
  'Writes, except a deploy frame installing the account',
  '`GAS`, except right before a call or inside a `PROOF` frame',
]

export const MEMPOOL_SOURCES = [
  spec('mempool', 'mempool'),
  spec('banned opcodes', 'banned-opcodes'),
  spec('paymasters', 'paymasters'),
]

export const OPCODES: {
  code: string
  name: string
  gas: string
  does: string
}[] = [
  {
    code: '0xaa',
    name: 'APPROVE',
    gas: 'Memory',
    does: 'Ends the frame and grants payment, execution or both.',
  },
  {
    code: '0xb0',
    name: 'TXPARAM',
    gas: '2',
    does: 'Reads a transaction field, such as the signature hash.',
  },
  {
    code: '0xb1',
    name: 'FRAMEDATALOAD',
    gas: '3',
    does: "Loads 32 bytes of a frame's data.",
  },
  {
    code: '0xb2',
    name: 'FRAMEDATACOPY',
    gas: 'As CALLDATACOPY',
    does: "Copies a frame's data to memory.",
  },
  {
    code: '0xb3',
    name: 'FRAMEPARAM',
    gas: '2',
    does: "Reads a frame's target, mode, value, and once run, its status.",
  },
  {
    code: '0xb4',
    name: 'HASCLAIM',
    gas: '3',
    does: 'Tests whether a proof frame proved `(verifier, key, msg)`.',
  },
]

export const OPCODES_SNIPPET = [
  '// Minimal VERIFY frame for a leanSPHINCS smart account (Yul pseudocode)',
  'let sigHash := txparam(0x08) // TXPARAM_SIG_HASH',
  'let ok := hasclaim(0x81a3, sload(PUBKEY_SLOT), sigHash) // LEANSPHINCS_VERIFIER',
  'if iszero(ok) { revert(0, 0) }',
  'approve(0, 0, 0x03) // offset, length, APPROVE_EXECUTION_AND_PAYMENT',
].join('\n')

export const OPCODES_NOTE =
  'Solidity does not yet have built-in syntax for these opcodes, so early implementations emit them in assembly.'

export const OPCODES_SOURCES = [
  spec('introspection', 'introspection'),
  spec('HASCLAIM', 'hasclaim-instruction-0xb4'),
]

export interface OpenQuestion {
  title: string
  /** Where it stands, in a few words. */
  status: string
  body: string
  sources: Source[]
}

export const OPEN_QUESTIONS: OpenQuestion[] = [
  {
    title: 'Validation gas cap',
    status: 'Kept at 100,000 for now',
    body: 'In our own benchmarks, a FIPS-aligned SLH-DSA-SHA2-128-24 contract verifier takes ~146,000 execution gas, the `ethereum/lean-sphincs` reference EVM verifier takes ~82,000 (82,952 worst case, below the cap), and a [Tornado Cash](/privacy/projects/tornado-cash) Groth16 verifyProof call takes ~241,000 gas, putting most contract-verified schemes above the 100,000-gas public mempool cap. Nethermind proposed raising the cap to 300,000 gas after reporting 3.1 to 5.3 ms worst-case rejections in its client benchmarks, but PQ-EL Breakout #1 on December 8 kept the cap at 100,000 gas pending further benchmarks.',
    sources: [
      pr(12644),
      call('aa', 8, '00:45:47'),
      call('pqel', 1, '02:56:15'),
    ],
  },
  {
    title: 'Proof frames, claim lists, and witness-free transaction hashes',
    status: 'P256_VERIFIER removed, PRs #12882, #12907, and #12930 open',
    body: 'PR #12912 removed `P256_VERIFIER` (`0x81a2`) on December 11, leaving two native verifiers (`secp256k1` and `leanSPHINCS`). Open follow-ups include PR #12930 (allowing 32-to-64-byte `key` and `msg` fields so 40-byte `leanSPHINCS` keys fit directly without hashing), PR #12882 (omitting proof bytes from transaction hashes without changing `HASCLAIM`), and PR #12907 (restricting `APPROVE` scope flags to `VERIFY` frames).',
    sources: [
      pr(12912),
      pr(12930),
      pr(12882),
      pr(12907),
      call('acdt', 105, '00:53:55'),
      call('acdt', 105, '01:04:59'),
      discord('pq-el', '2026-12-04'),
    ],
  },
  {
    title: 'Final leanSPHINCS parameters',
    status: '144-bit in devnet-0, bumped to 160-bit for devnet-1',
    body: 'EIP-8141 PR #12912 froze `LEANSPHINCS_VERIFIER` for `hegota-devnet-0` on `ethereum/lean-sphincs` commit `e03316dff0` (`5,646`-byte signatures, `36`-byte public keys, `21,200` verification gas). On December 14, upstream `ethereum/lean-sphincs` merged PR #90 (`b8baf1b`) bumping the scheme to 160-bit / 20-byte hashes (`6,772`-byte signatures, `40`-byte public keys and messages, FORS 17x10, `91,330` worst-case warm EVM gas, and Lean-verified signing limits of 130,687 standard or 33,981,680 automated requests), with `leanVM bindings-v0.24.0-beta.1` released on December 15 ahead of `hegota-devnet-1`. The scheme remains under audit.',
    sources: [
      pr(12912),
      call('acdt', 107, '00:21:56'),
      {
        label: 'ethereum/lean-sphincs PR #90 (160-bit)',
        href: 'https://github.com/ethereum/lean-sphincs/pull/90',
      },
      {
        label: 'leanVM bindings-v0.24.0-beta.1',
        href: 'https://github.com/leanEthereum/leanVM/releases/tag/bindings-v0.24.0-beta.1',
      },
      discord('pq-general', '2026-12-15'),
      call('pqel', 1, '00:20:57'),
    ],
  },
  {
    title: 'EOA key retirement',
    status: 'Live in hegota-devnet-0, ratification Dec 17',
    body: 'EIP-7851 (`SETSELFDELEGATE`, opcode `0xA7`) is live on `hegota-devnet-0` after PQ-EL Breakout #1 chose it over `SETCODEFROM` (EIP-8298). The opcode (PR #12871), the EIP-8141 default-code set-delegate path (PR #12853), stealth wallet sweep clarifications (PR #12884), and EIP-8425’s switch to EIP-7851 (PR #12903) are merged, while PR #12880 was closed on December 14 and PR #12803 (`set-key` on the default account) remains open. Formal ratification to reverse EIP-7851’s earlier Hegotá DFI is scheduled for ACDE #251 on December 17.',
    sources: [
      eip(7851),
      eip(8298),
      pr(12871),
      pr(12853),
      pr(12884),
      pr(12903),
      pr(12803),
      call('pqel', 1, '01:19:44'),
      call('acdt', 107, '00:21:12'),
    ],
  },
  {
    title: 'Claims signed by retired keys',
    status: 'EIP-8151 in devnet-0, gas benchmarking underway',
    body: 'Even after an account retires its secp256k1 key, a `secp256k1` proof frame claim still verifies for its address unless restricted, after PR #12860 was closed. For `ecrecover`, EIP-8151 is live on `hegota-devnet-0` with transient-storage vouching (PR #12862) so immutable multisigs are not locked out. At ACDT #107 on December 14, EIP-8151 became the top benchmarking priority, with a proposal to lower base `ecrecover` cost from 3,000 to 2,800 gas so warm-address calls stay at 3,000 gas while PR #12854 remains open.',
    sources: [
      pr(12505),
      eip(8151),
      pr(12862),
      pr(12854),
      call('pqel', 1, '02:45:08'),
      call('acdt', 107, '00:55:30'),
    ],
  },
  {
    title: 'Companion EIPs and SSZ framing',
    status: 'Dropped from devnet-0, SSZ hashing open',
    body: 'Non-PQ companion EIPs covering keyed nonces (EIP-8250), recent roots (EIP-8272), and transaction assertions (EIP-7906), along with SELFDESTRUCT refund changes and TCREATE, were left out of `hegota-devnet-0`. EIP-8141 reserves an empty `nonce_keys` field for future keyed nonces. At ACDT #107 on December 14, developers discussed three frame-tx hashing options (RLP status quo, SSZ with SHA-256 per PR #12845, or SSZ with Keccak/SHAKE and 40-byte words) with no decision yet and pushback from Besu on Hegotá timeline impact.',
    sources: [
      pr(12852),
      pr(12845),
      call('acdt', 106, '00:38:36'),
      call('acdt', 107, '00:49:11'),
      discord('pq-el', '2026-12-14'),
    ],
  },
  {
    title: 'Public mempool support for privacy protocols',
    status: 'Private mempool or relayer in Hegotá',
    body: 'Relayer-free withdrawals through a shared privacy-pool sender hit three Hegotá mempool limits: one pending transaction per sender on a single linear nonce, the 100,000-gas validation cap, and shared root or nullifier storage reads. Fresh-address pay-after-withdrawing avoids nonce collisions but still falls outside the four public mempool shapes. Full public-mempool support waits on keyed nonces (EIP-8250), recent roots (EIP-8272), STARK aggregation (EIP-8288), and a future keyed-aware mempool rule, leaving privacy protocols on private mempools or canonical-paymaster relayers in Hegotá.',
    sources: [spec('mempool', 'mempool'), eip(8250), eip(8272), eip(8288)],
  },
  {
    title: 'Signature aggregation format',
    status: 'After Hegotá',
    body: 'The spec intentionally omits raw proof bytes from the signature hash so a future fork can strip them once a block-level aggregate STARK proof covers them, though the stripped wire encoding is not yet defined.',
    sources: [spec('aggregation', 'aggregation'), eip(8288)],
  },
]

export const TIMELINE: DatedEvent[] = [
  {
    date: '2026-01-29',
    title: 'Draft published',
    description: 'EIP-8141 opened.',
    sources: [eip(8141)],
  },
  {
    date: '2026-03-26',
    title: 'Considered for Hegotá',
    description: 'Considered for inclusion, not as headliner.',
    sources: [call('acde', 233, '01:31:29'), call('acde', 233, '01:43:17')],
  },
  {
    date: '2026-08-27',
    title: 'Scheduled for Hegotá',
    description: 'Scheduled for inclusion, spec still open.',
    sources: [call('acde', 244, '01:37:02')],
  },
  {
    date: '2026-09-10',
    title: 'Hegotá headliner',
    description: 'The main feature of the fork.',
    sources: [call('acde', 245, '00:24:11')],
  },
  {
    date: '2026-12-05',
    title: 'Proof frames merged',
    description: 'Signatures move into proof frames.',
    sources: [pr(12714)],
  },
  {
    date: '2026-12-07',
    title: 'Payload reserves nonce_keys',
    description:
      'PROOF_COMMIT_FLAG removed and empty nonce_keys reserved in the envelope.',
    sources: [pr(12848), pr(12852)],
  },
  {
    date: SPEC_DATE,
    title: 'leanSPHINCS frozen and P256_VERIFIER removed',
    description:
      'PR #12912 froze LEANSPHINCS_VERIFIER on 5,646-byte ethereum/lean-sphincs at 21,200 gas and removed P256_VERIFIER, following set-delegate default code (PR #12853) and unified frame-byte floor pricing.',
    sources: [pr(12853), pr(12912)],
  },
  {
    date: '2026-12-14',
    title: 'hegota-devnet-0 launched and 160-bit bump merged',
    description:
      'hegota-devnet-0 launched with 100% participation on the 144-bit frozen spec, while upstream ethereum/lean-sphincs moved to 160-bit (6,772-byte) parameters for devnet-1.',
    sources: [
      call('acdt', 107, '00:21:12'),
      call('acdt', 107, '00:21:56'),
      {
        label: 'ethereum/lean-sphincs PR #90',
        href: 'https://github.com/ethereum/lean-sphincs/pull/90',
      },
    ],
  },
  {
    date: SCOPE_DECISION_DATE,
    title: 'Final Hegotá scope',
    description: 'What Hegotá ships.',
    sources: [call('acde', 250, '01:39:15')],
  },
  {
    date: '2026-12-18',
    title: 'hegota-devnet-1 target',
    description:
      'Targeted after the interop workshop with 160-bit signature schemes ahead of benchmarked gas values on devnet-2.',
    sources: [call('acdt', 107, '00:34:50'), call('acdt', 107, '01:01:31')],
  },
  {
    date: '2027',
    title: 'Hegotá on mainnet',
    description:
      'No date set. EF favors Q1 2027, while client teams earlier estimated end of Q1 to June 2027.',
    sources: [
      {
        label: 'EF PQAI #2 (Dec 8, 2026)',
        href: 'https://blog.ethereum.org/2026/12/08/pqai-2',
      },
      call('acde', 250, '00:24:21'),
    ],
  },
]

export interface Devnet {
  name: string
  /** ISO date, missing while planned. */
  launched?: string
  status: string
  /** What it adds for frame transactions. */
  adds: string
  spec?: Source
  /** Beyond the spec. */
  sources: Source[]
}

function devnetSpec(name: string, author = 'ethpandaops'): Source {
  return {
    label: `${name} spec`,
    href: `https://notes.ethereum.org/@${author}/${name}`,
  }
}

const DEVNET_REPO: Source = {
  label: 'Bogota devnets',
  href: 'https://github.com/ethpandaops/bogota-devnets',
}

export const DEVNETS: Devnet[] = [
  {
    name: 'bogota-devnet-0',
    launched: '2026-09-24',
    status: 'Shut down Oct 15',
    adds: 'Frame transactions, on geth, Nethermind and reth',
    spec: devnetSpec('bogota-devnet-0'),
    sources: [DEVNET_REPO],
  },
  {
    name: 'bogota-devnet-1',
    launched: '2026-10-15',
    status: 'Shut down Oct 29',
    adds: 'Keyed nonces, recent roots, transaction assertions',
    spec: devnetSpec('bogota-devnet-1'),
    sources: [],
  },
  {
    name: 'bogota-devnet-2',
    launched: '2026-10-29',
    status: 'Running',
    adds: 'SETCODEFROM, restricted ecrecover, all six clients',
    spec: devnetSpec('bogota-devnet-2'),
    sources: [],
  },
  {
    name: 'daisugi-devnet-0',
    launched: '2026-11-18',
    status: 'Running, to be shut down',
    adds: 'leanSPHINCS aggregated into a STARK, Nethermind only',
    spec: devnetSpec('daisugi-devnet-0', 'pk910'),
    sources: [call('acdt', 105, '00:14:08')],
  },
  {
    name: 'bogota-devnet-3',
    status: 'Merged into hegota-devnet-0',
    adds: 'Non-PQ EIPs dropped to form the joint PQ-minimal devnet',
    spec: devnetSpec('bogota-devnet-3'),
    sources: [call('acdt', 106, '00:38:36')],
  },
  {
    name: 'hegota-devnet-0',
    launched: '2026-12-14',
    status: 'Running (100% participation)',
    adds: 'First joint CL+EL PQ-minimal devnet: proof frames, 144-bit native leanSPHINCS, SETSELFDELEGATE (EIP-7851), EIP-8151 with vouching, and EIP-8483',
    spec: devnetSpec('hegota-devnet-0'),
    sources: [
      call('acdt', 107, '00:21:12'),
      call('pqel', 1, '02:10:05'),
      call('pqcl', 8, '01:20:51'),
    ],
  },
  {
    name: 'hegota-devnet-1',
    status: 'Target Dec 18',
    adds: '160-bit leanSPHINCS (6,772 B) and leanXMSS via leanVM bindings-v0.24.0-beta.1 plus workshop-finalized spec ahead of gas-benchmark tuning on devnet-2',
    sources: [call('acdt', 107, '00:34:50'), call('acdt', 107, '01:01:31')],
  },
]

export const DEVNETS_NOTE =
  'To try frame transactions now, bogota-devnet-2 has a public RPC, explorer and faucet at [bogota-devnet-2.ethpandaops.io](https://bogota-devnet-2.ethpandaops.io), with signatures in the older list format.'
