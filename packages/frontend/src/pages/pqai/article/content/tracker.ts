/**
 * What Ethereum core developers are building to move off elliptic curves.
 * Every claim cites the call (with a timestamp), EIP, PR or Discord day it
 * comes from. Research keeps it current and bumps TRACKER_UPDATED_AT.
 */

import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { formatGuideDate } from '../formatGuideDate'
import { PQ_TRANSFER_GAS } from './costs'
import {
  CL_UPGRADE_JAN7_POST,
  call,
  DISALLOW_0X00_POST,
  discord,
  discordThread,
  EIP_8560_TRACKER,
  eip,
  eip8141,
  pr,
  type Source,
} from './sources'

/** The #pq-cl thread where core developers discussed post-quantum blobs. */
export const BLOB_THREAD = 'what_s the plan for blob txs_'

export const TRACKER_UPDATED_AT = '2027-01-01'

/** Target cutoff for Bogotá spec freeze before the Jan 16 to 18 Lisbon interop (ACDE #252). */
export const SCOPE_DECISION_DATE = '2027-01-16'

export const ROADMAP_LEAD = `Protocol upgrades planned around Glamsterdam, as of ${formatGuideDate(TRACKER_UPDATED_AT)}. Client teams scheduled an EIP-8560 attester-slashing pause for January 7 ahead of Glamsterdam on January 26. On December 29, core developers decoupled consensus from execution to ship post-quantum consensus first: Heze tentatively around January 27, Izar (PQ Orbit), and Bogotá for frame transactions, targeting spec freeze before the January 16 to 18 Lisbon interop.`

/** Status in the terms All Core Devs use. */
export type TrackerStatus =
  | 'scheduled'
  | 'considered'
  | 'draft'
  | 'declined'
  | 'later'

/** Statuses shown in the active scope section, shared by HTML and Markdown. */
export const IN_ACTIVE_SCOPE: TrackerStatus[] = [
  'scheduled',
  'considered',
  'draft',
]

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
    statusNote: 'Bogotá headliner',
    oneLiner:
      'Lets any account validate transactions with its own code instead of secp256k1.',
    summary:
      'Introduces a transaction type where validation is handled by ordinary EVM code rather than a hardcoded secp256k1 signature. Any account, including a migrated EOA, can use it to authorize transactions with a post-quantum signature, batch calls, or have a sponsor pay gas.',
    latest:
      'At ACDE #252 on December 29, core developers decoupled Bogotá from Heze, targeting end of Q1 or early Q2 2027 for frame transactions with spec freeze before the January 16 to 18 Lisbon interop. EIP-8141 merged public-mempool self-deployment via EIP-7997 (PR #13028), replaced declined EIP-4758 with PR #13016 so SELFDESTRUCT keeps tx.sender intact while leaving EIP-6780 unchanged elsewhere, and adopted SSZ tree hashing over RLP wire encoding (PR #12845), switching the calldata floor to 70 fixed bytes per frame plus data. hegota-devnet-1 launched December 29 on tests-hegota-devnet@v1.0.0, while devnet-2 adds 9,000-gas base cost and reservoir gas (PR #12981). At Keystore Breakout #1 on December 30, participants broadly favored a shared Keystore (EIP-8571), while Mislav Javor backed dropping in-place mutation (still open for input), moving setDelegate out, and using ERC-7562 associated-storage mempool rules. EIP vs ERC status stays open. Other open drafts cover Category Labs’ default-account alternatives (EIP-8585 for codeless EOAs, EIP-8586 for keyed-account app code), 32-byte key-hash claims for leanSPHINCS (PR #13074), proposer-independent mempool validation simulation (PR #13035), transaction-scoped transient storage (PR #13054), and VERIFY-only APPROVE (PR #12907).',
    sources: [
      call('acde', 245, '00:23:06'),
      call('acde', 252, '01:05:01'),
      call('acde', 252, '01:18:56'),
      call('acde', 252, '01:28:51'),
      call('acdt', 109, '01:20:50'),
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
      eip(4758),
      eip(7997),
      eip(8571),
      eip(8585),
      eip(8586),
      pr(12845),
      pr(12907),
      pr(12981),
      pr(12993),
      pr(13003),
      pr(13016),
      pr(13025),
      pr(13028),
      pr(13031),
      pr(13035),
      pr(13054),
      pr(13074),
      {
        label: 'hegota-devnet-1',
        href: 'https://hegota-devnet-1.ethpandaops.io',
      },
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
      'A stateless, hash-based post-quantum signature scheme built entirely on Keccak (Keccak-256 for verification, SHAKE256 for key derivation). EIP-8141 specifies the 160-bit parameter set with 6,772-byte signatures, 40-byte keys and messages, and 23,500 verification gas. It runs on hegota-devnet-1, up from the 144-bit parameters on hegota-devnet-0.',
    latest:
      'PR #12932 merged 160-bit leanSPHINCS into EIP-8141 on December 21 for hegota-devnet-1 (live December 29). Upstream ethereum/lean-sphincs published prerelease v0.3 on December 27, generalizing the QRPM security proofs to adaptive variable-width quantum rounds in {direct} counting mode (PR #165), alongside 130,687 standard or 33,981,680 automated signing requests and a ~80.8k warm-gas Geas EVM verifier on Prague. Open PR #13074 proposes claiming the 32-byte Keccak-256 hash of a leanSPHINCS public key instead of the raw 40-byte key, and standalone EIP drafts remain open (PR #13011, PR #13013). A keccak-f[1600] opcode (EIP-8563) stays default in while SLH-DSA protocol verifiers (EIP-8562) stay at PFI, default out.',
    sources: [
      pr(12932),
      pr(13011),
      pr(13013),
      pr(13074),
      pr(12961, 8563),
      pr(12945, 8562),
      call('acde', 251, '01:20:34'),
      call('acdt', 107, '00:21:56'),
      {
        label: 'ethereum/lean-sphincs v0.3',
        href: 'https://github.com/ethereum/lean-sphincs/releases/tag/v0.3',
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
    statusNote: 'Bogotá, ACDE #251',
    oneLiner: 'Lets an EOA permanently disable its old secp256k1 key.',
    summary:
      'Extends EIP-7702 with an ECDSA-disabled delegation indicator set via the SETSELFDELEGATE opcode (0xA7). Unlike reversible EIP-7702 delegations, this indicator locks out the EOA’s old secp256k1 key from signing transactions while keeping smart-account delegation behavior.',
    latest:
      'Scheduled for Bogotá at ACDE #251 on December 17, while EIP-8298 was declined. Opcode 0xA7, initcode support, and EIP-8141’s default-code set-key and set-delegate paths are live on hegota-devnet-1, letting an EOA migrate to a post-quantum key in one transaction without deploying a wallet. At Keystore Breakout #1 on December 30, Mislav Javor agreed with lightclient’s request to move setDelegate out of the shared Keystore (EIP-8571), while Category Labs’ default-account alternatives (EIP-8585 for codeless EOAs, EIP-8586 for keyed-account app code) wait for the January 5 PQ-EL breakout.',
    sources: [
      call('acde', 251, '00:42:15'),
      call('acde', 251, '01:39:21'),
      call('acde', 252, '01:34:39'),
      {
        label: 'Keystore Breakout #1, 00:36:16',
        href: 'https://forkcast.org/calls/one-off-2361/001#00:36:16',
      },
      eip(8298),
      eip(8571),
      eip(8585),
      eip(8586),
      pr(12975),
      pr(12983),
      pr(12993),
      pr(13003),
      pr(13025),
      pr(13031),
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
    statusNote: 'Bogotá, ACDE #251',
    oneLiner:
      'Blocks apps from accepting old-key signatures after an account migrates.',
    summary:
      'Prevents the ecrecover precompile from returning any address that holds contract code (excluding EIP-7702 delegations). Once an account migrates permanently, offchain permits and orders signed by its retired secp256k1 key stop working across all ecrecover-based contracts. A vouching rule lets a migrated account authorize a single signature so funds in immutable multisigs are not stranded.',
    latest:
      'Scheduled for Bogotá at ACDE #251 on December 17, with developers urging wallets and apps on ecrecover-only flows to review impact early. Base ecrecover gas is 2,800 (3,000 warm, 5,900 cold), while EIP-7702 authorization recovery stays at 3,000. Vouching moved out of EIP-8151 into EIP-8565 (VOUCH opcode, provisional 0xa5, 100 gas), now running on hegota-devnet-1. On December 31, PR #13078 dropped obsolete signer tracking from EIP-8151’s public mempool rules because EIP-8141’s public mempool already excludes ecrecover from VERIFY and deploy frames when EIP-8151 is active, without affecting consensus.',
    sources: [
      call('acde', 251, '00:42:39'),
      call('acde', 251, '01:47:20'),
      call('acdt', 108, '00:44:43'),
      eip(8565),
      pr(12983),
      pr(13078),
      {
        label: 'hegota-devnet-1',
        href: 'https://hegota-devnet-1.ethpandaops.io',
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
      'The public mempool limits a frame transaction’s validation prefix (including proof, expiry, and EIP-7997 deploy frames) to 100,000 execution gas. Native 160-bit leanSPHINCS takes 23,500 gas, so up to four fit, and the standalone Geas EVM verifier (~80.8k warm gas) also stays under the cap. By contrast, a FIPS-aligned SLH-DSA-SHA2-128-24 contract verifier (~146,000 gas) and a [Tornado Cash](/privacy/projects/tornado-cash) Groth16 verifyProof call (~241,000 gas) exceed it.',
    latest:
      'Frame data costs are excluded from MAX_VERIFY_GAS (PR #12617), and PR #13028 added an optional EIP-7997 self-deploy frame inside the same 100,000-gas execution and 500,000-gas state limits. Nethermind’s proposal to raise the cap to 300,000 gas (PR #12644) remains open while client teams benchmark hegota-devnet-1.',
    sources: [
      call('aa', 8, '00:45:47'),
      call('pqel', 1, '02:56:15'),
      pr(12617),
      pr(13028),
      {
        label: 'ethereum/lean-sphincs v0.3',
        href: 'https://github.com/ethereum/lean-sphincs/releases/tag/v0.3',
      },
    ],
  },
  {
    title: 'Validator PQ pre-registration',
    refs: [eip(8483)],
    status: 'scheduled',
    statusNote: 'Heze, split from Bogotá',
    oneLiner:
      'Lets validators and builders commit post-quantum keys before BLS breaks.',
    summary:
      'Adds execution-layer predeploy contracts and EIP-7685 requests so validator and builder withdrawal addresses can register a leanXMSS public key with proof of possession before consensus moves off BLS in Izar (EIP-8558, building on EIP-8530). 0x01 and 0x02 validators without a finalized PQ registration before Izar exit by the fork and become withdrawable 2,048 epochs (~9 days, cut from 16,384 epochs in consensus-specs v1.7.5) after it. While v1.7.5 preserved later scheduled withdrawal dates, consensus-specs#6145 merged December 31 to apply that same 2,048-epoch delay to all non-exempt exited legacy validators. Slashed validators and those already withdrawable before the fork are exempt. Starting in Heze (EIP-8365), deposits creating new 0x00 validators are skipped and the deposited ETH is permanently lost, while existing 0x00 validators keep validating and receiving top-ups until Izar. EIP-8365 and the December 31 EF notice warn that pending pre-fork 0x00 deposits are also lost, though consensus-specs#6107 in v1.7.5 exempts deposits processed in a slot before Heze. Existing 0x00 validators must upgrade credentials before Izar: under current specs, they cannot register, cannot change credentials after Izar, and have their balances locked in state. Open draft consensus-specs#6150 proposes preserving credential updates in Izar.',
    latest:
      'At ACDE #252 on December 29, core developers split EIP-8483 out of Bogotá into Heze’s small EL companion, tentatively around January 27, so Heze can begin processing queued registrations right after Glamsterdam. Registration and verifier contracts can be deployed earlier, planned for January 7, letting stakers queue requests before Glamsterdam activates. The acceleration followed Vitalik noting internal AI cryptanalysis pointing to weakened elliptic curves and worse impact on pairing curves like BLS, while emphasizing no feasible attack on Ethereum’s curves has been built yet. Separately, all eight consensus clients have listed releases (including Silver’s alpha) for the January 7 EIP-8560 attester-slashing pause soft fork, tracked live by ethPandaOps. On December 30 and 31, tests-heze-devnet@v4.1.0 (noting Heze remains a placeholder EL fork name) and the heze-devnet-0 spec were published. The planned heze-devnet-0, not yet launched, targets 46,000 queued registrations draining at activation. EIP-8483 clarified duplicate keys, exiting validators, and consolidations (PR #13073, PR #13079, PR #13082), and the EF published a December 31 warning on 0x00 validators. Open PR execution-specs#4277 splits Heze from Bogotá, while the ACDT #109 CL breakout leaned toward dropping late registrations (closed consensus-specs#6104) and debated the pre-Izar cutoff (EIP-8588). leanXMSS has three staggered audits starting between December 23 and January 4.',
    sources: [
      CL_UPGRADE_JAN7_POST,
      EIP_8560_TRACKER,
      DISALLOW_0X00_POST,
      eip(8365),
      eip(8530),
      eip(8558),
      eip(8560),
      eip(8588),
      {
        label: 'ACDC #193 (Dec 10)',
        href: 'https://forkcast.org/calls/acdc/193/',
      },
      call('acdc', 194, '01:02:37'),
      call('acdt', 109, '00:14:36'),
      {
        label: 'ACDT #109 CL breakout',
        href: 'https://forkcast.org/calls/acdt/109/',
      },
      call('acde', 252, '00:21:27'),
      call('acde', 252, '00:37:13'),
      call('acde', 252, '00:46:58'),
      pr(13073),
      pr(13079),
      pr(13082),
      {
        label: 'heze-devnet-0 spec',
        href: 'https://notes.ethereum.org/@ethpandaops/heze-devnet-0',
      },
      {
        label: 'tests-heze-devnet@v4.1.0',
        href: 'https://github.com/ethereum/execution-specs/releases/tag/tests-heze-devnet%40v4.1.0',
      },
      {
        label: 'consensus-specs#6019',
        href: 'https://github.com/ethereum/consensus-specs/pull/6019',
      },
      {
        label: 'consensus-specs#6104',
        href: 'https://github.com/ethereum/consensus-specs/pull/6104',
      },
      {
        label: 'consensus-specs#6107',
        href: 'https://github.com/ethereum/consensus-specs/pull/6107',
      },
      {
        label: 'consensus-specs#6138',
        href: 'https://github.com/ethereum/consensus-specs/pull/6138',
      },
      {
        label: 'consensus-specs#6145',
        href: 'https://github.com/ethereum/consensus-specs/pull/6145',
      },
      {
        label: 'consensus-specs#6150',
        href: 'https://github.com/ethereum/consensus-specs/pull/6150',
      },
      {
        label: 'execution-specs#4277',
        href: 'https://github.com/ethereum/execution-specs/pull/4277',
      },
    ],
  },
  {
    title: 'Post-quantum consensus',
    refs: [eip(8558)],
    status: 'scheduled',
    statusNote: 'Izar headliner, ACDC #194',
    oneLiner:
      'Moves beacon chain attestations from BLS to leanXMSS via PQ Orbit.',
    summary:
      'Replaces BLS validator attestations with hash-based leanXMSS signatures without waiting for leanVM proof aggregation. A core committee of 5,120 seats votes every epoch for fork choice and finality, while a sampled orbit of 1,024 seats also attests for scaled rewards without counting toward finality. These seat counts follow consensus-specs v1.7.5 (down from 7,168 core seats in v1.7.4), while EIP-8558’s draft still lists 6,144 and 2,048. Every active, unslashed validator remains eligible to propose blocks. Max effective balance rises 4× to 8,192 ETH, trading lower economic finality and higher small-staker reward variance for faster post-quantum protection.',
    latest:
      'Under December 29’s CL-first fork order, Izar moves ahead of Bogotá. Fastest-case estimates target late January or early February 2027, while Lido flagged mid-February as the realistic minimum for contract and operator readiness. On the same call, Kevaundray Wedderburn noted leanXMSS key generation takes ~3 hours on a NUC or ~4 to 5 minutes on a GPU. On December 31, consensus-specs v1.7.5 cut the core committee to 5,120 seats (consensus-specs#6137), cut the unregistered withdrawal delay to 2,048 epochs (consensus-specs#6138), and left attester slashings disabled in Izar for simplicity (consensus-specs#6135), though open draft consensus-specs#6151 proposes re-enabling them. EIP-8394’s registry-backed post-quantum deposit contract draft was updated December 31 (PR #12968), with deployment constants still open. Initial Izar consensus-layer deposit handling merged December 30 (consensus-specs#6117), while separate top-up request handling remains unresolved. Following orb-devnet-1, the planned 200-node orb-devnet-2 spec builds on v1.7.5 to benchmark core sizes from 4,096 to 19,456, and Justin Traglia plans to propose Sepolia Heze on January 12 and Sepolia Izar on January 18 at ACDT #110 on January 4. Light-client verification of core votes merged as a draft EIP (EIP-8576, formerly numbered 8566), validator key rotation is drafted in EIP-8581, and leanVM released bindings-v0.27.1 on December 28.',
    sources: [
      call('acdc', 194, '01:07:28'),
      call('acde', 252, '00:16:45'),
      call('acde', 252, '00:33:01'),
      call('acde', 252, '01:01:23'),
      discord('interop-_', '2026-12-31'),
      eip(8394),
      eip(8576),
      eip(8581),
      pr(12968),
      {
        label: 'consensus-specs v1.7.5',
        href: 'https://github.com/ethereum/consensus-specs/releases/tag/v1.7.5',
      },
      {
        label: 'consensus-specs#6117',
        href: 'https://github.com/ethereum/consensus-specs/pull/6117',
      },
      {
        label: 'consensus-specs#6135',
        href: 'https://github.com/ethereum/consensus-specs/pull/6135',
      },
      {
        label: 'consensus-specs#6137',
        href: 'https://github.com/ethereum/consensus-specs/pull/6137',
      },
      {
        label: 'consensus-specs#6138',
        href: 'https://github.com/ethereum/consensus-specs/pull/6138',
      },
      {
        label: 'consensus-specs#6151',
        href: 'https://github.com/ethereum/consensus-specs/pull/6151',
      },
      {
        label: 'leanVM bindings-v0.27.1',
        href: 'https://github.com/leanEthereum/leanVM/releases/tag/bindings-v0.27.1',
      },
      {
        label: 'orb-devnet-2 spec',
        href: 'https://notes.ethereum.org/@ethpandaops/orb-devnet-2',
      },
    ],
  },
  {
    title: 'ML-DSA precompile',
    refs: [eip(8355)],
    status: 'declined',
    statusNote: 'Bogotá',
    oneLiner: 'A precompile for NIST’s lattice-based signature standard.',
    summary:
      'Proposed native verification for ML-DSA (Dilithium), NIST’s lattice-based standard, declined in October in favor of hash-based signatures. Accounts can still verify lattice schemes in contract code. In our local benchmarks of ZKNOX’s unaudited Yul/SWAR verifiers, ML-DSA-44 takes ~894,000 execution gas, rising to ~1.54M total under Glamsterdam’s calldata floor for its 21.2 KB expanded key, or ~32.5M one-time EIP-8037 state gas via SSTORE2. Keccak-based ETH-Dilithium takes ~539,000 gas, and Falcon-512 takes ~635,000 gas.',
    latest:
      'At ACDE #251 on December 17, core developers placed additional protocol signature verifiers (ML-DSA-44, SLH-DSA EIP-8562, and P-384/P-521) at PFI, default out for Bogotá, pending final spec freeze before the January 16 to 18 Lisbon interop. A keccak-f[1600] opcode (EIP-8563) was set default in (not yet SFI) to accelerate hash-based verifiers in EVM code. Either way, frame transactions let any account verify whatever signature scheme its contract code implements.',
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
      'Compresses eligible leanSPHINCS signatures in a block into one STARK proof.',
    summary:
      'Folds eligible leanSPHINCS proof-frame signatures in a block into a single STARK proof so multi-kilobyte signatures stop consuming block space individually. Under the 160-bit hegota-devnet-1 parameters, each signature is 6,772 bytes, up from 5,646 bytes on devnet-0. Under open PR #13057, other verifiers retain their proofs and a STARK aggregation slot remains reserved.',
    latest: `Bogotá will ship without aggregation, leaving a minimal 160-bit leanSPHINCS transfer at ${formatNumberWithCommas(PQ_TRANSFER_GAS)} gas under EIP-8141’s fixed 70-byte per-frame floor and 48-gas/byte proof floor. Izar also ships PQ Orbit without waiting for leanVM aggregation. Developers are choosing leanSPHINCS parameters so users only migrate once, and an open update (PR #13057) updates EIP-8288 for leanSPHINCS proof frames with 40-byte keys and messages.`,
    sources: [
      call('aa', 8, '00:16:08'),
      call('focil', 47, '00:17:15'),
      call('pqts', 19, '00:30:51'),
      call('pqai', 1, '00:22:51'),
      pr(13057),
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
      'Tentatively targeted for a later upgrade, leaving KZG in place through Bogotá and Izar. An emergency fallback from blobs to calldata is impractical under Glamsterdam’s 64-gas/byte floor (EIP-7976): at recent mainnet levels (~5.85 blobs per block average, peaking at 20), calldata would consume ~49M gas on average (nearly half the 100M target) and ~168M at peak against a 200M limit.',
    sources: [
      discordThread('pq-cl', BLOB_THREAD, '2026-11-29'),
      discordThread('pq-cl', BLOB_THREAD, '2026-11-30'),
      eip(7976),
    ],
  },
]

export const DECISIONS_DUE: DatedEvent[] = [
  {
    date: '2027-01-07',
    title: 'EIP-8560: attester slashing pause',
    description:
      'Standalone consensus-layer soft fork activating January 7, 2027 at 06:27:35 UTC (mainnet epoch 501,248), with Hoodi and Sepolia the same day. Pulled forward from Glamsterdam to pause automatic attester slashings while keeping proposer slashings active. EIP-8560 specifies that the pause ends at Izar, but consensus-specs v1.7.5 keeps attester slashings disabled there (consensus-specs#6135), so no end date is settled. Open draft consensus-specs#6151 proposes restoring them in Izar. All eight consensus clients have listed releases (including Silver’s alpha), and ethPandaOps tracks validator readiness live.',
    sources: [
      CL_UPGRADE_JAN7_POST,
      EIP_8560_TRACKER,
      eip(8560),
      call('acde', 252, '00:03:38'),
      call('acdt', 109, '00:08:29'),
      {
        label: 'consensus-specs#6135',
        href: 'https://github.com/ethereum/consensus-specs/pull/6135',
      },
      {
        label: 'consensus-specs#6151',
        href: 'https://github.com/ethereum/consensus-specs/pull/6151',
      },
    ],
  },
  {
    date: SCOPE_DECISION_DATE,
    title: 'Bogotá spec freeze target',
    description:
      'Target cutoff to freeze the Bogotá frame-transactions specification before the January 16 to 18 Lisbon interop, shifted roughly two weeks from December 29 at ACDE #252. A second devnet, hegota-devnet-2, is loosely targeted for mid-January with reservoir gas and the 9,000-gas frame base cost.',
    sources: [
      call('acde', 252, '01:06:52'),
      call('acde', 252, '01:10:09'),
      call('acdt', 109, '01:24:38'),
    ],
  },
  {
    date: '2027-01-26',
    title: 'Glamsterdam on mainnet',
    description:
      'Confirmed for January 26, 2027 at 14:40 UTC (epoch 505,600), with EIP-8560 now scheduled earlier, for January 7.',
    sources: [
      call('acde', 251, '00:06:30'),
      call('acde', 252, '00:13:42'),
      call('acdt', 109, '00:12:38'),
    ],
  },
  {
    date: '2027-01',
    title: 'Heze (CL + EIP-8483 EL companion)',
    description:
      'Tentatively targeted around January 27, 2027 on mainnet, with Justin Traglia planning to propose Sepolia for January 12 at ACDT #110 on January 4. Core developers split EIP-8483 validator pre-registration out of Bogotá into Heze’s small EL companion so Heze can start processing queued registrations immediately after Glamsterdam. Registration contracts are planned to deploy earlier, around January 7. Heze also activates EIP-8365 so deposits creating new 0x00 validators are skipped and the ETH is permanently lost, while existing 0x00 validators can still receive top-ups until Izar. EIP-8365 and the EF notice warn pending pre-fork deposits are lost too, though consensus-specs#6107 in v1.7.5 exempts deposits from pre-Heze slots. The planned heze-devnet-0 (not yet launched) and tests-heze-devnet@v4.1.0 target the fork.',
    sources: [
      call('acde', 252, '00:16:45'),
      call('acde', 252, '00:21:27'),
      call('acde', 252, '00:46:58'),
      discord('interop-_', '2026-12-31'),
      DISALLOW_0X00_POST,
      eip(8365),
      eip(8483),
      {
        label: 'consensus-specs#6107',
        href: 'https://github.com/ethereum/consensus-specs/pull/6107',
      },
      {
        label: 'heze-devnet-0 spec',
        href: 'https://notes.ethereum.org/@ethpandaops/heze-devnet-0',
      },
      {
        label: 'tests-heze-devnet@v4.1.0',
        href: 'https://github.com/ethereum/execution-specs/releases/tag/tests-heze-devnet%40v4.1.0',
      },
    ],
  },
  {
    date: '2027',
    title: 'Izar (PQ Orbit) on mainnet',
    description:
      'No mainnet date is set, with Justin Traglia planning to propose Sepolia for January 18 at ACDT #110. Under the CL-first fork order, fastest-case estimates place Izar in late January or early February 2027, while Lido flagged mid-February as the realistic minimum for contract and operator readiness. consensus-specs v1.7.5 cuts the core committee to 5,120 seats and the unregistered withdrawal delay to 2,048 epochs. The planned 200-node orb-devnet-2 builds on v1.7.5 to benchmark core sizes from 4,096 to 19,456 from genesis.',
    sources: [
      call('acde', 252, '00:16:45'),
      call('acde', 252, '00:33:01'),
      discord('interop-_', '2026-12-31'),
      eip(8558),
      {
        label: 'consensus-specs v1.7.5',
        href: 'https://github.com/ethereum/consensus-specs/releases/tag/v1.7.5',
      },
      {
        label: 'orb-devnet-2 spec',
        href: 'https://notes.ethereum.org/@ethpandaops/orb-devnet-2',
      },
    ],
  },
  {
    date: '2027',
    title: 'Bogotá (frame transactions) on mainnet',
    description:
      'No mainnet date is set. Retains the Bogotá name for frame transactions (EIP-8141, EIP-7851, EIP-8151, EIP-8565), targeting end of Q1 or early Q2 2027, and may pair with the J-star consensus fork under the combined name Jegota. hegota-devnet-1 launched December 29.',
    sources: [
      call('acde', 252, '00:16:45'),
      call('acde', 252, '01:05:01'),
      eip(8141),
      {
        label: 'hegota-devnet-1',
        href: 'https://hegota-devnet-1.ethpandaops.io',
      },
    ],
  },
]
