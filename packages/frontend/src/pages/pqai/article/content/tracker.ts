/**
 * What Ethereum core developers are building to move off elliptic curves.
 * Every claim cites the call (with a timestamp), EIP, PR or Discord day it
 * comes from. Research keeps it current and bumps TRACKER_UPDATED_AT.
 */

import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { PQ_TRANSFER_GAS } from './costs'
import {
  call,
  discordThread,
  eip,
  eip8141,
  PQAI_2_POST,
  pr,
  type Source,
} from './sources'

/** The #pq-cl thread where core developers discussed post-quantum blobs. */
export const BLOB_THREAD = 'what_s the plan for blob txs_'

export const TRACKER_UPDATED_AT = '2026-12-21'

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
      'On December 19 to 21, EIP-8141 merged 160-bit leanSPHINCS (40-byte keys and messages, 23,500 gas), witness-free transaction hashes (matching the 32-byte signature hash), one-transaction EOA migration via default-code delegation with a key in state (0x8141), and self-paying-only public mempool propagation, following earlier base-cost (9,000 gas) and proof-floor (48 gas/byte) cuts. hegota-devnet-1 uses RLP framing, with SSZ vs RLP (PR #12845) deferred to December 29. Open work covers default-account ergonomics (PR #12993, PR #12997), reservoir gas (PR #12981), and restricting APPROVE to VERIFY frames (PR #12907).',
    sources: [
      call('acde', 245, '00:23:06'),
      call('acde', 251, '00:30:35'),
      call('acde', 251, '01:39:21'),
      pr(12845),
      pr(12907),
      pr(12981),
      pr(12993),
      pr(12997),
      {
        label: 'EOA to PQ in one tx (ethresear.ch)',
        href: 'https://ethresear.ch/t/no-need-to-move-out-from-eoa-to-pq-in-one-transaction/26495',
      },
    ],
  },
  {
    title: 'leanSPHINCS signatures',
    refs: [eip8141('leanSPHINCS', 'leansphincs-signatures')],
    status: 'scheduled',
    statusNote: '160-bit merged, under audit',
    oneLiner: 'The hash-based signature scheme verified natively in EIP-8141.',
    summary:
      'A stateless, hash-based post-quantum signature scheme built entirely on Keccak (Keccak-256 for verification, SHAKE256 for key derivation). EIP-8141 specifies the 160-bit parameter set (6,772-byte signatures, 40-byte keys and messages, 23,500 verification gas), up from the 144-bit parameters running on hegota-devnet-0.',
    latest:
      'PR #12932 merged 160-bit leanSPHINCS into EIP-8141 on December 21 for hegota-devnet-1, following ethereum/lean-sphincs v0.1 (130,687 standard or 33,981,680 automated requests, QRPM proofs, and a ~80.8k warm-gas standalone Geas EVM verifier on Prague). At ACDE #251, a keccak-f[1600] opcode (EIP-8563) was set default in (not yet SFI) while SLH-DSA protocol verifiers (EIP-8562) were placed at PFI, default out, pending a final round this week.',
    sources: [
      pr(12932),
      pr(12961, 8563),
      pr(12945, 8562),
      call('acde', 251, '01:20:34'),
      call('acdt', 107, '00:21:56'),
      {
        label: 'ethereum/lean-sphincs v0.1',
        href: 'https://github.com/ethereum/lean-sphincs/releases/tag/v0.1',
      },
      {
        label: 'leanVM bindings-v0.26.0',
        href: 'https://github.com/leanEthereum/leanVM/releases/tag/bindings-v0.26.0',
      },
      {
        label: '160-bit security rationale',
        href: 'https://ethereum-magicians.org/t/why-160-bits-should-be-ethereums-long-term-security-level/30775',
      },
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
      'Scheduled for Hegotá at ACDE #251 on December 17, while EIP-8298 (SETCODEFROM) was declined. Opcode 0xA7, initcode support during contract creation, and EIP-8141’s default-code set-key and set-delegate paths are all merged, letting an EOA migrate to a post-quantum key in one transaction without deploying a wallet. Open drafts (PR #12993, PR #12997) explore ERC-1271 and EXTCODE behavior for default accounts.',
    sources: [
      call('acde', 251, '00:42:15'),
      call('acde', 251, '01:39:21'),
      eip(8298),
      pr(12975),
      pr(12983),
      pr(12993),
      pr(12997),
      {
        label: 'EOA to PQ in one tx (ethresear.ch)',
        href: 'https://ethresear.ch/t/no-need-to-move-out-from-eoa-to-pq-in-one-transaction/26495',
      },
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
      'Scheduled for Hegotá at ACDE #251 on December 17, with developers urging wallets and apps on ecrecover-only flows to review impact early. Base ecrecover gas is 2,800 (3,000 warm, 5,900 cold, while EIP-7702 authorization recovery stays at 3,000). On December 21, PR #12983 cleanly separated vouching out of EIP-8151 into EIP-8565 (VOUCH opcode, provisional 0xa5, 100 gas), with ACDT #108 reviewing its inclusion in hegota-devnet-1.',
    sources: [
      call('acde', 251, '00:42:39'),
      call('acde', 251, '01:47:20'),
      eip(8565),
      pr(12983),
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
      'The public mempool limits a frame transaction’s validation prefix (including proof frames) to 100,000 execution gas. Native 160-bit leanSPHINCS takes 23,500 gas, so up to four fit, and the standalone Geas EVM verifier (~80.8k warm gas) also stays under the cap. By contrast, a FIPS-aligned SLH-DSA-SHA2-128-24 contract verifier (~146,000 gas) and a [Tornado Cash](/privacy/projects/tornado-cash) Groth16 verifyProof call (~241,000 gas) exceed it.',
    latest:
      'On December 18, PR #12617 merged to keep frame data costs out of MAX_VERIFY_GAS (closing PR #12972). Nethermind’s proposal to raise the cap to 300,000 gas (PR #12644) remains open, and core developers kept the cap at 100,000 gas for now pending further worst-case mempool benchmarks on devnet-1 client implementations.',
    sources: [
      call('aa', 8, '00:45:47'),
      call('pqel', 1, '02:56:15'),
      pr(12617),
      {
        label: 'ethereum/lean-sphincs v0.1',
        href: 'https://github.com/ethereum/lean-sphincs/releases/tag/v0.1',
      },
    ],
  },
  {
    title: 'Validator PQ pre-registration',
    refs: [eip(8483)],
    status: 'scheduled',
    statusNote: 'ACDC #193, 10 Dec',
    oneLiner:
      'Lets validators and builders commit post-quantum keys before BLS breaks.',
    summary:
      'Adds execution-layer predeploy contracts and EIP-7685 requests so validator and builder withdrawal addresses can register a leanXMSS public key with proof of possession before consensus moves off BLS (EIP-8530). Unregistered validators would be exited at the consensus switch with a 16,384-epoch withdrawal delay.',
    latest:
      'On December 18, PQ-CL Breakout #11 agreed to disable attester slashings until Izar while keeping proposer slashings, updating EIP-8560 for confirmation at ACDC #194 on December 22. EIP-8483 also merged its standalone leanXMSS verifier bytecodes and a fixed +12,000 BAL allowance for system items alongside leanVM bindings-v0.25.0 for hegota-devnet-1. Earlier on December 17, ACDE #251 declined EIP-8148 (custom sweep threshold) for Hegotá, orb-devnet-0 launched, and consensus-specs merged a change so Izar locks legacy 0x00 balances (268,550 ETH) in state rather than sweeping them to the zero address.',
    sources: [
      eip(8530),
      eip(8560),
      call('acde', 251, '00:07:49'),
      call('acde', 251, '00:13:48'),
      {
        label: 'PQ-CL #11 (Dec 18)',
        href: 'https://forkcast.org/calls/pqcl/011/',
      },
      {
        label: 'ACDC #193 (Dec 10)',
        href: 'https://forkcast.org/calls/acdc/193/',
      },
      {
        label: 'leanVM bindings-v0.25.0',
        href: 'https://github.com/leanEthereum/leanVM/releases/tag/bindings-v0.25.0',
      },
      {
        label: 'consensus-specs#6019',
        href: 'https://github.com/ethereum/consensus-specs/pull/6019',
      },
      discordThread('pq-cl', 'breakout dec 18th', '2026-12-18'),
    ],
  },
  {
    title: 'ML-DSA precompile',
    refs: [eip(8355)],
    status: 'declined',
    oneLiner: 'A precompile for NIST’s lattice-based signature standard.',
    summary:
      'Proposed native verification for ML-DSA (Dilithium), NIST’s lattice-based standard, declined in October in favor of hash-based signatures. Accounts can still verify lattice schemes in contract code: in our local benchmarks of ZKNOX’s unaudited Yul/SWAR verifiers, ML-DSA-44 takes ~894,000 execution gas (~1.54M total under Glamsterdam’s calldata floor for its 21.2 KB expanded key, or ~32.5M one-time EIP-8037 state gas via SSTORE2), Keccak-based ETH-Dilithium takes ~539,000 gas, and Falcon-512 takes ~635,000 gas.',
    latest:
      'At ACDE #251 on December 17, core developers placed additional protocol signature verifiers (ML-DSA-44, SLH-DSA EIP-8562, and P-384/P-521) at PFI, default out for Hegotá, with a final round targeted for the week of December 21. A keccak-f[1600] opcode (EIP-8563) was set default in (not yet SFI) to accelerate hash-based verifiers in EVM code. Either way, frame transactions let any account verify whatever signature scheme its contract code implements.',
    sources: [
      call('acde', 247, '01:27:03'),
      call('acde', 251, '01:17:46'),
      call('acde', 251, '01:20:34'),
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
      'Targeted for Izar alongside STARK aggregation (EIP-8288), leaving KZG in place for Hegotá. An emergency fallback from blobs to calldata is impractical under Glamsterdam’s 64-gas/byte floor (EIP-7976): at recent mainnet levels (~5.85 blobs per block average, peaking at 20), calldata would consume ~49M gas on average (nearly half the 100M target) and ~168M at peak against a 200M limit.',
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
      'Second joint CL+EL Hegotá devnet (launching December 21 to 23), carrying 160-bit leanSPHINCS and leanXMSS, witness-free tx hashes, default-code delegation, self-paying public mempool, and lower frame pricing, with ACDT #108 reviewing EIP-8565 (VOUCH) inclusion.',
    sources: [
      call('acde', 251, '00:27:09'),
      eip(8565),
      {
        label: 'ACDT #108 agenda',
        href: 'https://github.com/ethereum/pm/issues/2348',
      },
      {
        label: 'hegota-devnet-1 spec',
        href: 'https://notes.ethereum.org/@ethpandaops/hegota-devnet-1',
      },
    ],
  },
  {
    date: '2026-12-22',
    title: 'ACDC #194 and PQ-CL #12: PQ Orbit vs PQ Gasper and EIP-8560',
    description:
      'All Core Devs Consensus (#194, moved from December 24) and PQ-CL Breakout #12 hold a public Q&A on choosing PQ Orbit (EIP-8558) vs PQ Gasper for Izar and review disabling attester slashings until Izar (EIP-8560).',
    sources: [
      call('pqcl', 10, '01:27:39'),
      eip(8558),
      eip(8560),
      {
        label: 'ACDC #194 agenda',
        href: 'https://github.com/ethereum/pm/issues/2346',
      },
      {
        label: 'PQ-CL #12 agenda',
        href: 'https://github.com/ethereum/pm/issues/2352',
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
