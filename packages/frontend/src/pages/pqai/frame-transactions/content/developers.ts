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
  'Transaction fields exposed by `TXPARAM`, and verified claims through `HASCLAIM`',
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
    body: 'The canonical signing hash is `SHAKE256(preimage, 40)` (its first 32 bytes form the 32-byte signature hash), omitting raw proof bytes and committing only to their length. The transaction hash binds the 32-byte signature hash with a hash of the proof witnesses (`keccak(0x06 || rlp([sig_hash, witness_hash]))`). Open [PR #12882](https://github.com/ethereum/EIPs/pull/12882) and [PR #12974](https://github.com/ethereum/EIPs/pull/12974) propose dropping `witness_hash`.',
  },
  {
    title: 'Bind account approval to the signature hash',
    body: 'Account validation should write a claim in memory with an all-zero `msg` (32 bytes for `secp256k1` or 40 bytes for 160-bit `leanSPHINCS`) and check it via `HASCLAIM(verifier, offset, length)`. Because `TXPARAM` no longer exposes the signature hash, a zero `msg` of 32 or 40 bytes stands for the canonical `SHAKE256` signature hash of that length. Other `msg` values exist for app proofs, offchain permits, and paymaster quotes, so accepting a different message lets an attacker replay the proof alongside different frames. Reject untrusted caller-supplied 32- or 40-byte zero messages unless you intend to check the signature hash.',
  },
  {
    title: 'Hardcode verifiers by address',
    body: 'Never accept a verifier address from user input or rely on `EXTCODEHASH` checks, because an earlier frame or upgrade could alter its code.',
  },
  {
    title: 'Audit `tx.origin` and `SELFDESTRUCT` assumptions',
    body: 'Inside each frame, `ORIGIN` is that frame’s caller, either the entry point or the sender, so legacy `tx.origin == msg.sender` checks behave differently. In addition, `SELFDESTRUCT` (`0xFF`) reverts the current call frame inside any frame transaction, even when used only to sweep ETH.',
  },
  {
    title: 'Queue one transaction per sender',
    body: 'The public mempool allows only one pending frame transaction per sender at a time. Replacing it typically requires bumping both fee parameters by at least 10%, the conventional node-configured default.',
  },
  {
    title: 'Track leanSPHINCS signature counts',
    body: 'Under the 160-bit parameters scheduled for `hegota-devnet-1`, leanSPHINCS specifies at most 130,687 signing requests per standard key or 33,981,680 per automated key, counting repeats and failed requests across devices. Neither Ethereum nor leanSPHINCS enforces this limit onchain.',
  },
]

export const CHECKLIST_SOURCES = [
  eip8141('receipt encoding', 'receipt-encoding'),
  eip8141('backwards compatibility', 'backwards-compatibility'),
  eip8141('security considerations', 'security-considerations'),
  eip8141('SELFDESTRUCT', 'selfdestruct'),
  pr(12882),
  pr(12932),
  pr(12974),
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
  '// Uses the merged zero-msg rule with the 40-byte sizes proposed in open PR #12932',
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
  pr(12932),
]
