/**
 * What Ethereum core developers are building to move off elliptic curves.
 * Every claim cites the call (with a timestamp), EIP, PR or Discord day it
 * comes from. Research keeps it current and bumps TRACKER_UPDATED_AT.
 */

import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { formatGuideDate } from '../formatGuideDate'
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

export const TRACKER_UPDATED_AT = '2026-12-22'

/** Target date for Hegotá spec freeze and remaining scope decisions (ACDE #252). */
export const SCOPE_DECISION_DATE = '2026-12-29'

export const ROADMAP_LEAD = `Protocol upgrades planned for Hegotá (the upgrade after Glamsterdam) and Izar (the upgrade after Hegotá), as of ${formatGuideDate(TRACKER_UPDATED_AT)}. Hegotá’s core execution scope was set on December 17, Izar adopted PQ Orbit as its headliner on December 22, and Hegotá spec freeze is targeted for December 29.`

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
      'EIP-8141 merged 160-bit leanSPHINCS, witness-free transaction hashes, one-transaction EOA migration via default-code delegation at 0x8141, self-paying public mempool rules, and a forward-compatibility section. On December 21 to 22, core developers dropped EIP-8141’s frame-only SELFDESTRUCT ban in favor of EIP-4758 (SFI’d for Hegotá at ACDC #194) and cut tests-hegota-devnet@v1.0.0. hegota-devnet-1 uses linear RLP hashing and keeps frame base gas at 12,000, deferring 9,000 gas, reservoir gas (PR #12981), and the choice between linear hashing and SSZ tree hashing over RLP wire encoding (PR #12845, decision expected December 29) to devnet-2. Open follow-ups explore Keystore-backed default accounts (PR #13003, PR #13015, PR #12993) and restricting APPROVE to VERIFY frames (PR #12907).',
    sources: [
      call('acde', 245, '00:23:06'),
      call('acdt', 108, '01:08:09'),
      call('acdc', 194, '00:03:58'),
      eip(4758),
      pr(12845),
      pr(12907),
      pr(12981),
      pr(12993),
      pr(13003),
      pr(13015),
      {
        label: 'tests-hegota-devnet@v1.0.0',
        href: 'https://github.com/ethereum/execution-specs/releases/tag/tests-hegota-devnet%40v1.0.0',
      },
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
      'PR #12932 merged 160-bit leanSPHINCS into EIP-8141 on December 21 for hegota-devnet-1, matching ethereum/lean-sphincs v0.1 with 130,687 standard or 33,981,680 automated signing requests and a ~80.8k warm-gas Geas EVM verifier on Prague. On December 22, ethereum/lean-sphincs PR #163 updated the QRPM proofs to separate quantum depth from signing requests, and standalone EIP drafts opened for leanSPHINCS and its protocol verifier (PR #13011, PR #13013). At ACDE #251, a keccak-f[1600] opcode (EIP-8563) was set default in while SLH-DSA protocol verifiers (EIP-8562) were placed at PFI, default out.',
    sources: [
      pr(12932),
      pr(13011),
      pr(13013),
      pr(12961, 8563),
      pr(12945, 8562),
      call('acde', 251, '01:20:34'),
      call('acdt', 107, '00:21:56'),
      {
        label: 'ethereum/lean-sphincs v0.1',
        href: 'https://github.com/ethereum/lean-sphincs/releases/tag/v0.1',
      },
      {
        label: 'ethereum/lean-sphincs#163',
        href: 'https://github.com/ethereum/lean-sphincs/pull/163',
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
      'Scheduled for Hegotá at ACDE #251 on December 17, while EIP-8298 was declined. Opcode 0xA7, initcode support, and EIP-8141’s default-code set-key and set-delegate paths are all merged and included in tests-hegota-devnet@v1.0.0, letting an EOA migrate to a post-quantum key in one transaction without deploying a wallet. Open drafts (PR #13003, PR #13015, PR #12993) explore storing default-account keys in a minimal Keystore and adding ERC-1271 support.',
    sources: [
      call('acde', 251, '00:42:15'),
      call('acde', 251, '01:39:21'),
      eip(8298),
      pr(12975),
      pr(12983),
      pr(12993),
      pr(13003),
      pr(13015),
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
      'Scheduled for Hegotá at ACDE #251 on December 17, with developers urging wallets and apps on ecrecover-only flows to review impact early. Base ecrecover gas is 2,800 (3,000 warm, 5,900 cold), while EIP-7702 authorization recovery stays at 3,000. On December 21, PR #12983 moved vouching out of EIP-8151 into EIP-8565 (VOUCH opcode, provisional 0xa5, 100 gas), and ACDT #108 added EIP-8565 to hegota-devnet-1.',
    sources: [
      call('acde', 251, '00:42:39'),
      call('acde', 251, '01:47:20'),
      call('acdt', 108, '00:44:43'),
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
      'Adds execution-layer predeploy contracts and EIP-7685 requests so validator and builder withdrawal addresses can register a leanXMSS public key with proof of possession before consensus moves off BLS in Izar (EIP-8558, building on EIP-8530). Unregistered 0x01 and 0x02 validators are exited at the consensus switch with a 16,384-epoch withdrawal delay. Validators still on legacy 0x00 BLS withdrawal credentials must upgrade them beforehand: they cannot register, cannot change credentials after Izar, and have their balances locked in state.',
    latest:
      'At ACDC #194 on December 22, core developers dropped EIP-8483’s registration fee from 0.0005 ETH to 0 ETH for hegota-devnet-2, while hegota-devnet-1 keeps the frozen bytecode with leanVM bindings-v0.25.0. They also SFI’d EIP-8560 as a Core EIP for Glamsterdam, disabling attester slashings until Izar while keeping proposer slashings, shipped in consensus-specs v1.7.1. leanXMSS is considered frozen absent audit findings, with three staggered audits starting between December 23 and January 4. A mini-fork roughly four days before Izar will halt registration processing ahead of the transition.',
    sources: [
      eip(8530),
      eip(8558),
      eip(8560),
      {
        label: 'ACDC #193 (Dec 10)',
        href: 'https://forkcast.org/calls/acdc/193/',
      },
      call('acdc', 194, '00:09:19'),
      call('acdc', 194, '00:15:10'),
      call('acdc', 194, '01:02:37'),
      call('acdc', 194, '01:16:57'),
      pr(12998),
      {
        label: 'consensus-specs v1.7.1',
        href: 'https://github.com/ethereum/consensus-specs/releases/tag/v1.7.1',
      },
      {
        label: 'consensus-specs#6019',
        href: 'https://github.com/ethereum/consensus-specs/pull/6019',
      },
      {
        label: 'leanVM bindings-v0.25.0',
        href: 'https://github.com/leanEthereum/leanVM/releases/tag/bindings-v0.25.0',
      },
    ],
  },
  {
    title: 'Post-quantum consensus',
    refs: [eip(8558)],
    status: 'later',
    statusNote: 'Izar headliner, ACDC #194',
    oneLiner:
      'Moves beacon chain attestations from BLS to leanXMSS via PQ Orbit.',
    summary:
      'Replaces BLS validator attestations with hash-based leanXMSS signatures without waiting for leanVM proof aggregation. A core committee of 7,168 seats votes every epoch for fork choice and finality, while a sampled orbit of 1,024 seats also attests for scaled rewards without counting toward finality. These seat counts follow consensus-specs, while EIP-8558’s draft still lists 6,144 and 2,048. Every active, unslashed validator remains eligible to propose blocks. Max effective balance rises 4× to 8,192 ETH, trading lower economic finality and higher small-staker reward variance for faster post-quantum protection.',
    latest:
      'SFI’d as the Izar headliner at ACDC #194 on December 22 and merged into consensus-specs (PR #6044), keeping GossipSub as the baseline P2P stack and using a mini-fork roughly four days before Izar to freeze registrations. Lido contributors called Q1 2027 unrealistic, with one estimating April 20 at best and early May realistically, while end of March remains an aspirational target. Light-client verification of core votes is drafted in EIP-8566, while leanVM merged a formal proof of its pinned x86-64 and AArch64 verifier assembly on December 22.',
    sources: [
      call('acdc', 194, '01:07:28'),
      call('acdc', 194, '00:28:43'),
      call('acdc', 194, '00:50:33'),
      call('acdc', 194, '01:00:38'),
      call('acdc', 194, '01:16:57'),
      call('acdc', 194, '01:17:55'),
      pr(13007, 8566),
      {
        label: 'consensus-specs#6044',
        href: 'https://github.com/ethereum/consensus-specs/pull/6044',
      },
      {
        label: 'leanVM#1094',
        href: 'https://github.com/leanEthereum/leanVM/pull/1094',
      },
      {
        label: 'orb-devnet-1 spec',
        href: 'https://notes.ethereum.org/@ethpandaops/orb-devnet-1',
      },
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
      'At ACDE #251 on December 17, core developers placed additional protocol signature verifiers (ML-DSA-44, SLH-DSA EIP-8562, and P-384/P-521) at PFI, default out for Hegotá, pending final scope decisions at ACDE #252 on December 29. A keccak-f[1600] opcode (EIP-8563) was set default in (not yet SFI) to accelerate hash-based verifiers in EVM code. Either way, frame transactions let any account verify whatever signature scheme its contract code implements.',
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
    latest: `Hegotá will ship without aggregation, leaving a minimal 160-bit leanSPHINCS transfer at ${formatNumberWithCommas(PQ_TRANSFER_GAS)} gas even after December’s base-cost and proof-floor cuts. Earlier roadmap sketches tentatively targeted EIP-8288 for Izar or a later upgrade, though Izar now ships PQ Orbit without waiting for leanVM aggregation. Developers are choosing leanSPHINCS parameters so users only migrate once, and EIP-8288’s draft still needs an update from 32-byte to 40-byte key and message fields.`,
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
      'Tentatively targeted after Hegotá, leaving KZG in place for Hegotá. Earlier discussions paired it with STARK aggregation for Izar, predating Izar’s PQ Orbit headliner decision. An emergency fallback from blobs to calldata is impractical under Glamsterdam’s 64-gas/byte floor (EIP-7976): at recent mainnet levels (~5.85 blobs per block average, peaking at 20), calldata would consume ~49M gas on average (nearly half the 100M target) and ~168M at peak against a 200M limit.',
    sources: [
      discordThread('pq-cl', BLOB_THREAD, '2026-11-29'),
      discordThread('pq-cl', BLOB_THREAD, '2026-11-30'),
      eip(7976),
    ],
  },
]

export const DECISIONS_DUE: DatedEvent[] = [
  {
    date: '2026-12-22',
    title: 'hegota-devnet-1 launch (Dec 22 to 23)',
    description:
      'Second joint CL+EL Hegotá devnet, built on tests-hegota-devnet@v1.0.0 released December 22. Carries 160-bit leanSPHINCS and leanXMSS (leanVM bindings-v0.25.0), witness-free tx hashes, default-code delegation, self-paying public mempool rules, EIP-8565 (VOUCH), and EIP-4758 (SENDALL). Frame base gas stays at 12,000 until devnet-2.',
    sources: [
      {
        label: 'tests-hegota-devnet@v1.0.0',
        href: 'https://github.com/ethereum/execution-specs/releases/tag/tests-hegota-devnet%40v1.0.0',
      },
      call('acdt', 108, '00:44:43'),
      call('acdt', 108, '01:08:09'),
      {
        label: 'hegota-devnet-1 spec',
        href: 'https://notes.ethereum.org/@ethpandaops/hegota-devnet-1',
      },
    ],
  },
  {
    date: '2026-12-28',
    title: 'ACDT #109: hegota-devnet-2 gas decisions',
    description:
      'Testing call reviewing hegota-devnet-1 status and devnet-2 gas changes, including the 9,000-gas frame base cost and reservoir gas (PR #12981).',
    sources: [
      {
        label: 'ACDT #109 agenda',
        href: 'https://github.com/ethereum/pm/issues/2354',
      },
      pr(12981),
      {
        label: 'hegota-devnet-1 spec',
        href: 'https://notes.ethereum.org/@ethpandaops/hegota-devnet-1',
      },
    ],
  },
  {
    date: SCOPE_DECISION_DATE,
    title: 'ACDE #252: Hegotá spec freeze target',
    description:
      'Moved from December 31 to Tuesday December 29 at 14:00 UTC. Targets Hegotá spec freeze, the choice between linear hashing and SSZ tree hashing (PR #12845), and remaining crypto-verifier items including EIP-8563 (keccak-f) and extra signature verifiers. On the agenda, lightclient proposed freezing scope before the January 16 to 18 Lisbon interop, with the first testnet in mid-February at the earliest.',
    sources: [
      {
        label: 'ACDE #252 agenda',
        href: 'https://github.com/ethereum/pm/issues/2353',
      },
      call('acde', 251, '00:30:35'),
      call('acde', 251, '01:17:46'),
      pr(12845),
      pr(12961, 8563),
    ],
  },
  {
    date: '2027-01-26',
    title: 'Glamsterdam on mainnet',
    description:
      'Confirmed at ACDE #251 for January 26, 2027 at 14:40 UTC (epoch 505,600), now including EIP-8560 to temporarily disable attester slashings until Izar, SFI’d at ACDC #194 and released in consensus-specs v1.7.1.',
    sources: [
      call('acde', 251, '00:06:30'),
      call('acdc', 194, '00:09:19'),
      eip(8560),
      {
        label: 'consensus-specs v1.7.1',
        href: 'https://github.com/ethereum/consensus-specs/releases/tag/v1.7.1',
      },
    ],
  },
  {
    date: '2027',
    title: 'Hegotá and Izar on mainnet',
    description:
      'No mainnet dates are set. On December 8, the Ethereum Foundation favored Q1 2027 for Hegotá, while client teams estimated end of Q1 to May or June 2027. For Izar (PQ Orbit), Lido contributors on December 22 called Q1 unrealistic, with one estimating April 20 at best and early May realistically, while end of March remains an aspirational target.',
    sources: [
      PQAI_2_POST,
      call('acde', 250, '00:24:21'),
      call('acdc', 194, '01:00:38'),
      eip(8558),
    ],
  },
]
