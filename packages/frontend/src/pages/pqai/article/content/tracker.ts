/**
 * What Ethereum core developers are building to move off elliptic curves.
 * Every claim cites the call (with a timestamp), EIP, PR or Discord day it
 * comes from. Research keeps it current and bumps TRACKER_UPDATED_AT.
 */

import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { PQ_TRANSFER_GAS } from './costs'
import {
  call,
  discord,
  discordThread,
  eip,
  PQAI_2_POST,
  pr,
  type Source,
} from './sources'

/** The #pq-cl thread where core developers discussed post-quantum blobs. */
export const BLOB_THREAD = 'what_s the plan for blob txs_'

export const TRACKER_UPDATED_AT = '2026-12-19'

/** Target date for Hegotá spec freeze and remaining scope decisions (ACDE #252). */
export const SCOPE_DECISION_DATE = '2026-12-29'

/** Status for Hegotá, in the terms All Core Devs use. */
export type TrackerStatus =
  | 'scheduled'
  | 'considered'
  | 'draft'
  | 'declined'
  | 'later'

export interface TrackerItem {
  title: string
  /** EIP or PR numbers, shown next to the title. */
  refs: Source[]
  status: TrackerStatus
  /** Shown next to the status when the status alone misleads. */
  statusNote?: string
  /** One line for the page row. */
  oneLiner: string
  /** What it changes for accounts and apps. */
  summary: string
  /** The most recent development. */
  latest: string
  sources: Source[]
}

export interface DatedEvent {
  /** ISO date, or a month when the source gives no day. */
  date: string
  title: string
  description: string
  sources: Source[]
}

export const TRACKER_ITEMS: TrackerItem[] = [
  {
    title: 'Frame transactions',
    refs: [eip(8141)],
    status: 'scheduled',
    statusNote: 'Hegotá headliner',
    oneLiner:
      'Lets any account validate transactions with its own code instead of secp256k1.',
    summary:
      'Introduces a transaction type where validation is handled by ordinary EVM code rather than a hardcoded secp256k1 signature. Any account, including a migrated EOA, can use it to authorize transactions with a post-quantum signature, batch calls, or have a sponsor pay gas.',
    latest:
      'EIP-8141 merged variable-length proof claims, memory-slice HASCLAIM, the 40-byte SHAKE256 signing hash, a SELFDESTRUCT ban inside frames, a 9,000-gas base cost, a 48-gas/byte floor for protocol-verifier proofs, and the exclusion of frame data costs from MAX_VERIFY_GAS. At ACDE #251 on December 17, core developers declined companion EIPs (7906, 8250, 8272) for Hegotá and set hegota-devnet-1 (launching December 21 to 23) to use RLP framing, deferring SSZ vs RLP to December 29. Open drafts cover 40-byte / 160-bit leanSPHINCS (PR #12932), witness-free transaction hashes (PR #12882), restricting APPROVE to VERIFY frames (PR #12907), and default-account key setup (PR #12803).',
    sources: [
      call('acde', 244, '01:37:56'),
      call('acde', 245, '00:23:06'),
      call('acde', 249, '01:21:23'),
      call('acde', 251, '00:26:49'),
      call('acde', 251, '00:30:35'),
      call('acde', 251, '01:39:21'),
      call('acde', 251, '01:44:59'),
      call('pqel', 1, '02:10:05'),
      pr(12714),
      pr(12848),
      pr(12852),
      pr(12853),
      pr(12912),
      pr(12931),
      pr(12946),
      pr(12947),
      pr(12954),
      pr(12958),
      pr(12966),
      pr(12617),
      pr(12919),
      pr(12932),
      pr(12845),
      pr(12882),
      pr(12907),
      pr(12803),
      discordThread('allcoredevs', 'ACDE 251', '2026-12-17'),
    ],
  },
  {
    title: 'leanSPHINCS signatures',
    refs: [pr(12932)],
    status: 'draft',
    statusNote: '144-bit in devnet-0, 160-bit for devnet-1',
    oneLiner:
      'The hash-based signature scheme proposed for native verification.',
    summary:
      'A stateless, hash-based post-quantum signature scheme built entirely on the Keccak permutation, with Keccak-256 for verification and SHAKE256 for deriving secrets. Because it uses no elliptic curves, its security relies only on Keccak. EIP-8141 currently pins the 144-bit ethereum/lean-sphincs specification (5,646-byte signatures, 36-byte public keys, 21,200 verification gas) for hegota-devnet-0, while upstream moved to a 160-bit parameter set (6,772-byte signatures, 40-byte keys) for hegota-devnet-1.',
    latest:
      'Upstream ethereum/lean-sphincs tagged its 160-bit v0.1 pre-release on December 18, including Lean-verified signing limits (130,687 standard or 33,981,680 automated requests), single- and multi-user Quantum Random Permutation Model (QRPM) proofs, and a standalone Geas EVM assembly verifier (~80.8k warm gas on Prague, 80,783 to 80,861 measured, down from 91,330 in Solidity). Open EIP-8141 PR #12932 wires 40-byte / 160-bit leanSPHINCS (23,500 verification gas proposed) into EIP-8141 for hegota-devnet-1. At ACDE #251, a keccak-f[1600] opcode (EIP-8563) was set default in (not yet SFI) while SLH-DSA protocol verifiers (EIP-8562) were placed at PFI, default out, pending a final round the week of December 21.',
    sources: [
      pr(12714),
      pr(12912),
      pr(12931),
      pr(12954),
      pr(12932),
      pr(12961, 8563),
      pr(12945, 8562),
      call('acde', 251, '01:20:34'),
      call('acde', 251, '01:39:39'),
      call('acdt', 107, '00:21:56'),
      call('pqai', 1, '01:09:25'),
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
      {
        label: '160-bit security rationale',
        href: 'https://ethereum-magicians.org/t/why-160-bits-should-be-ethereums-long-term-security-level/30775',
      },
      PQAI_2_POST,
    ],
  },
  {
    title: 'SETSELFDELEGATE',
    refs: [eip(7851)],
    status: 'scheduled',
    statusNote: 'ACDE #251, 17 Dec',
    oneLiner: 'Lets an EOA permanently disable its old secp256k1 key.',
    summary:
      'Extends EIP-7702 with an ECDSA-disabled delegation indicator set via the SETSELFDELEGATE opcode (0xA7). Unlike reversible EIP-7702 delegations, this indicator locks out the EOA’s old secp256k1 key from signing transactions while keeping smart-account delegation behavior.',
    latest:
      'Scheduled for Hegotá at ACDE #251 on December 17, while EIP-8298 (SETCODEFROM) was declined. Opcode 0xA7, the EIP-8141 default-account set-delegate path, initcode support during contract creation, and stealth-wallet sweep rules are all merged. Open work covers setting keys on the default account (PR #12803) and atomic delegate-and-sweep test vectors (PR #12921).',
    sources: [
      call('acde', 251, '00:42:15'),
      call('acde', 251, '01:39:21'),
      call('pqel', 1, '01:19:44'),
      eip(8298),
      pr(12871),
      pr(12853),
      pr(12884),
      pr(12903),
      pr(12947),
      pr(12803),
      pr(12921),
    ],
  },
  {
    title: 'Restricted ecrecover',
    refs: [eip(8151)],
    status: 'scheduled',
    statusNote: 'ACDE #251, 17 Dec',
    oneLiner:
      'Blocks apps from accepting old-key signatures after an account migrates.',
    summary:
      'Prevents the ecrecover precompile from returning any address that holds contract code (excluding EIP-7702 delegations). Once an account migrates permanently, offchain permits and orders signed by its retired secp256k1 key stop working across all ecrecover-based contracts. A vouching rule lets a migrated account authorize a single signature so funds in immutable multisigs are not stranded.',
    latest:
      'Scheduled for Hegotá at ACDE #251 on December 17, with developers urging wallets and apps on ecrecover-only flows to review impact early. Base ecrecover gas is now 2,800 (3,000 warm, 5,900 cold), while EIP-7702 authorization recovery stays at 3,000 gas. To keep TSTORE frame-scoped, EIP-8565 merged a dedicated VOUCH opcode (provisional 0xa5, 100 gas) on December 18, replacing TSTORE vouching in the hegota-devnet-1 draft spec.',
    sources: [
      call('acde', 251, '00:42:39'),
      call('acde', 251, '01:47:20'),
      call('pqel', 1, '02:31:11'),
      call('pqai', 1, '00:47:15'),
      eip(8565),
      pr(12862),
      pr(12891),
      pr(12854),
      pr(12959),
      pr(12964),
      pr(12949),
      pr(12965),
      pr(12967),
      discordThread('pq-el', 'EIP-8151 vouching', '2026-12-17'),
      {
        label: 'hegota-devnet-1 spec',
        href: 'https://notes.ethereum.org/@ethpandaops/hegota-devnet-1',
      },
      {
        label: 'pq-chain-analysis',
        href: 'https://github.com/ethereum/pq-chain-analysis',
      },
      {
        label: 'optimism#24500',
        href: 'https://github.com/ethereum-optimism/optimism/issues/24500',
      },
    ],
  },
  {
    title: 'Validation gas cap',
    refs: [pr(12644)],
    status: 'draft',
    statusNote: 'stays at 100,000 for now',
    oneLiner: 'Caps how much gas validation can spend in the public mempool.',
    summary:
      'The public mempool currently limits a frame transaction’s validation prefix (including proof frames) to 100,000 execution gas. Native 160-bit leanSPHINCS verification takes 23,500 gas as proposed in PR #12932 (up from 21,200 on devnet-0), so up to four still fit within the cap. Upstream ethereum/lean-sphincs (v0.1 pre-release, December 18) reports ~80.8k warm gas on Prague (80,783 to 80,861 measured, down from 91,330 worst case in Solidity) for its standalone 160-bit Geas assembly verifier, keeping leanSPHINCS under the cap even in EVM code, whereas a FIPS-aligned SLH-DSA-SHA2-128-24 contract verifier (~146,000 gas) and a [Tornado Cash](/privacy/projects/tornado-cash) Groth16 verifyProof call (~241,000 gas) stay above it.',
    latest:
      'On December 18, PR #12617 merged to keep frame data costs out of MAX_VERIFY_GAS (closing PR #12972). Nethermind’s proposal to raise the cap to 300,000 gas (PR #12644) remains open, and core developers kept the cap at 100,000 gas for now pending further worst-case mempool benchmarks on devnet-1 client implementations.',
    sources: [
      call('aa', 8, '00:30:05'),
      call('aa', 8, '00:45:47'),
      call('pqel', 1, '02:56:15'),
      pr(12644),
      pr(12617),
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
    title: 'Validator PQ pre-registration',
    refs: [eip(8483)],
    status: 'scheduled',
    statusNote: 'scheduled at ACDC #193',
    oneLiner:
      'Lets validators and builders commit post-quantum keys before BLS breaks.',
    summary:
      'Adds execution-layer predeploy contracts and EIP-7685 requests so validator and builder withdrawal addresses can register a leanXMSS public key with proof of possession before consensus moves off BLS (EIP-8530). Unregistered validators would be exited at the consensus switch with a 16,384-epoch withdrawal delay.',
    latest:
      'On December 18, PQ-CL Breakout #11 agreed to disable attester slashings until Izar while keeping proposer slashings, updating EIP-8560 for confirmation at ACDC #194 on December 22. EIP-8483 also merged its standalone leanXMSS verifier bytecodes and a fixed +12,000 BAL allowance for system items alongside leanVM bindings-v0.25.0 for hegota-devnet-1. Earlier on December 17, ACDE #251 declined EIP-8148 (custom sweep threshold) for Hegotá, orb-devnet-0 launched, and consensus-specs merged a change so Izar locks legacy 0x00 balances (268,550 ETH) in state rather than sweeping them to the zero address.',
    sources: [
      eip(8530),
      eip(8558),
      eip(8559),
      eip(8560),
      eip(8365),
      eip(8394),
      eip(7805),
      pr(12908),
      pr(12911),
      pr(12927),
      pr(12962),
      pr(12978),
      pr(12982),
      call('acde', 251, '00:07:49'),
      call('acde', 251, '00:13:48'),
      call('acde', 251, '00:24:31'),
      call('pqcl', 10, '00:05:47'),
      call('pqcl', 10, '01:27:39'),
      {
        label: 'PQ-CL #11 (Dec 18)',
        href: 'https://forkcast.org/calls/pqcl/011/',
      },
      {
        label: 'ACDC #193 (Dec 10)',
        href: 'https://forkcast.org/calls/acdc/193/',
      },
      {
        label: 'ethereum/sys-asm#62',
        href: 'https://github.com/ethereum/sys-asm/pull/62',
      },
      {
        label: 'leanVM bindings-v0.25.0',
        href: 'https://github.com/leanEthereum/leanVM/releases/tag/bindings-v0.25.0',
      },
      {
        label: 'consensus-specs#6019',
        href: 'https://github.com/ethereum/consensus-specs/pull/6019',
      },
      discordThread('pq-el', 'EIP-8483 status_progress', '2026-12-17'),
      discordThread('pq-cl', 'breakout dec 18th', '2026-12-18'),
      discord('pq-cl', '2026-12-17'),
      discord('interop-_', '2026-12-17'),
    ],
  },
  {
    title: 'ML-DSA precompile',
    refs: [eip(8355)],
    status: 'declined',
    oneLiner: 'A precompile for NIST’s lattice-based signature standard.',
    summary:
      'Proposed adding native verification for ML-DSA (Dilithium), NIST’s lattice-based signature standard. Core developers declined it in October in favor of hash-based signatures. Accounts can still verify lattice signatures in smart-contract code: in our local benchmarks of ZKNOX’s experimental Yul/SWAR verifiers (using an external Keccak-f[1600] helper contract), NIST ML-DSA-44 takes ~894,000 execution gas (~1.54M gas total under Glamsterdam’s EIP-7976 calldata floor when passing its 21.2 KB expanded key in calldata, or ~32.5M one-time EIP-8037 state gas to store it via SSTORE2), Keccak-based ETH-Dilithium takes ~539,000 execution gas, and NIST Falcon-512 takes ~635,000 execution gas (using pre-NTT compacted keys and signatures). All remain unaudited.',
    latest:
      'At ACDE #251 on December 17, core developers placed additional protocol signature verifiers (ML-DSA-44, SLH-DSA EIP-8562, and P-384/P-521) at PFI, default out for Hegotá, with a final round targeted for the week of December 21. A keccak-f[1600] opcode (EIP-8563) was set default in (not yet SFI) to accelerate hash-based verifiers in EVM code. Either way, frame transactions let any account verify whatever signature scheme its contract code implements.',
    sources: [
      call('acde', 247, '01:27:03'),
      call('acde', 249, '01:07:04'),
      call('acde', 251, '01:17:46'),
      call('acde', 251, '01:20:34'),
      call('acde', 251, '01:39:39'),
      call('pqai', 1, '01:35:17'),
      pr(12902),
      pr(12945, 8562),
      pr(12955),
      pr(12961, 8563),
      {
        label: 'ZKNoxHQ/ETHDILITHIUM (perf/dot-kernels)',
        href: 'https://github.com/ZKNoxHQ/ETHDILITHIUM/tree/ec2f7e6',
      },
      {
        label: 'ZKNoxHQ/ETHFALCON (exp/falcon1024)',
        href: 'https://github.com/ZKNoxHQ/ETHFALCON/tree/189c486',
      },
      eip(7976),
      eip(8037),
    ],
  },
  {
    title: 'Signature aggregation',
    refs: [eip(8288)],
    status: 'later',
    oneLiner:
      'Compresses all post-quantum signatures in a block into one STARK proof.',
    summary:
      'Folds every post-quantum signature in a block into a single STARK proof so multi-kilobyte signatures (6,772 bytes under the 160-bit hegota-devnet-1 parameters, up from 5,646 bytes on devnet-0) stop consuming block space individually.',
    latest: `Hegotá will ship without aggregation, leaving a minimal 160-bit leanSPHINCS transfer at ${formatNumberWithCommas(PQ_TRANSFER_GAS)} gas even after December’s base-cost and proof-floor cuts. Developers target EIP-8288 for a subsequent I* upgrade and are choosing leanSPHINCS parameters so users only migrate once. EIP-8288’s draft still uses 32-byte key and message fields and needs an update for 40-byte 160-bit leanSPHINCS.`,
    sources: [
      call('aa', 8, '00:16:08'),
      call('focil', 47, '00:17:15'),
      call('pqts', 19, '00:30:51'),
      call('pqai', 1, '00:22:51'),
    ],
  },
  {
    title: 'Post-quantum blobs',
    refs: [pr(12604, 8479)],
    status: 'later',
    oneLiner:
      'Replaces pairing-based KZG blob commitments with hash-based proofs.',
    summary:
      'Replaces the KZG commitments and proofs used by EIP-4844 blobs with Merkle roots and a hash-based STARK proof. Rollups would submit blobs via frame transactions using a new versioned-hash format. The draft does not yet specify how smart contracts verify blob contents onchain, which rollups currently do via the KZG point-evaluation precompile.',
    latest:
      'Targeted for Izar, the upgrade after Hegotá, alongside the aggregation layer it depends on (EIP-8288), leaving KZG in place for Hegotá. One tentative rationale was that rollups could fall back to calldata in an emergency, though at recent mainnet averages (~5.85 blobs per block, peaking at 20), moving blobs to calldata under Glamsterdam’s 64-gas-per-byte floor (EIP-7976) would consume ~49M gas per block on average (nearly half of Glamsterdam’s 100M gas target) and up to ~168M gas at 20 blobs against a 200M limit, pushing rollups off Ethereum data availability.',
    sources: [
      discordThread('pq-cl', BLOB_THREAD, '2026-11-29'),
      discordThread('pq-cl', BLOB_THREAD, '2026-11-30'),
      eip(7976),
    ],
  },
]

export const DECISIONS_DUE: DatedEvent[] = [
  {
    date: '2026-12-21',
    title: 'hegota-devnet-1 launch (Dec 21 to 23)',
    description:
      'Second joint CL+EL Hegotá devnet (launching December 21 to 23), carrying RLP framing, the 40-byte SHAKE256 signing hash, 160-bit leanSPHINCS and leanXMSS, 9,000 base cost, 48 gas/byte proof floor, and VOUCH (EIP-8565).',
    sources: [
      call('acde', 251, '00:27:09'),
      call('acde', 251, '00:30:35'),
      eip(8565),
      {
        label: 'hegota-devnet-1 spec',
        href: 'https://notes.ethereum.org/@ethpandaops/hegota-devnet-1',
      },
    ],
  },
  {
    date: '2026-12-22',
    title: 'ACDC #194: PQ Orbit vs PQ Gasper Q&A and EIP-8560',
    description:
      'All Core Devs Consensus (#194, moved from December 24) holds a public Q&A on choosing PQ Orbit (EIP-8558) vs PQ Gasper for Izar and reviews PQ-CL Breakout #11’s decision to disable attester slashings until Izar (EIP-8560).',
    sources: [
      call('pqcl', 10, '01:27:39'),
      eip(8560),
      pr(12982),
      {
        label: 'ACDC #194 agenda',
        href: 'https://github.com/ethereum/pm/issues/2346',
      },
    ],
  },
  {
    date: SCOPE_DECISION_DATE,
    title: 'ACDE #252: Hegotá spec freeze target',
    description:
      'Rescheduled from December 31 to Tuesday December 29 at 14:00 UTC. Targets Hegotá spec freeze (if safe) and the SSZ vs RLP framing decision, following a final round the week of December 21 on EIP-8563 (keccak-f, default in) and additional signature verifiers (default out).',
    sources: [
      call('acde', 251, '00:30:35'),
      call('acde', 251, '01:17:46'),
      call('acde', 251, '01:40:40'),
      call('acde', 251, '01:40:54'),
      pr(12961, 8563),
      pr(12945, 8562),
    ],
  },
  {
    date: '2027-01-26',
    title: 'Glamsterdam on mainnet',
    description:
      'Confirmed at ACDE #251 for January 26, 2027 at 14:40 UTC (epoch 505,600) following Hoodi’s fork and finalization on December 15, clearing the mainnet slot ahead of Hegotá.',
    sources: [
      call('acde', 251, '00:06:30'),
      call('acdt', 107, '00:20:37'),
      {
        label: 'Hoodi Dora explorer',
        href: 'https://dora.hoodi.ethpandaops.io',
      },
    ],
  },
  {
    date: '2027',
    title: 'Hegotá on mainnet',
    description:
      'No mainnet date is set yet. On December 8, the Ethereum Foundation stated it favors targeting Q1 2027, while client teams estimated end of Q1 to May or June 2027.',
    sources: [PQAI_2_POST, call('acde', 250, '00:24:21')],
  },
]
