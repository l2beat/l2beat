/**
 * Proof frames and the protocol verifiers. Research's copy, following
 * EIP-8141 at the commit `EIP_8141_SPEC` pins. Prose is Markdown.
 */
import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { eip, eip8141, pr } from '../../article/content/sources'
import type { TableData } from '../../article/content/table'

export const PROOFS_INTRO = [
  'Instead of passing raw signature bytes into an account contract, frame transactions can place any signature or ZK proof in a dedicated **`PROOF` frame** at the start of the transaction. Proof frames are optional, since accounts can also pass proofs directly into `VERIFY` or `SENDER` frames. Each proof frame carries a 66-to-130-byte **`claim`** (`k || m || key || msg`, where `k` and `m` are 1-byte length prefixes from 32 to 64 for `key` and `msg`) followed by the raw proof bytes. An all-zero `msg` of 32 or 40 bytes stands for the transaction’s **SHAKE256 signature hash** of that length.',
  'Clients verify every proof frame before any other frame runs, and if even one proof fails, the entire transaction is invalid. Later frames can never inspect the raw proof bytes. Instead, account and app contracts use the `HASCLAIM(verifier, offset, length)` opcode, listed in the opcodes section below, to confirm that a valid proof was supplied.',
].join('\n\n')

interface VerifierInfo {
  name: string
  address: string
  key: string
  proof: string
  gas: number
}

const PROTOCOL_VERIFIERS: VerifierInfo[] = [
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
    key: '40-byte public key',
    proof: '6,772-byte signature',
    gas: 23_500,
  },
]

export const PROTOCOL_VERIFIERS_TABLE: TableData = {
  headers: ['Protocol verifier', 'Address', 'Key', 'Proof', 'Gas'],
  rows: PROTOCOL_VERIFIERS.map((v) => [
    v.name,
    v.address,
    v.key,
    v.proof,
    formatNumberWithCommas(v.gas),
  ]),
}

export const PROTOCOL_VERIFIERS_NOTE =
  'Verified natively by Ethereum clients and callable only from `PROOF` frames. The `leanSPHINCS` row shows the 160-bit, 40-byte `msg` (`m = 40`) parameters scheduled for `hegota-devnet-1` in open PR #12932 (`secp256k1` stays at `m = 32`, while EIP-8141 `master` still pins 144-bit `m = 32` at 21,200 gas pending merge). Addresses are provisional.'

export const CONTRACT_VERIFIERS =
  'Any deployed, non-delegated contract can act as a verifier. It runs in the pure context on the resolved `claim || proof` (including the two length bytes) and signals rejection by reverting, so a verifier that returns `false` without reverting will mistakenly accept every proof. Because validators still execute an EVM contract verifier directly, its proof bytes remain in the transaction unless a future aggregate proves that verifier’s full execution.'

export const PROOF_RATIONALE: { title: string; body: string }[] = [
  {
    title: 'Forward compatibility with aggregation',
    body: 'Carrying a multi-kilobyte post-quantum signature or a 100+ kB STARK in every transaction eats into block bandwidth, calldata gas, and verification throughput. Because later frames cannot read proof bytes and the signature hash commits only to claims and proof lengths, a future upgrade (EIP-8288) can strip individual proofs before block inclusion and replace them with one block-wide aggregate proof without breaking user signatures or changing execution. The EIP-8288 draft still has 32-byte key and message fields, so it needs an update before it can cover 160-bit leanSPHINCS, which uses 40 bytes for each.',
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

export const PROOF_SOURCES = [
  eip8141('proof frames', 'proof-frames'),
  eip8141('why proof frames', 'proof-frames-instead-of-a-signature-list'),
  eip8141('claim-only verifiers', 'claim-only-protocol-verifiers'),
  eip8141('pure verification', 'pure-verification'),
  eip8141('aggregation', 'aggregation'),
  eip8141('non-EVM verifiers', 'non-evm-verifiers'),
  pr(12932),
  eip(8288),
]
