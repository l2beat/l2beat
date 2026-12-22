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
    ],
  },
  {
    title: 'Default account details and open spec tweaks',
    status: 'Open PRs',
    body: 'EIP-8141 merged delegating an EOA to `DEFAULT_ACCOUNT` (`0x8141`) with a post-quantum key in state for one-transaction migration. Open follow-ups explore moving default-account keys into a minimal Keystore and answering calls (PR #13003, PR #13015, PR #12993), replacing frame state gas with reservoir gas in devnet-2 (PR #12981), restricting `APPROVE` to `VERIFY` frames (PR #12907), and an alternative to EIP-4758 that keeps EIP-6780 for other contracts and only prevents deleting `tx.sender` (PR #13016).',
    sources: [
      pr(12975),
      pr(12993),
      pr(13003),
      pr(13015),
      pr(12981),
      pr(12907),
      eip(4758),
      pr(13016),
      {
        label: 'EOA to PQ in one tx (ethresear.ch)',
        href: 'https://ethresear.ch/t/no-need-to-move-out-from-eoa-to-pq-in-one-transaction/26495',
      },
    ],
  },
  {
    title: 'Final leanSPHINCS parameters',
    status: '160-bit merged Dec 21, under audit',
    body: 'PR #12932 merged 160-bit `LEANSPHINCS_VERIFIER` into EIP-8141 for `hegota-devnet-1`, with `6,772`-byte signatures, `40`-byte keys and messages, and `23,500` verification gas. This matches `ethereum/lean-sphincs` `v0.1`, which specifies 130,687 standard or 33,981,680 automated signing requests and a ~80.8k warm-gas Geas EVM verifier on Prague. Standalone EIPs for leanSPHINCS and its protocol verifier opened on December 22 (PR #13011, PR #13013), and the scheme remains under audit.',
    sources: [
      pr(12932),
      pr(13011),
      pr(13013),
      call('acdt', 107, '00:21:56'),
      {
        label: 'ethereum/lean-sphincs v0.1',
        href: 'https://github.com/ethereum/lean-sphincs/releases/tag/v0.1',
      },
    ],
  },
  {
    title: 'Claims signed by retired keys',
    status: 'SECP256K1_VERIFIER still unaffected',
    body: 'Even after an account retires its key via EIP-7851, `SECP256K1_VERIFIER` proof-frame claims still verify for its address because `HASCLAIM` ignores account code. Contracts trusting `SECP256K1_VERIFIER`, including paymasters, can continue accepting the retired key, so users must withdraw from affected contracts before migrating. `ecRecover` is covered separately by EIP-8151 (scheduled for Hegotá) and the `VOUCH` opcode (EIP-8565), added to `hegota-devnet-1` at ACDT #108.',
    sources: [
      eip8141('accounts after set-delegate', 'accounts-after-set-delegate'),
      call('acdt', 108, '00:44:43'),
      eip(7851),
      eip(8151),
      eip(8565),
    ],
  },
  {
    title: 'SSZ tree hashing vs linear hashing',
    status: 'Decision Dec 29',
    body: '`hegota-devnet-1` uses linear hashing over RLP with the 40-byte `SHAKE256` signing hash. PR #12845 keeps RLP wire encoding while switching signing and commitment hashes to SSZ tree hashes, with the decision expected at ACDE #252 on December 29.',
    sources: [
      call('acde', 251, '00:30:35'),
      call('acdt', 108, '01:22:18'),
      pr(12845),
      discordThread('allcoredevs', 'ACDE 251', '2026-12-17'),
    ],
  },
  {
    title: 'Public mempool support for privacy protocols',
    status: 'Private mempool or relayer in Hegotá',
    body: 'Relayer-free withdrawals through a shared privacy-pool sender hit three Hegotá mempool limits: one pending transaction per sender on a single linear nonce, the 100,000-gas validation cap, and no external storage reads. Fresh-address pay-after-withdrawing avoids nonce collisions but falls outside the self-paying public mempool prefix. Full public-mempool support waits on keyed nonces (EIP-8250), recent roots (EIP-8272), STARK aggregation (EIP-8288), and a future keyed-aware mempool rule, leaving privacy protocols on private mempools or relayers in Hegotá.',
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
    title:
      '160-bit leanSPHINCS, witness-free hashes, default-account keys, and self-paying mempool merged',
    description:
      'EIP-8141 merged 160-bit leanSPHINCS (23,500 gas), witness-free transaction hashes, default-code delegation with a key in state (0x8141), and self-paying-only public mempool rules.',
    sources: [pr(12932), pr(12882), pr(12975), pr(12991)],
  },
  {
    date: '2026-12-22',
    title: 'tests-hegota-devnet@v1.0.0 cut and EIP-4758 SFI’d',
    description:
      'Execution tests cut for hegota-devnet-1 (launch targeted Dec 22 to 23), adding EIP-8565 (VOUCH) and EIP-4758 (SENDALL) after dropping EIP-8141’s frame-only SELFDESTRUCT ban. EIP-8141 also added a forward-compatibility section.',
    sources: [
      call('acdt', 108, '00:44:43'),
      call('acdc', 194, '00:03:58'),
      eip(4758),
      eip(8565),
      pr(13001),
      pr(12984),
      {
        label: 'tests-hegota-devnet@v1.0.0',
        href: 'https://github.com/ethereum/execution-specs/releases/tag/tests-hegota-devnet%40v1.0.0',
      },
      devnetSpec('hegota-devnet-1'),
    ],
  },
  {
    date: SCOPE_DECISION_DATE,
    title: 'ACDE #252: Hegotá spec freeze target',
    description:
      'Target for Hegotá spec freeze and the choice between linear hashing and SSZ tree hashing, alongside remaining crypto-verifier items. On the agenda, lightclient proposed freezing scope before the Jan 16 to 18 Lisbon interop, with the first testnet in mid-February at the earliest.',
    sources: [
      {
        label: 'ACDE #252 agenda',
        href: 'https://github.com/ethereum/pm/issues/2353',
      },
      call('acde', 251, '00:30:35'),
      call('acde', 251, '01:17:46'),
      pr(12845),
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
    status: 'Tests v1.0.0 cut Dec 22, launch Dec 22 to 23',
    adds: '160-bit leanSPHINCS (6,772 B) and leanXMSS, witness-free tx hashes, default-code delegation (0x8141), 48 gas/B proof floor, self-paying public mempool, EIP-8565 (VOUCH), and EIP-4758 (SENDALL). Frame base gas stays at 12,000 until devnet-2.',
    spec: devnetSpec('hegota-devnet-1'),
    sources: [
      call('acdt', 108, '00:44:43'),
      call('acdt', 108, '01:08:09'),
      {
        label: 'tests-hegota-devnet@v1.0.0',
        href: 'https://github.com/ethereum/execution-specs/releases/tag/tests-hegota-devnet%40v1.0.0',
      },
    ],
  },
]

export const DEVNETS_NOTE =
  'To inspect a live Hegotá devnet, see [hegota-devnet-0.ethpandaops.io](https://hegota-devnet-0.ethpandaops.io), which runs the December 11 frozen proof-frame spec.'
