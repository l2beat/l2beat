/**
 * What wallet and app developers handle: the public mempool rules, a
 * checklist and the new opcodes. Research's copy, following EIP-8141 at the
 * commit `EIP_8141_SPEC` pins. Prose is Markdown.
 */
import { eip8141, pr } from '../../article/content/sources'
import type { TableData } from '../../article/content/table'
import type { FrameMode } from '../frames'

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
  eip8141('mempool', 'mempool'),
  eip8141('banned opcodes', 'banned-opcodes'),
  eip8141('paymasters', 'paymasters'),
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
  eip8141('receipt encoding', 'receipt-encoding'),
  eip8141('backwards compatibility', 'backwards-compatibility'),
  eip8141('security considerations', 'security-considerations'),
  pr(12882),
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

export const OPCODES_TABLE: TableData = {
  headers: ['Opcode', 'Name', 'Gas', 'What it does'],
  rows: OPCODES.map((o) => [o.code, `\`${o.name}\``, o.gas, o.does]),
}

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
  eip8141('introspection', 'introspection'),
  eip8141('HASCLAIM', 'hasclaim-instruction-0xb4'),
]
