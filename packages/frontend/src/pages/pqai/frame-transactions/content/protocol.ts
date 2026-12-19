/**
 * Spec details and status: format changes, gas, open questions, the timeline
 * and devnets. Research's copy, following EIP-8141 at the commit
 * `EIP_8141_SPEC` pins. Prose is Markdown.
 */
import {
  call,
  discord,
  discordThread,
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
  '`limits` sets separate execution gas and state gas caps for the frame. On `PROOF` frames, `data` carries a 66-to-130-byte claim (`k || m || key || msg`, where `k` and `m` are 1-byte length prefixes from 32 to 64) followed by the proof.'

export const FIELD_SOURCES = [
  eip8141('payload encoding', 'payload-encoding'),
  eip8141('no authorization list', 'no-authorization-list'),
  eip8141('no access list', 'no-access-list'),
]

/** On top of what its frames use. */
const GAS_RULES: { charge: string; gas: string }[] = [
  { charge: 'Every transaction', gas: '9,000' },
  { charge: 'Each frame', gas: '475' },
  {
    charge: 'Each frame that sends ETH to another address',
    gas: '6,000',
  },
  { charge: 'Data', gas: 'EIP-7976 rates, proofs as non-zero bytes' },
  {
    charge: 'Floor, paid if larger',
    gas: '9,000 + 64 per RLP frame byte (48 per protocol-verifier proof byte)',
  },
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
  pr(12932),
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
    body: 'In our benchmarks, a FIPS-aligned SLH-DSA-SHA2-128-24 contract verifier takes ~146,000 execution gas and a [Tornado Cash](/privacy/projects/tornado-cash) Groth16 verifyProof call takes ~241,000 gas, putting both above the 100,000-gas public mempool cap. By contrast, `ethereum/lean-sphincs` `v0.1` includes a standalone 160-bit Geas assembly verifier at ~80.8k warm gas on Prague (`80,783` to `80,861` measured), fitting under the cap even without a precompile. Frame data costs are now excluded from `MAX_VERIFY_GAS`, while Nethermind’s proposal to raise the cap to 300,000 gas (PR #12644) stays open pending devnet-1 benchmarks.',
    sources: [
      pr(12644),
      pr(12617),
      call('aa', 8, '00:45:47'),
      call('pqel', 1, '02:56:15'),
      {
        label: 'ethereum/lean-sphincs v0.1',
        href: 'https://github.com/ethereum/lean-sphincs/releases/tag/v0.1',
      },
      {
        label: 'ethereum/lean-sphincs PR #120 (Geas)',
        href: 'https://github.com/ethereum/lean-sphincs/pull/120',
      },
    ],
  },
  {
    title: 'Proof frames, signing hash, and witness-free transaction hashes',
    status: 'Core claim and pricing rules merged, witness-free hashes open',
    body: 'Variable-length proof claims, memory-slice `HASCLAIM`, the 40-byte `SHAKE256` signing hash, the `9,000`-gas base cost, the `48`-gas/byte protocol-verifier proof floor, and `MAX_VERIFY_GAS` data exclusion have all merged into EIP-8141. What remains open: moving `LEANSPHINCS_VERIFIER` from 32-byte to 40-byte messages (PR #12932, while `secp256k1` stays at 32 bytes), dropping `witness_hash` from transaction hashes (PR #12882, after PR #12974 closed unmerged), and restricting `APPROVE` to `VERIFY` frames (PR #12907).',
    sources: [
      pr(12931),
      pr(12954),
      pr(12958),
      pr(12966),
      pr(12617),
      pr(12919),
      pr(12932),
      pr(12882),
      pr(12907),
    ],
  },
  {
    title: 'Final leanSPHINCS parameters',
    status: '144-bit in devnet-0, 160-bit for devnet-1',
    body: 'EIP-8141 still specifies 144-bit `LEANSPHINCS_VERIFIER` (`5,646`-byte signatures, `36`-byte keys, `21,200` gas) pending PR #12932 (`23,500` gas proposed at 160-bit). Upstream `ethereum/lean-sphincs` tagged its 160-bit `v0.1` pre-release on December 18 (`6,772`-byte signatures, `40`-byte keys and messages, 130,687 standard or 33,981,680 automated signing requests, QRPM proofs, and a ~80.8k warm-gas Geas EVM verifier on Prague). The scheme remains under audit ahead of `hegota-devnet-1`.',
    sources: [
      pr(12912),
      pr(12932),
      call('acdt', 107, '00:21:56'),
      {
        label: 'ethereum/lean-sphincs v0.1',
        href: 'https://github.com/ethereum/lean-sphincs/releases/tag/v0.1',
      },
      {
        label: 'ethereum/lean-sphincs PR #90 (160-bit)',
        href: 'https://github.com/ethereum/lean-sphincs/pull/90',
      },
      {
        label: 'ethereum/lean-sphincs PR #113 (QRPM)',
        href: 'https://github.com/ethereum/lean-sphincs/pull/113',
      },
      {
        label: 'ethereum/lean-sphincs PR #120 (Geas)',
        href: 'https://github.com/ethereum/lean-sphincs/pull/120',
      },
      {
        label: 'leanVM bindings-v0.25.0',
        href: 'https://github.com/leanEthereum/leanVM/releases/tag/bindings-v0.25.0',
      },
    ],
  },
  {
    title: 'EOA key retirement',
    status: 'EIP-7851 scheduled for Hegotá at ACDE #251',
    body: 'At ACDE #251 on December 17, core developers scheduled EIP-7851 (`SETSELFDELEGATE`, opcode `0xA7`) for Hegotá, declined EIP-8298 (`SETCODEFROM`), and merged initcode support during contract creation. Open follow-ups cover `set-key` on the default account (PR #12803) and atomic delegate-and-sweep test vectors (PR #12921).',
    sources: [
      call('acde', 251, '00:42:15'),
      call('acde', 251, '01:39:21'),
      eip(7851),
      eip(8298),
      pr(12947),
      pr(12803),
      pr(12921),
    ],
  },
  {
    title: 'Claims signed by retired keys',
    status: 'EIP-8151 scheduled, SECP256K1_VERIFIER still unaffected',
    body: 'Even after an account migrates via EIP-7851, `SECP256K1_VERIFIER` proof-frame claims still verify for its address because `HASCLAIM` ignores account code. Contracts that trust `SECP256K1_VERIFIER`, including canonical paymasters, can continue accepting the retired key, so users should withdraw from affected paymasters before migrating. For `ecRecover`, EIP-8151 is scheduled for Hegotá at `2,800` base gas (`3,000` warm, `5,900` cold, with EIP-7702 authorization recovery still `3,000`), and EIP-8565 merged a dedicated `VOUCH` opcode (`0xa5` provisional, `100` gas) for `hegota-devnet-1` in place of `TSTORE` vouching.',
    sources: [
      call('acde', 251, '00:42:39'),
      eip8141('accounts after set-delegate', 'accounts-after-set-delegate'),
      eip(8151),
      eip(8565),
      pr(12862),
      pr(12854),
      pr(12964),
      pr(12949),
      pr(12965),
      pr(12967),
      devnetSpec('hegota-devnet-1'),
    ],
  },
  {
    title: 'Companion EIPs, SELFDESTRUCT, and SSZ framing',
    status: 'Companions declined, RLP in devnet-1, SSZ vs RLP decision Dec 29',
    body: 'At ACDE #251 on December 17, core developers declined non-PQ companion EIPs (keyed nonces EIP-8250, recent roots EIP-8272, and transaction assertions EIP-7906) for Hegotá and banned `SELFDESTRUCT` inside frame transactions (demoting EIP-4758 to PFI as a fallback). `hegota-devnet-1` uses RLP with the 40-byte `SHAKE256` signing hash, while SSZ vs RLP (PR #12845) is deferred to December 29. EIP-8141 still reserves an empty `nonce_keys` field for future keyed nonces.',
    sources: [
      call('acde', 251, '00:30:35'),
      call('acde', 251, '01:39:21'),
      call('acde', 251, '01:44:59'),
      pr(12852),
      pr(12946),
      pr(12845),
      discordThread('allcoredevs', 'ACDE 251', '2026-12-17'),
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
    date: '2026-12-11',
    title: 'leanSPHINCS frozen and P256_VERIFIER removed',
    description:
      'LEANSPHINCS_VERIFIER frozen on 144-bit ethereum/lean-sphincs (5,646 B, 21,200 gas) and P256_VERIFIER removed.',
    sources: [pr(12853), pr(12912)],
  },
  {
    date: '2026-12-14',
    title: 'hegota-devnet-0 launched and 160-bit bump merged',
    description:
      'hegota-devnet-0 launched on the 144-bit spec while upstream ethereum/lean-sphincs moved to 160-bit (6,772 B) for devnet-1.',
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
    date: '2026-12-17',
    title: 'ACDE #251 scope set and proof-claim updates merged',
    description:
      'EIP-7851 and EIP-8151 scheduled for Hegotá, companion EIPs declined, and 40-byte SHAKE256 signing hashes, variable claims, and SELFDESTRUCT ban merged.',
    sources: [
      call('acde', 251, '00:42:15'),
      call('acde', 251, '00:42:39'),
      pr(12931),
      pr(12946),
      pr(12947),
      pr(12954),
      pr(12958),
    ],
  },
  {
    date: '2026-12-19',
    title: 'Frame pricing lowered and VOUCH opcode merged',
    description:
      'EIP-8141 cut base cost to 9,000 gas, excluded data from MAX_VERIFY_GAS, and lowered the proof floor to 48 gas/byte. EIP-8565 (VOUCH) merged and lean-sphincs tagged v0.1.',
    sources: [
      pr(12966),
      pr(12617),
      pr(12919),
      eip(8565),
      pr(12965),
      {
        label: 'ethereum/lean-sphincs v0.1',
        href: 'https://github.com/ethereum/lean-sphincs/releases/tag/v0.1',
      },
    ],
  },
  {
    date: '2026-12-21',
    title: 'hegota-devnet-1 launch (Dec 21 to 23)',
    description:
      'Second joint CL+EL Hegotá devnet with 160-bit leanSPHINCS and leanXMSS, lower frame pricing, and VOUCH (EIP-8565).',
    sources: [call('acde', 251, '00:27:09'), devnetSpec('hegota-devnet-1')],
  },
  {
    date: SCOPE_DECISION_DATE,
    title: 'ACDE #252: Hegotá spec freeze target',
    description:
      'Target for Hegotá spec freeze and the SSZ vs RLP decision, after a final week-of-Dec-21 check on EIP-8563 (keccak-f) and extra verifiers.',
    sources: [
      call('acde', 251, '00:30:35'),
      call('acde', 251, '01:17:46'),
      call('acde', 251, '01:40:40'),
      call('acde', 251, '01:40:54'),
    ],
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
    status: 'Shut down Dec 14',
    adds: 'SETCODEFROM, restricted ecRecover, all six clients',
    spec: devnetSpec('bogota-devnet-2'),
    sources: [discord('interop-_', '2026-12-14')],
  },
  {
    name: 'daisugi-devnet-0',
    launched: '2026-11-18',
    status: 'Shut down Dec 14',
    adds: 'leanSPHINCS aggregated into a STARK, Nethermind only',
    spec: devnetSpec('daisugi-devnet-0', 'pk910'),
    sources: [
      call('acdt', 105, '00:14:08'),
      discord('interop-_', '2026-12-14'),
    ],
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
    status: 'Target Dec 21 to 23',
    adds: 'RLP + 40-byte SHAKE256 signing hash, 160-bit leanSPHINCS (6,772 B) and leanXMSS, 9,000 base cost, 48 gas/B proof floor, and VOUCH (EIP-8565) (targeting tests-hegota-devnet@v1.0.0)',
    spec: devnetSpec('hegota-devnet-1'),
    sources: [call('acde', 251, '00:27:09'), call('acde', 251, '00:30:35')],
  },
]

export const DEVNETS_NOTE =
  'To inspect a live Hegotá devnet, see [hegota-devnet-0.ethpandaops.io](https://hegota-devnet-0.ethpandaops.io), which runs the December 11 frozen proof-frame spec.'
