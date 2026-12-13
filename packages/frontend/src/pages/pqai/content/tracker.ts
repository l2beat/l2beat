/**
 * What Ethereum core developers are building to move off elliptic curves.
 * Every claim cites the call (with a timestamp), EIP, PR or Discord day it
 * comes from. See ../README.md for how to refresh it.
 */

import { call, discord, discordThread, eip, pr, type Source } from './sources'

/** The #pq-cl thread where core developers discussed post-quantum blobs. */
export const BLOB_THREAD = 'what_s the plan for blob txs_'

export const TRACKER_UPDATED_AT = '2026-12-12'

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
      'On December 11, PR #12912 merged to freeze EIP-8141 for hegota-devnet-0 at commit 2a8d5a46: LEANSPHINCS_VERIFIER now pins ethereum/lean-sphincs (5,646-byte signatures, 36-byte public keys, 21,200 verification gas), P256_VERIFIER (0x81a2) was removed, and execution-specs shipped tests-hegota-devnet@v0.1.0. PR #12882 (witness-free transaction hashes), PR #12907 (restrict APPROVE to VERIFY frames), PR #12919 (default transaction pricing), and PR #12845 (SSZ framing) remain open outside devnet-0.',
    sources: [
      call('acde', 244, '01:37:56'),
      call('acde', 245, '00:23:06'),
      call('acde', 249, '01:21:23'),
      call('pqel', 1, '02:10:05'),
      pr(12714),
      pr(12848),
      pr(12852),
      pr(12853),
      pr(12912),
      pr(12882),
      pr(12907),
      pr(12919),
      pr(12845),
      discord('pq-el', '2026-12-11'),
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
    statusNote: 'frozen in EIP-8141, under audit',
    oneLiner:
      'The hash-based signature scheme proposed for native verification.',
    summary:
      'A stateless, hash-based post-quantum signature scheme built entirely on Keccak-256. Because it uses no elliptic curves, its security relies only on Keccak. EIP-8141 pins the ethereum/lean-sphincs specification with 5,646-byte signatures and 36-byte public keys (compared to 65 bytes for secp256k1 today), verified natively for 21,200 gas.',
    latest:
      'On December 11, PR #12912 merged into EIP-8141 to freeze LEANSPHINCS_VERIFIER on ethereum/lean-sphincs at commit e03316dff0 (5,646-byte signatures, 36-byte public keys, 21,200 verification gas, and key limits of 340,000 standard or 32,610,000 automated signatures) alongside the final leanVM bindings-v0.23.0 release. The pinned commit includes Lean 4 multi-user SUF-CMA proofs (143 minus k bits for up to 2^k users), 236-bit seed-recovery resistance, and an 82,952 exact worst-case internal EVM gas bound verified across 36 passing local Foundry tests alongside a 390,040-gas Glamsterdam calldata floor. Follow-up PR #74 (commit 5790aba, December 11) added tighter direct multi-user proofs on the same frozen scheme.',
    sources: [
      pr(12714),
      pr(12912),
      {
        label: 'ethereum/lean-sphincs',
        href: 'https://github.com/ethereum/lean-sphincs/tree/e03316dff00781c6e11a9ddaba15d3f6b63a87d5',
      },
      {
        label: 'leanVM bindings-v0.23.0',
        href: 'https://github.com/leanEthereum/leanVM/releases/tag/bindings-v0.23.0',
      },
      discord('allcoredevs', '2026-12-09'),
      call('pqel', 1, '00:20:57'),
      PQAI_2_POST,
    ],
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
      'At PQ-EL Breakout #1 on December 8, core developers chose EIP-7851 over SETCODEFROM (EIP-8298) for hegota-devnet-0. Opcode 0xA7 merged on December 9 (PR #12871), the EIP-8141 default-code set-delegate path merged on December 10 (PR #12853), stealth wallet sweep clarifications (PR #12884) and EIP-8425’s switch from EIP-8298 to EIP-7851 (PR #12903) merged on December 11, PR #12858 was closed, and PR #12880 stays open. Formal ratification to reverse EIP-7851’s earlier Hegotá DFI is scheduled for ACDE #251 on December 17.',
    sources: [
      call('pqel', 1, '01:19:44'),
      eip(8298),
      pr(12871),
      pr(12853),
      pr(12884),
      pr(12903),
      pr(12880),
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
      'After pq-chain-analysis reported roughly 1,000 non-upgradable multisigs at risk of locking funds if an owner migrates, PQ-EL Breakout #1 on December 8 accepted a transient-storage vouching mitigation for hegota-devnet-0, which merged on December 9 (PR #12862, already active in Reth, Nethermind, and Erigon while other clients align). On December 10, PR #12891 merged into EIP-8476 so 0xef0200 opt-out accounts stay ecrecover-eligible under EIP-8151, while PR #12854 to lower gas for hardcoded ecrecover calls remains open. Earlier, on December 4, OP Labs confirmed OP Stack fault proofs are being deprecated and will not run on Hegotá.',
    sources: [
      call('pqel', 1, '02:31:11'),
      call('pqel', 1, '02:45:08'),
      pr(12862),
      pr(12891),
      pr(12854),
      discord('pq-el', '2026-12-09'),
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
      'The public mempool currently limits a frame transaction’s validation prefix (including proof frames) to 100,000 execution gas. Native leanSPHINCS verification costs 21,200 gas, so up to four fit comfortably. However, in our own measurements, a FIPS-aligned SLH-DSA-SHA2-128-24 contract verifier takes ~146,000 execution gas (ethereum/lean-sphincs in EVM takes ~82,000, worst case 82,952) and a [Tornado Cash](/privacy/projects/tornado-cash) Groth16 verifyProof call takes ~241,000 gas, putting most contract-verified schemes over the cap.',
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
    status: 'scheduled',
    statusNote: 'scheduled at ACDC #193',
    oneLiner:
      'Lets validators and builders commit post-quantum keys before BLS breaks.',
    summary:
      'Adds execution-layer predeploy contracts and EIP-7685 requests so validator and builder withdrawal addresses can register a leanXMSS public key with proof of possession before consensus moves off BLS (EIP-8530). Unregistered validators would be exited at the consensus switch with a 16,384-epoch withdrawal delay.',
    latest:
      'Formally scheduled for Hegotá at ACDC #193 on December 10 alongside EIP-8365 and EIP-8015, and codified in EIP-8081 via PR #12908 on December 11 as FOCIL (EIP-7805), EIP-8334, EIP-8383, and EIP-8411 were formally declined. PR #12896 merged 72-byte validator pq_data and EELS#4084 merged the matching system contract bytecode, EIP-8394 (PQ-ready deposit contract) merged on December 11, and PQ-CL #9 debated freezing the registration contract API next week with consolidation and sweep fields (PR #12911, consensus-specs#5987) versus moving EIP-8148 into Heze (consensus-specs#5988). On the testnets, pq-devnet-4 replaced pq-devnet-3 on December 12 to test WOOF announce-and-pull across 65,536 validators, while PQ-orbit (consensus-specs#5982, #5989, PR #12904) specifies a 6,144-core plus 2,048-orbit PQ consensus path without proof aggregation.',
    sources: [
      eip(8530),
      eip(8365),
      eip(8394),
      eip(7805),
      pr(12908),
      pr(12896),
      pr(12911),
      pr(12904),
      {
        label: 'ACDC #193 (Dec 10)',
        href: 'https://forkcast.org/calls/acdc/193/',
      },
      {
        label: 'PQ-CL #9 (Dec 11)',
        href: 'https://forkcast.org/calls/pqcl/009/',
      },
      {
        label: 'consensus-specs#5982 (PQ-orbit)',
        href: 'https://github.com/ethereum/consensus-specs/pull/5982',
      },
      discord('pq-cl', '2026-12-12'),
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
      'In November, Geth’s lightclient argued for revisiting ML-DSA support because hardware security modules and wallets follow NIST standards, and on December 11 PR #12902 proposed adding an ML-DSA-44 protocol verifier for EIP-8141 (3,732-byte key plus signature, gas TBD). Either way, frame transactions let any account verify whatever signature scheme its contract code implements.',
    sources: [
      call('acde', 247, '01:27:03'),
      call('acde', 249, '01:07:04'),
      pr(12902),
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
      'Folds every post-quantum signature in a block into a single STARK proof so 5,646-byte signatures stop consuming block space individually.',
    latest:
      'Hegotá will ship without aggregation. Mempool-level aggregation is targeted for Izar, the upgrade after Hegotá (estimated mid-2028). Core developers agreed users should only migrate once, so leanSPHINCS parameters are being chosen now to remain compatible with future aggregation.',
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
    date: '2026-12-10',
    title: 'Consensus Hegotá scope settled and Izar named',
    description:
      'ACDC #193 formally scheduled EIP-8483 and EIP-8365 alongside EIP-8015, declined FOCIL (EIP-7805), EIP-8334, EIP-8383, and EIP-8411, and named the post-Hegotá upgrade Izar. EIP-8081 updated on December 11 via PR #12908.',
    sources: [
      {
        label: 'ACDC #193',
        href: 'https://forkcast.org/calls/acdc/193/',
      },
      pr(12908),
      eip(8483),
      eip(8365),
      eip(7805),
    ],
  },
  {
    date: '2026-12-11',
    title: 'Parameter freeze and hegota-devnet-0 spec',
    description:
      'EIP-8141 merged PR #12912 freezing LEANSPHINCS_VERIFIER on 5,646-byte ethereum/lean-sphincs (removing P256_VERIFIER), leanVM shipped bindings-v0.23.0, and execution-specs tagged tests-hegota-devnet@v0.1.0.',
    sources: [
      pr(12912),
      {
        label: 'leanVM bindings-v0.23.0',
        href: 'https://github.com/leanEthereum/leanVM/releases/tag/bindings-v0.23.0',
      },
      {
        label: 'tests-hegota-devnet@v0.1.0',
        href: 'https://github.com/ethereum/execution-specs/releases/tag/tests-hegota-devnet%40v0.1.0',
      },
    ],
  },
  {
    date: SCOPE_DECISION_DATE,
    title: 'Final Hegotá execution scope',
    description:
      'All Core Devs Execution (#251) is scheduled to ratify the final execution-layer Hegotá scope, including reversing EIP-7851’s earlier DFI.',
    sources: [call('acde', 250, '01:39:15'), eip(7851)],
  },
  {
    date: '2027',
    title: 'Hegotá on mainnet',
    description:
      'No mainnet date is set yet. On December 8, the Ethereum Foundation stated it favors targeting Q1 2027, while client teams earlier estimated end of Q1 to May or June 2027.',
    sources: [PQAI_2_POST, call('acde', 250, '00:24:21')],
  },
]
