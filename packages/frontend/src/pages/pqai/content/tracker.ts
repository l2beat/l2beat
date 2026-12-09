/**
 * What Ethereum core developers are building to move off elliptic curves.
 * Every claim cites the call (with a timestamp), EIP, PR or Discord day it
 * comes from. See ../README.md for how to refresh it.
 */

import { call, discordThread, eip, pr, type Source } from './sources'

/** The #pq-cl thread where core developers discussed post-quantum blobs. */
export const BLOB_THREAD = 'what_s the plan for blob txs_'

export const TRACKER_UPDATED_AT = '2026-12-09'

const PQAI_2_POST: Source = {
  label: 'EF PQAI #2 (Dec 8, 2026)',
  href: 'https://blog.ethereum.org/2026/12/08/pqai-2',
}

/** When All Core Devs is set to ratify Hegotá's scope. */
export const SCOPE_DECISION_DATE = '2026-12-17'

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
  /** Our page explaining it, site-relative. */
  explainer?: { label: string; href: string }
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
      'On December 9, PR #12826 pinned leanSPHINCS to leanVM’s crates/lean_sphincs crate and PR #12867 split proof frames into verifier-defined claim and witness fields (with SIG_HASH_FLAG, 2-operand HASCLAIM, and tx_hash equal to sig_hash). The first cross-layer hegota-devnet-0 (replacing bogota-devnet-3) targets launch on December 11, with an async Discord decision on December 9 over SHA-256 SSZ framing (PR #12845).',
    sources: [
      call('acde', 244, '01:37:56'),
      call('acde', 245, '00:23:06'),
      call('acde', 249, '01:21:23'),
      call('pqel', 1, '02:10:05'),
      pr(12714),
      pr(12848),
      pr(12852),
      pr(12826),
      pr(12867),
      pr(12845),
    ],
    explainer: {
      label: 'How frame transactions work',
      href: '/pqai/frame-transactions',
    },
  },
  {
    title: 'leanSPHINCS signatures',
    refs: [pr(12672, 8504)],
    status: 'draft',
    statusNote: 'in the EIP-8141 spec, parameters open',
    oneLiner:
      'The hash-based signature scheme proposed for native verification.',
    summary:
      'A stateless, hash-based post-quantum signature scheme built entirely on Keccak-256. Because it uses no elliptic curves, its security relies only on Keccak. In the current draft, each signature is 7,740 bytes, compared to 65 bytes for secp256k1 today.',
    latest:
      'On December 9, EIP-8141 moved its leanSPHINCS reference from EthLib to leanVM’s crates/lean_sphincs crate (still 7,740-byte signatures and 13,200 verification gas in proof frames). At PQ-EL Breakout #1 on December 8 and in the EF’s PQAI #2 post the same day, the parameter freeze timeline accelerated from late January 2027 to December 11, 2026.',
    sources: [pr(12714), pr(12826), call('pqel', 1, '00:20:57'), PQAI_2_POST],
    explainer: {
      label: 'How leanSPHINCS works',
      href: '/pqai/leansphincs',
    },
  },
  {
    title: 'SETSELFDELEGATE',
    refs: [eip(7851)],
    status: 'considered',
    statusNote: 'chosen over EIP-8298 for devnet-0',
    oneLiner: 'Lets an EOA permanently disable its old secp256k1 key.',
    summary:
      'Extends EIP-7702 with an ECDSA-disabled delegation indicator set via the SETSELFDELEGATE opcode (0xA7). Unlike reversible EIP-7702 delegations, this indicator locks out the EOA’s old secp256k1 key from signing transactions while keeping smart-account delegation behavior.',
    latest:
      'At PQ-EL Breakout #1 on December 8, core developers chose EIP-7851 over SETCODEFROM (EIP-8298) as the candidate path for hegota-devnet-0 due to SETCODEFROM’s edge-case risks, with ACD ratification queued to reverse EIP-7851’s earlier DFI. Opcode 0xA7 merged on December 8 (PR #12871), with follow-up spec PRs (#12853, #12873, #12880) active.',
    sources: [
      call('pqel', 1, '01:19:44'),
      eip(7851),
      eip(8298),
      pr(12871),
      pr(12853),
    ],
  },
  {
    title: 'Restricted ecrecover',
    refs: [eip(8151)],
    status: 'considered',
    statusNote: 'in hegota-devnet-0 with vouching',
    oneLiner:
      'Blocks apps from accepting old-key signatures after an account migrates.',
    summary:
      'Prevents the ecrecover precompile from returning any address that holds contract code (excluding EIP-7702 delegations). Once an account migrates permanently, offchain permits and orders signed by its retired secp256k1 key stop working across all ecrecover-based contracts. A newly merged vouching rule lets a migrated account authorize a single signature via transient storage (EIP-1153) so funds in immutable multisigs are not stranded.',
    latest:
      'After pq-chain-analysis reported roughly 1,000 non-upgradable multisigs at risk of locking funds if an owner migrates, PQ-EL Breakout #1 on December 8 accepted a transient-storage vouching mitigation for hegota-devnet-0, which merged on December 9 (PR #12862). Earlier, on December 4, OP Labs confirmed OP Stack fault proofs are being deprecated and will not run on Hegotá.',
    sources: [
      call('pqel', 1, '02:31:11'),
      call('pqel', 1, '02:45:08'),
      pr(12862),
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
      'The public mempool currently limits a frame transaction’s validation prefix (including proof frames) to 100,000 execution gas. Native leanSPHINCS verification costs 13,200 gas, so several fit comfortably. However, in our own measurements, a FIPS-aligned SLH-DSA-SHA2-128-24 contract verifier takes ~146,000 execution gas (a hand-tuned Yul leanSPHINCS prototype takes ~82,000) and a [Tornado Cash](/privacy/projects/tornado-cash) Groth16 verifyProof call takes ~241,000 gas, putting contract-verified schemes over the cap.',
    latest:
      'Nethermind proposed raising the cap to 300,000 gas, reporting 3.1 to 5.3 ms for worst-case rejected transactions in its seven-client benchmark. At PQ-EL Breakout #1 on December 8, core developers kept the cap at 100,000 gas for now pending further worst-case mempool benchmarks, decoupling the decision from devnet launches.',
    sources: [
      call('aa', 8, '00:30:05'),
      call('aa', 8, '00:45:47'),
      call('pqel', 1, '02:56:15'),
    ],
  },
  {
    title: 'Validator PQ pre-registration',
    refs: [eip(8483)],
    status: 'draft',
    statusNote: 'in hegota-devnet-0',
    oneLiner:
      'Lets validators and builders commit post-quantum keys before BLS breaks.',
    summary:
      'Adds execution-layer predeploy contracts and EIP-7685 requests so validator (0x02 compounding credentials) and builder withdrawal addresses can register a leanXMSS public key (with proof of possession) before consensus moves off BLS. That gives operators a non-BLS channel to commit keys ahead of the consensus migration fork.',
    latest:
      'Scoped into hegota-devnet-0 (targeting December 11 alongside a consensus-specs Heze release), restricted to 0x02 compounding credentials. At PQ-CL Breakout #8 on December 8, [Lido](/defi/projects/lido) flagged that the 0x02 restriction excludes 0x01 CSM validators, pq-devnet-2 launched, and researchers began evaluating a PQCL FastPath option (without leanVM aggregation initially) to reach consensus PQ sooner.',
    sources: [
      eip(8483),
      pr(12815),
      call('acdt', 106, '01:00:54'),
      call('pqcl', 8, '00:06:47'),
      call('pqcl', 8, '00:13:52'),
      call('pqcl', 8, '00:20:40'),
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
      'In November, Geth’s lightclient argued for revisiting ML-DSA support because hardware security modules and wallets follow NIST standards. Either way, frame transactions let any account verify whatever signature scheme its contract code implements.',
    sources: [
      call('acde', 247, '01:27:03'),
      call('acde', 249, '01:07:04'),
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
      'Folds every post-quantum signature in a block into a single STARK proof so 7,740-byte signatures stop consuming block space individually.',
    latest:
      'Hegotá will ship without aggregation. Mempool-level aggregation is targeted for the fork after Hegotá (estimated mid-2028). Core developers agreed users should only migrate once, so leanSPHINCS parameters are being chosen now to remain compatible with future aggregation.',
    sources: [
      call('aa', 8, '00:16:08'),
      call('focil', 47, '00:17:15'),
      call('pqts', 19, '00:30:51'),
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
      'Targeted for the fork after Hegotá alongside the aggregation layer it depends on (EIP-8288), leaving KZG in place for Hegotá. One tentative rationale was that rollups could fall back to calldata in an emergency, though at recent mainnet averages (~5.85 blobs per block, peaking at 20), moving blobs to calldata under Glamsterdam’s 64-gas-per-byte floor (EIP-7976) would consume ~49M gas per block on average (nearly half of Glamsterdam’s 100M gas target) and up to ~168M gas at 20 blobs against a 200M limit, pushing rollups off Ethereum data availability.',
    sources: [
      discordThread('pq-cl', BLOB_THREAD, '2026-11-29'),
      discordThread('pq-cl', BLOB_THREAD, '2026-11-30'),
      eip(7976),
    ],
  },
]

export const DECISIONS_DUE: DatedEvent[] = [
  {
    date: '2026-12-11',
    title: 'Parameter freeze and hegota-devnet-0',
    description:
      'Target deadline to freeze final leanSPHINCS and leanXMSS parameters (accelerated from January 2027) and launch the first cross-layer hegota-devnet-0.',
    sources: [
      call('pqel', 1, '00:20:57'),
      call('pqcl', 8, '01:20:51'),
      PQAI_2_POST,
    ],
  },
  {
    date: SCOPE_DECISION_DATE,
    title: 'Final Hegotá scope',
    description:
      'All Core Devs Execution is scheduled to ratify the final list of EIPs included in Hegotá.',
    sources: [call('acde', 250, '01:39:15')],
  },
  {
    date: '2027',
    title: 'Hegotá on mainnet',
    description:
      'No mainnet date is set yet. On December 8, the Ethereum Foundation stated it favors targeting Q1 2027, while client teams earlier estimated end of Q1 to May or June 2027.',
    sources: [PQAI_2_POST, call('acde', 250, '00:24:21')],
  },
]
