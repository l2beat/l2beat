/**
 * What wallet and app developers handle: the public mempool rules, a
 * checklist and the new opcodes. Research's copy, following EIP-8141 at the
 * commit `EIP_8141_SPEC` pins. Prose is Markdown.
 */
import { call, eip, eip8141 } from '../../article/content/sources'
import type { TableData } from '../../article/content/table'
import type { FrameMode } from '../frames'

export const MEMPOOL_INTRO =
  'Because validation runs before anyone commits to paying gas, an attacker could spam nodes with transactions that burn CPU and invalidate one another. To avoid shared-state invalidation, EIP-8141 restricts public mempool propagation to self-paying transactions where the sender approves both execution and payment in one frame (optionally preceded by an EIP-7997 self-deploy frame) and reads no external state. Paymasters, arbitrary validation-time calls, contract verifiers, and other valid frame transactions can still reach blocks through private mempools or block builders.'

export interface MempoolPrefix {
  name: string
  payer: string
  frames: { mode: FrameMode; label: string }[]
}

const SELF_VERIFY = {
  mode: 'VERIFY',
  label: 'Sender approves execution and payment',
} as const

/** The validation prefixes the public mempool relays. */
export const MEMPOOL_PREFIXES: MempoolPrefix[] = [
  { name: 'Self relay', payer: 'Sender', frames: [SELF_VERIFY] },
  {
    name: 'Self-deploy',
    payer: 'Sender',
    frames: [
      { mode: 'DEFAULT', label: 'EIP-7997 factory deploys sender' },
      SELF_VERIFY,
    ],
  },
]

export const MEMPOOL_PREFIXES_NOTE =
  'Either prefix may be preceded by zero or more `PROOF` frames targeting protocol verifiers (`secp256k1` or `leanSPHINCS`) and up to one expiry frame: a `VERIFY` frame rejecting the transaction after a timestamp deadline. A deploy frame requires zero `flags`, `tx.nonce == 0`, empty sender code, and `salt || initcode` computing `tx.sender` via EIP-7997. Because the 500,000-gas state cap keeps larger contract deployments out, wallets should delegate to already-deployed code. EIP-8141 estimates a keyed leanSPHINCS account needs about 64,000 execution gas and 231,030 state gas for the full prefix.'

export const MEMPOOL_LIMITS: { value: string; label: string }[] = [
  {
    value: '100,000',
    label:
      'Execution gas for the validation prefix, including proof, expiry, and deploy frames',
  },
  {
    value: '500,000',
    label: 'State gas for the validation prefix, including deploy frames',
  },
  { value: '1', label: 'Pending transaction per sender' },
]

export const MEMPOOL_ALLOWED = [
  'Transaction fields via `TXPARAM`, and verified claims via `HASCLAIM`',
  'The sender’s nonce, code, storage, and account key',
  '`STATICCALL` to pure-context precompiles',
  'Block `TIMESTAMP`, only through the canonical expiry frame',
  'In deploy `initcode`, writing the sender’s storage and calling `SETSELFDELEGATE` (EIP-7851)',
]

export const MEMPOOL_BANNED = [
  'Block data (`NUMBER`, `BASEFEE`, `SLOTNUM`, plus `TIMESTAMP` outside the expiry frame)',
  '`BALANCE`, `SELFBALANCE`, `EXTCODESIZE`, `EXTCODECOPY`, and `EXTCODEHASH`',
  'Storage outside the sender, any state writes in `VERIFY`, and `CREATE`, `CREATE2`, or `SELFDESTRUCT` in deploy `initcode`',
  'Calls other than `STATICCALL` to pure-context precompiles (including `DELEGATECALL` proxies)',
  '`GAS` (except right before an allowed `STATICCALL`) and `FRAMEPARAM_EXECUTION_GAS_USED`',
]

export const MEMPOOL_SOURCES = [
  eip8141('mempool', 'mempool'),
  eip8141('validation prefix', 'validation-prefix'),
  eip8141('public mempool scope', 'public-mempool-scope'),
  eip(7997),
]

export const CHECKLIST: { title: string; body: string }[] = [
  {
    title: 'Estimate gas per frame',
    body: 'Compute separate execution gas and state gas limits for every frame. Raising a state gas limit always raises `max_gas`. Raising an execution gas limit leaves the calldata floor unchanged and raises `max_gas` only when standard gas exceeds the calldata floor plus state gas. The floor depends only on the frame count (70 fixed bytes per frame), frame data lengths, and eligible protocol-verifier proof lengths. The upfront deposit remains capped by `max_fee`.',
  },
  {
    title: 'Read per-frame receipt statuses',
    body: 'Frame transaction receipts have no single top-level pass/fail bit. Instead, each frame is individually marked succeeded, failed, or skipped.',
  },
  {
    title: 'Transaction hash equals the 32-byte signature hash',
    body: 'While wire encoding stays RLP, the canonical 40-byte signing hash uses SSZ tree hashing with `SHAKE256-320` over the transaction payload, omitting raw proof bytes and committing only to their lengths. The transaction hash is its first 32 bytes (`compute_sig_hash_40(tx)[:32]`), and the mempool’s payload hash is the first 32 bytes of `hash_tree_root(ssz_transaction(tx))`.',
  },
  {
    title: 'Bind account approval to the signature hash',
    body: 'Account validation should check an all-zero `msg` (32 bytes for `secp256k1`, 40 bytes for 160-bit `leanSPHINCS`) via `HASCLAIM(verifier, offset, length)`, which stands for the canonical `SHAKE256` signature hash of that length. Accepting any non-zero `msg`, which is intended for app proofs, offchain permits, or paymaster quotes, lets an attacker replay the proof alongside different frames. Reject untrusted caller-supplied zero messages unless you intend to verify the signature hash.',
  },
  {
    title: 'Hardcode verifiers by address',
    body: 'Never accept a verifier address from user input or rely on `EXTCODEHASH` checks, because an earlier frame or upgrade could alter its code.',
  },
  {
    title: 'Audit `tx.origin` and `SELFDESTRUCT` assumptions',
    body: 'Inside each frame, `ORIGIN` is that frame’s caller, either the entry point or the sender, so legacy `tx.origin == msg.sender` checks behave differently. Core developers declined EIP-4758 (`SENDALL`) at ACDE #252 and adopted PR #13016 instead: inside frame transactions, `SELFDESTRUCT` sends ETH to the beneficiary without deleting or resetting `tx.sender` even if created in the same transaction, while EIP-6780 and EIP-8246 remain unchanged for every other account.',
  },
  {
    title: 'Queue one transaction per sender',
    body: 'The public mempool allows only one pending frame transaction per sender at a time. Replacing it typically requires bumping both fee parameters by at least 10%, the conventional node-configured default.',
  },
  {
    title: 'Track leanSPHINCS signature counts',
    body: 'Under the 160-bit parameters running on `hegota-devnet-1`, leanSPHINCS specifies at most 130,687 signing requests per standard key or 33,981,680 per automated key, counting repeats and failed requests across devices. Neither Ethereum nor leanSPHINCS enforces this limit onchain.',
  },
]

export const CHECKLIST_SOURCES = [
  eip8141('Merkleization', 'merkleization'),
  eip8141('transaction hash', 'transaction-hash'),
  eip8141('receipt encoding', 'receipt-encoding'),
  eip8141('SELFDESTRUCT', 'selfdestruct'),
  eip8141('backwards compatibility', 'backwards-compatibility'),
  eip8141('forward compatibility', 'forward-compatibility'),
  eip8141('security considerations', 'security-considerations'),
  call('acde', 252, '01:18:56'),
  call('acde', 252, '01:28:51'),
]

export const OPCODES_INTRO =
  'EIP-8141 adds six opcodes so smart accounts and paymasters can inspect the transaction’s frames, check verified claims, and signal approval.'

const OPCODES: {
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
    does: 'Reads a transaction field, such as sender, nonce, or frame count.',
  },
  {
    code: '0xb1',
    name: 'FRAMEDATALOAD',
    gas: '3',
    does: 'Loads 32 bytes of a frame’s data.',
  },
  {
    code: '0xb2',
    name: 'FRAMEDATACOPY',
    gas: 'As CALLDATACOPY',
    does: 'Copies a frame’s data to memory.',
  },
  {
    code: '0xb3',
    name: 'FRAMEPARAM',
    gas: '2',
    does: 'Reads a frame’s target, mode, value, and once run, its status.',
  },
  {
    code: '0xb4',
    name: 'HASCLAIM',
    gas: '3 + 3/word + mem',
    does: 'Tests whether a proof frame proved the claim at memory `[offset, offset + length)`.',
  },
]

export const OPCODES_TABLE: TableData = {
  headers: ['Opcode', 'Name', 'Gas', 'What it does'],
  rows: OPCODES.map((o) => [o.code, `\`${o.name}\``, o.gas, o.does]),
}

export const OPCODES_SNIPPET = [
  '// Minimal VERIFY frame for a 160-bit leanSPHINCS smart account (Yul pseudocode)',
  '// Write 82-byte claim to memory[0..82): 0x2828 (k=40, m=40) || 40-byte pk || 40 zero bytes',
  'let ok := hasclaim(0x81a3, 0, 82) // LEANSPHINCS_VERIFIER, offset, length',
  'if iszero(ok) { revert(0, 0) }',
  'approve(0, 0, 0x03) // offset, length, APPROVE_EXECUTION_AND_PAYMENT',
].join('\n')

export const OPCODES_NOTE =
  'Solidity does not yet have built-in syntax for these opcodes, so early implementations emit them in assembly.'

export const OPCODES_SOURCES = [
  eip8141('introspection', 'introspection'),
  eip8141('HASCLAIM', 'hasclaim-instruction-0xb4'),
]
