/**
 * Spec details and status: format changes, gas, open questions, the timeline
 * and devnets. Research's copy, following EIP-8141 at the commit
 * `EIP_8141_SPEC` pins. Prose is Markdown.
 */
import {
  call,
  discord,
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
  '`target` is always an explicit 20-byte address. `limits` sets separate execution gas and state gas caps for the frame. On `PROOF` frames, `data` carries a 66-to-130-byte claim (`k || m || key || msg`, where `k` and `m` are 1-byte length prefixes from 32 to 64) followed by the proof.'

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
    gas: '9,000 + 64 per byte across 70 fixed bytes per frame plus frame data, discounted to 48 per protocol-verifier proof byte',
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
    body: 'In our benchmarks, a FIPS-aligned SLH-DSA-SHA2-128-24 contract verifier takes ~146,000 execution gas and a [Tornado Cash](/privacy/projects/tornado-cash) Groth16 verifyProof call takes ~241,000 gas, putting both above the 100,000-gas public mempool cap. By contrast, `ethereum/lean-sphincs` prerelease `v0.3` includes a standalone 160-bit Geas assembly verifier at ~80.8k warm gas on Prague (`80,783` to `80,861` measured), fitting under the cap even without a precompile. Frame data costs are excluded from `MAX_VERIFY_GAS` and optional EIP-7997 deploy frames share the same cap, while Nethermind’s proposal to raise it to 300,000 gas (PR #12644) stays open pending `hegota-devnet-1` benchmarks.',
    sources: [
      pr(12644),
      pr(12617),
      pr(13028),
      call('aa', 8, '00:45:47'),
      call('pqel', 1, '02:56:15'),
      {
        label: 'ethereum/lean-sphincs v0.3',
        href: 'https://github.com/ethereum/lean-sphincs/releases/tag/v0.3',
      },
    ],
  },
  {
    title: 'Default account details and open spec tweaks',
    status: 'Open PRs',
    body: 'EIP-8141 merged delegating an EOA to `DEFAULT_ACCOUNT` (`0x8141`) with a post-quantum key in state for one-transaction migration. At Keystore Breakout #1 on December 30, participants broadly favored a shared Keystore (EIP-8571), while Mislav Javor backed dropping in-place mutation (still open for input), moving `setDelegate` out, and using ERC-7562 associated-storage mempool rules, with EIP vs ERC status still open. Other open drafts cover Category Labs’ drafts for codeless EOAs (EIP-8585) and keyed-account app code (EIP-8586) deferred to the January 5 PQ-EL breakout, claiming 32-byte Keccak-256 key hashes for leanSPHINCS (PR #13074), proposer-independent mempool validation simulation (PR #13035), replacing frame state gas with reservoir gas in `hegota-devnet-2` (PR #12981, decided at ACDT #109), transaction-scoped transient storage (PR #13054), and restricting `APPROVE` to `VERIFY` frames (PR #12907).',
    sources: [
      {
        label: 'Keystore Breakout #1, 00:14:02',
        href: 'https://forkcast.org/calls/one-off-2361/001#00:14:02',
      },
      {
        label: 'Keystore Breakout #1, 00:35:12',
        href: 'https://forkcast.org/calls/one-off-2361/001#00:35:12',
      },
      {
        label: 'Keystore Breakout #1, 00:36:16',
        href: 'https://forkcast.org/calls/one-off-2361/001#00:36:16',
      },
      {
        label: 'Keystore Breakout #1, 00:53:10',
        href: 'https://forkcast.org/calls/one-off-2361/001#00:53:10',
      },
      eip(8571),
      eip(8585),
      eip(8586),
      pr(12975),
      pr(12993),
      pr(13003),
      pr(13025),
      pr(13031),
      pr(13035),
      pr(13074),
      pr(12981),
      pr(13054),
      pr(12907),
      call('acdt', 109, '01:20:50'),
      call('acde', 252, '01:34:39'),
      {
        label: 'EOA to PQ in one tx (ethresear.ch)',
        href: 'https://ethresear.ch/t/no-need-to-move-out-from-eoa-to-pq-in-one-transaction/26495',
      },
    ],
  },
  {
    title: 'Final leanSPHINCS parameters',
    status: '160-bit merged Dec 21, under audit',
    body: 'PR #12932 merged 160-bit `LEANSPHINCS_VERIFIER` into EIP-8141, now live on `hegota-devnet-1` with `6,772`-byte signatures, `40`-byte keys and messages, and `23,500` verification gas. This matches `ethereum/lean-sphincs` prerelease `v0.3`, which specifies 130,687 standard or 33,981,680 automated signing requests, adaptive variable-width QRPM proofs (PR #165), and a ~80.8k warm-gas Geas EVM verifier on Prague. Open PR #13074 proposes claiming the 32-byte Keccak-256 hash of a leanSPHINCS public key instead of the raw 40-byte key, standalone EIPs remain open (PR #13011, PR #13013), and the scheme remains under audit.',
    sources: [
      pr(12932),
      pr(13011),
      pr(13013),
      pr(13074),
      call('acdt', 107, '00:21:56'),
      {
        label: 'ethereum/lean-sphincs v0.3',
        href: 'https://github.com/ethereum/lean-sphincs/releases/tag/v0.3',
      },
    ],
  },
  {
    title: 'Claims signed by retired keys',
    status: 'SECP256K1_VERIFIER still unaffected',
    body: 'Even after an account retires its key via EIP-7851, `SECP256K1_VERIFIER` proof-frame claims still verify for its address because `HASCLAIM` ignores account code. Contracts trusting `SECP256K1_VERIFIER`, including paymasters, can continue accepting the retired key, so users must withdraw from affected contracts before migrating. `ecRecover` is covered separately by EIP-8151 (scheduled for Bogotá) and the `VOUCH` opcode (EIP-8565), now running on `hegota-devnet-1`. On December 31, PR #13078 dropped obsolete mempool signer tracking from EIP-8151.',
    sources: [
      eip8141('accounts after set-delegate', 'accounts-after-set-delegate'),
      call('acdt', 108, '00:44:43'),
      eip(7851),
      eip(8151),
      eip(8565),
      pr(13078),
    ],
  },
  {
    title: 'Public mempool support for privacy protocols',
    status: 'Private mempool or relayer in Bogotá',
    body: 'Relayer-free withdrawals through a shared privacy-pool sender hit three Bogotá mempool limits: one pending transaction per sender on a single linear nonce, the 100,000-gas validation cap, and no external storage reads. Fresh-address pay-after-withdrawing avoids nonce collisions but falls outside the self-paying public mempool prefix. Full public-mempool support waits on keyed nonces (EIP-8250), recent roots (EIP-8272), STARK aggregation (EIP-8288), and a future keyed-aware mempool rule, leaving privacy protocols on private mempools or relayers in Bogotá.',
    sources: [eip8141('mempool', 'mempool'), eip(8250), eip(8272), eip(8288)],
  },
  {
    title: 'Signature aggregation format',
    status: 'After Bogotá',
    body: 'The spec intentionally omits raw proof bytes from the signature hash so a future fork can strip them once a block-level aggregate STARK proof covers them, though the stripped wire encoding is not yet defined. Open PR #13057 updates EIP-8288 for leanSPHINCS proof frames with 40-byte keys and messages.',
    sources: [eip8141('aggregation', 'aggregation'), eip(8288), pr(13057)],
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
      'Execution tests cut for hegota-devnet-1, adding EIP-8565 (VOUCH) and EIP-4758 (SENDALL) after dropping EIP-8141’s frame-only SELFDESTRUCT ban. EIP-8141 also added a forward-compatibility section.',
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
    date: '2026-12-24',
    title: 'Public-mempool self-deploy merged',
    description:
      'EIP-8141 added an optional EIP-7997 deploy frame to the public mempool’s validation prefix, counted inside the 100,000-gas execution and 500,000-gas state caps.',
    sources: [pr(13028), eip(7997)],
  },
  {
    date: '2026-12-29',
    title: 'hegota-devnet-1 launched and ACDE #252 decisions',
    description:
      'hegota-devnet-1 launched on tests-hegota-devnet@v1.0.0. At ACDE #252, core developers split EIP-8483 into Heze while keeping Bogotá for frame transactions, dropped EIP-4758 in favor of PR #13016 so SELFDESTRUCT keeps tx.sender intact, adopted SSZ tree hashing over RLP wire encoding with a fixed 70-byte per-frame floor (PR #12845), and targeted freezing the Bogotá spec before the January 16 to 18 Lisbon interop. Both PRs merged into EIP-8141 on December 30.',
    sources: [
      call('acde', 252, '01:05:01'),
      call('acde', 252, '01:10:09'),
      call('acde', 252, '01:18:56'),
      call('acde', 252, '01:28:51'),
      pr(13016),
      pr(12845),
      {
        label: 'hegota-devnet-1',
        href: 'https://hegota-devnet-1.ethpandaops.io',
      },
    ],
  },
  {
    date: SCOPE_DECISION_DATE,
    title: 'Bogotá spec freeze target',
    description:
      'Target cutoff to freeze the Bogotá frame-transactions specification before the January 16 to 18 Lisbon interop, alongside a loosely targeted mid-January hegota-devnet-2 carrying reservoir gas (PR #12981) and the 9,000-gas frame base cost.',
    sources: [
      call('acde', 252, '01:06:52'),
      call('acdt', 109, '01:20:50'),
      call('acdt', 109, '01:25:24'),
      pr(12981),
    ],
  },
  {
    date: '2027',
    title: 'Bogotá on mainnet',
    description:
      'No date set. Under December 29’s CL-first fork order, Bogotá (frame transactions) targets end of Q1 or early Q2 2027 after Heze and Izar.',
    sources: [call('acde', 252, '00:16:45'), call('acde', 252, '01:05:01')],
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
    status: 'Running (finalizing)',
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
    launched: '2026-12-29',
    status: 'Running (finalizing)',
    adds: 'Runs tests-hegota-devnet@v1.0.0: 160-bit leanSPHINCS (6,772 B) and leanXMSS, witness-free linear RLP tx hashes, default-code delegation (0x8141), 48 gas/B proof floor, self-paying public mempool, EIP-8565 (VOUCH), and pre-decoupling EIP-4758. Frame base gas stays at 12,000.',
    spec: devnetSpec('hegota-devnet-1'),
    sources: [
      {
        label: 'hegota-devnet-1',
        href: 'https://hegota-devnet-1.ethpandaops.io',
      },
      call('acdt', 108, '00:44:43'),
      call('acdt', 109, '00:29:32'),
      {
        label: 'tests-hegota-devnet@v1.0.0',
        href: 'https://github.com/ethereum/execution-specs/releases/tag/tests-hegota-devnet%40v1.0.0',
      },
    ],
  },
  {
    name: 'hegota-devnet-2',
    status: 'Planned (loosely mid-Jan)',
    adds: '9,000-gas frame base cost and reservoir gas (PR #12981) decided at ACDT #109, alongside merged EIP-8141 updates: SSZ tree hashing (PR #12845), the tx.sender SELFDESTRUCT carve-out (PR #13016), and self-deploy mempool rules (PR #13028).',
    sources: [
      call('acdt', 109, '01:20:50'),
      call('acdt', 109, '01:25:24'),
      call('acde', 252, '01:18:56'),
      call('acde', 252, '01:28:51'),
      pr(12981),
      pr(12845),
      pr(13016),
      pr(13028),
    ],
  },
]

export const DEVNETS_NOTE =
  'To inspect a live devnet, see [hegota-devnet-1.ethpandaops.io](https://hegota-devnet-1.ethpandaops.io) (launched December 29 on `tests-hegota-devnet@v1.0.0`), alongside [hegota-devnet-0.ethpandaops.io](https://hegota-devnet-0.ethpandaops.io) running the earlier 144-bit spec.'
