/**
 * Spec details and status: format changes, gas, open questions, the timeline
 * and devnets. Research's copy, following EIP-8141 at the commit
 * `EIP_8141_SPEC` pins. Prose is Markdown.
 */
import {
  call,
  discord,
  EIP_8141_SPEC_DATE,
  eip,
  eip8141,
  pr,
  type Source,
} from '../../article/content/sources'
import type { TableData } from '../../article/content/table'
import {
  type DatedEvent,
  SCOPE_DECISION_DATE,
} from '../../article/content/tracker'

export const FIELDS_INTRO =
  'Moving validation into frames reshapes the transaction envelope itself. The hardcoded ECDSA signature (`y_parity`, `r`, `s`) disappears, execution calls move into the `frames` list, and `sender` becomes an explicit field because nodes can no longer recover it from an ECDSA signature.'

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
  eip8141('payload encoding', 'payload-encoding'),
  eip8141('no authorization list', 'no-authorization-list'),
  eip8141('no access list', 'no-access-list'),
]

/** On top of what its frames use. */
const GAS_RULES: { charge: string; gas: string }[] = [
  { charge: 'Every transaction', gas: '12,000' },
  { charge: 'Each frame', gas: '475' },
  {
    charge: 'Each frame that sends ETH to another address',
    gas: '6,000',
  },
  { charge: 'Data', gas: 'EIP-7976 rates, proofs as non-zero bytes' },
  { charge: 'Floor, paid if larger', gas: '12,000 + 64 per RLP frame byte' },
]

export const GAS_RULES_TABLE: TableData = {
  headers: ['Charge', 'Gas'],
  rows: GAS_RULES.map((rule) => [rule.charge, rule.gas]),
}

export const GAS_NOTE =
  'Each frame sets its own **execution gas** and **state gas** limits, isolating frames so one call cannot drain another’s budget. At the transaction level, `max_fee` sets one unified cap in wei: the payer fronts the maximum possible cost upon approval and is refunded whatever goes unspent.'

export const GAS_SOURCES = [
  eip8141('gas accounting', 'gas-accounting'),
  eip8141('fee budget', 'fee-budget'),
  eip8141('two-dimensional gas budgets', 'two-dimensional-gas-budgets'),
  { label: 'Our cost breakdown', href: '/pqai#new-stack' },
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
    sources: [eip8141('mempool', 'mempool'), eip(8250), eip(8272), eip(8288)],
  },
  {
    title: 'Signature aggregation format',
    status: 'After Hegotá',
    body: 'The spec intentionally omits raw proof bytes from the signature hash so a future fork can strip them once a block-level aggregate STARK proof covers them, though the stripped wire encoding is not yet defined.',
    sources: [eip8141('aggregation', 'aggregation'), eip(8288)],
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
    date: EIP_8141_SPEC_DATE,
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
  /** ISO date, missing for a devnet that hasn't launched. */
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
