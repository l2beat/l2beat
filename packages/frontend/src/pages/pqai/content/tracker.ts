/**
 * What Ethereum core developers are building to move off elliptic curves.
 * Every claim cites the call (with a timestamp), EIP, PR or Discord day it
 * comes from. See ../README.md for how to refresh it.
 */

import { call, discord, discordThread, eip, pr, type Source } from './sources'

/** The #pq-cl thread where core developers discussed post-quantum blobs. */
export const BLOB_THREAD = 'what_s the plan for blob txs_'

export const TRACKER_UPDATED_AT = '2026-12-15'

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
      'hegota-devnet-0 launched on December 14 with 100% participation on the frozen EIP-8141 commit 2a8d5a46 (tests-hegota-devnet@v0.1.0), where LEANSPHINCS_VERIFIER pins 5,646-byte signatures and P256_VERIFIER (0x81a2) is removed. At ACDT #107 on December 14, developers discussed three frame-transaction hashing paths (RLP status quo, SSZ with SHA-256, or SSZ with Keccak/SHAKE and 40-byte words) with no decision yet and pushback from Besu on shipping SSZ in Hegotá. Open PRs outside devnet-0 include stacked PRs #12930 (variable-length 32-to-64-byte proof keys and messages), #12931 (40-byte canonical signing hash from the same Keccak state), and #12932 (40-byte leanSPHINCS verification without padding), alongside #12803 (set-key on the default account), #12882 (witness-free transaction hashes), #12907 (restrict APPROVE to VERIFY frames), #12919 (default transaction pricing), #12845 (SSZ framing), #12898 (EIP-6780 per-frame replay fix), and #12776 (exceptional-halt rollback wording).',
    sources: [
      call('acde', 244, '01:37:56'),
      call('acde', 245, '00:23:06'),
      call('acde', 249, '01:21:23'),
      call('pqel', 1, '02:10:05'),
      call('acdt', 107, '00:21:12'),
      call('acdt', 107, '00:49:11'),
      pr(12714),
      pr(12848),
      pr(12852),
      pr(12853),
      pr(12912),
      {
        label: 'tests-hegota-devnet@v0.1.0',
        href: 'https://github.com/ethereum/execution-specs/releases/tag/tests-hegota-devnet%40v0.1.0',
      },
      pr(12930),
      pr(12931),
      pr(12932),
      pr(12803),
      pr(12882),
      pr(12907),
      pr(12919),
      pr(12845),
      pr(12898),
      pr(12776),
      discord('pq-el', '2026-12-14'),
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
    statusNote: '144-bit in devnet-0, 160-bit for devnet-1',
    oneLiner:
      'The hash-based signature scheme proposed for native verification.',
    summary:
      'A stateless, hash-based post-quantum signature scheme built entirely on Keccak-256. Because it uses no elliptic curves, its security relies only on Keccak. EIP-8141 currently pins the 144-bit ethereum/lean-sphincs specification (5,646-byte signatures, 36-byte public keys, 21,200 verification gas) for hegota-devnet-0, while upstream moved to a 160-bit parameter set (6,772-byte signatures, 40-byte keys) for hegota-devnet-1.',
    latest:
      'While hegota-devnet-0 runs the frozen 144-bit spec pinned by EIP-8141 PR #12912 (commit e03316dff0, 5,646-byte signatures, 36-byte keys, 21,200 verification gas), upstream ethereum/lean-sphincs merged PR #90 (commit b8baf1b) on December 14 to bump the scheme to 160-bit / 20-byte hashes (FORS 17x10, hypertree 20+5+5, WOTS+C v=40, T=375): 6,772-byte signatures, 40-byte public keys and messages, 920 Keccak-f permutations (91,330 worst-case warm EVM execution gas), 159-bit single-user and 140/144-bit multi-user security at 2^40 users (refined in PR #110), and Lean-verified limits of 130,687 standard or 33,981,680 automated signing requests. Open EIP-8141 PRs #12931 and #12932 wire 40-byte signing hashes and verification into frame transactions, and leanVM released bindings-v0.24.0-beta.1 on December 15 with the 20-byte schemes ahead of hegota-devnet-1. At the December 15 PQAI community call, developers confirmed leanSPHINCS stays Keccak-only (no SHA variant) and committed to publishing a BIP32 key-derivation standard in the repo.',
    sources: [
      pr(12714),
      pr(12912),
      pr(12931),
      pr(12932),
      call('acdt', 107, '00:21:56'),
      call('pqai', 1, '01:09:25'),
      call('pqai', 1, '01:24:05'),
      {
        label: 'ethereum/lean-sphincs PR #90 (160-bit)',
        href: 'https://github.com/ethereum/lean-sphincs/pull/90',
      },
      {
        label: 'leanVM bindings-v0.24.0-beta.1',
        href: 'https://github.com/leanEthereum/leanVM/releases/tag/bindings-v0.24.0-beta.1',
      },
      {
        label: '160-bit security rationale',
        href: 'https://ethereum-magicians.org/t/why-160-bits-should-be-ethereums-long-term-security-level/30775',
      },
      discord('pq-general', '2026-12-15'),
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
      'Live on hegota-devnet-0 as of December 14 after PQ-EL Breakout #1 chose EIP-7851 over SETCODEFROM (EIP-8298). Opcode 0xA7 (PR #12871), the EIP-8141 default-code set-delegate path (PR #12853), stealth wallet sweep clarifications (PR #12884), and EIP-8425’s switch to EIP-7851 (PR #12903) are merged, while PR #12880 (rejecting precompile/same-tx delegates) was closed on December 14. In #pq-el, developers are also debating whether to add a set-key operation to the default account (open PR #12803). Formal ratification to reverse EIP-7851’s earlier Hegotá DFI is scheduled for ACDE #251 on December 17.',
    sources: [
      call('pqel', 1, '01:19:44'),
      call('acdt', 107, '00:21:12'),
      eip(8298),
      pr(12871),
      pr(12853),
      pr(12884),
      pr(12903),
      pr(12880),
      pr(12803),
      discord('pq-el', '2026-12-14'),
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
      'Live on hegota-devnet-0 as of December 14 with the transient-storage vouching mitigation (PR #12862) and EIP-8476 opt-out eligibility (PR #12891). On December 15, PR #12854 merged to lower ecrecover gas so hardcoded-gas callers can be unstuck via access lists or a helper SENDER frame. At the December 15 PQAI community call, researchers noted that the lower gas cost plus vouching addresses most lockout cases, though OP Labs’ fault-proof contract and relayer or ERC-4337 paths remain unaffected, and Hegotá inclusion is still pending.',
    sources: [
      call('pqel', 1, '02:31:11'),
      call('pqel', 1, '02:45:08'),
      call('acdt', 107, '00:55:30'),
      call('pqai', 1, '00:47:15'),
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
      'The public mempool currently limits a frame transaction’s validation prefix (including proof frames) to 100,000 execution gas. Native leanSPHINCS verification costs 21,200 gas on devnet-0, so up to four fit comfortably. However, in our own measurements, a FIPS-aligned SLH-DSA-SHA2-128-24 contract verifier takes ~146,000 execution gas (ethereum/lean-sphincs in EVM takes 82,952 worst case at 144-bit and 91,330 at 160-bit) and a [Tornado Cash](/privacy/projects/tornado-cash) Groth16 verifyProof call takes ~241,000 gas, putting most contract-verified schemes over the cap.',
    latest:
      'Nethermind proposed raising the cap to 300,000 gas (PR #12644, updated December 14), and PR #12617 (also updated December 14) clarifies that frame calldata cost does not count toward MAX_VERIFY_GAS. Core developers kept the cap at 100,000 gas for now pending further worst-case mempool benchmarks on devnet-1 client implementations.',
    sources: [
      call('aa', 8, '00:30:05'),
      call('aa', 8, '00:45:47'),
      call('pqel', 1, '02:56:15'),
      pr(12644),
      pr(12617),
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
      'Live on hegota-devnet-0 as of December 14 on consensus-specs v1.7.0-beta.6 (scheduled at ACDC #193 alongside EIP-8365 and EIP-8015 as FOCIL was declined, with consensus-specs#5990 recording the latest-write slot). Five EIP-8483 updates merged on December 13 and 14, including consolidation target and sweep threshold fields (PR #12911). At PQ-CL Breakout #10 on December 15, developers finalized the registration ABI around a single 80-byte field carrying either PQ data (40-byte leanXMSS key plus 40-byte leanVRF) or a consolidation target (open PR #12927, following consensus-specs#5987), shut down PQ devnet 4, and targeted orb-devnet-0 for December 16 with 160-bit keys (Lighthouse, Silver, and Teku branches ready). Post-Quantum Orbit Consensus merged as EIP-8558 (PR #12904) and leanXMSS slashing-protection interchange opened as PR #12926 (EIP-8559). The PQ Orbit vs PQ Gasper choice for Izar remains open, with Justin holding the Izar spec ahead of a public Q&A at ACDC #194 on December 22, while developers leaned toward penciling in a Hegotá DFI for EIP-8148 at ACDE #251.',
    sources: [
      eip(8530),
      eip(8558),
      eip(8365),
      eip(8394),
      eip(7805),
      pr(12908),
      pr(12896),
      pr(12911),
      pr(12927),
      pr(12904),
      pr(12926, 8559),
      call('acdt', 107, '00:21:12'),
      call('pqcl', 10, '00:05:47'),
      call('pqcl', 10, '00:49:24'),
      call('pqcl', 10, '01:27:39'),
      call('pqcl', 10, '01:42:00'),
      {
        label: 'ACDC #193 (Dec 10)',
        href: 'https://forkcast.org/calls/acdc/193/',
      },
      {
        label: 'PQ-CL #9 (Dec 11)',
        href: 'https://forkcast.org/calls/pqcl/009/',
      },
      {
        label: 'consensus-specs#5990',
        href: 'https://github.com/ethereum/consensus-specs/pull/5990',
      },
      {
        label: 'consensus-specs#5987',
        href: 'https://github.com/ethereum/consensus-specs/pull/5987',
      },
      discord('allcoredevs', '2026-12-14'),
      discord('pq-cl', '2026-12-15'),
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
      'In November, Geth’s lightclient argued for revisiting ML-DSA support because hardware security modules and wallets follow NIST standards, and on December 11 PR #12902 proposed adding an ML-DSA-44 protocol verifier for EIP-8141 (3,732-byte key plus signature, gas TBD). At the December 15 PQAI community call, Ansgar reiterated that Ethereum has intentionally chosen not to ship L1 ML-DSA acceleration due to lattice-safety concerns and pointed NIST-bound teams toward SLH-DSA. Either way, frame transactions let any account verify whatever signature scheme its contract code implements.',
    sources: [
      call('acde', 247, '01:27:03'),
      call('acde', 249, '01:07:04'),
      call('pqai', 1, '01:35:17'),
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
      'Folds every post-quantum signature in a block into a single STARK proof so multi-kilobyte signatures (5,646 bytes on hegota-devnet-0, 6,772 bytes under the 160-bit bump) stop consuming block space individually.',
    latest:
      'Hegotá will ship without aggregation, leaving leanSPHINCS transactions at roughly 200K to 300K gas initially. At the December 15 PQAI community call, developers reiterated that EIP-8288 is planned for a subsequent I* upgrade. Core developers agreed users should only migrate once, so leanSPHINCS parameters are being chosen now to remain compatible with future aggregation.',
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
    date: '2026-12-15',
    title: 'Glamsterdam Hoodi fork',
    description:
      'Glamsterdam is scheduled to fork Hoodi at 19:12 UTC (epoch 143,616).',
    sources: [call('acdt', 107, '00:17:46')],
  },
  {
    date: '2026-12-16',
    title: 'orb-devnet-0 launch target',
    description:
      'First Post-Quantum Orbit (EIP-8558) devnet targeted for Wednesday with at least three CL clients and 160-bit keys after PQ devnet 4 shut down.',
    sources: [call('pqcl', 10, '00:05:47'), eip(8558)],
  },
  {
    date: SCOPE_DECISION_DATE,
    title: 'Final Hegotá execution scope',
    description:
      'All Core Devs Execution (#251) is scheduled to ratify the final execution-layer Hegotá scope, including reversing EIP-7851’s earlier DFI, EIP-8151 inclusion, and deciding the penciled-in DFI of EIP-8148.',
    sources: [
      call('acde', 250, '01:39:15'),
      eip(7851),
      eip(8151),
      eip(8148),
      discord('allcoredevs', '2026-12-14'),
    ],
  },
  {
    date: '2026-12-18',
    title: 'hegota-devnet-1 target',
    description:
      'Targeted for Friday after this week’s interop workshop, carrying the 160-bit signature schemes (leanVM bindings-v0.24.0-beta.1) and the spec targeted for mainnet ahead of gas-benchmark tuning on devnet-2.',
    sources: [call('acdt', 107, '00:34:50'), call('acdt', 107, '01:01:31')],
  },
  {
    date: '2026-12-22',
    title: 'ACDC #194: PQ Orbit vs PQ Gasper Q&A',
    description:
      'All Core Devs Consensus (#194, moved from December 24) holds a public Q&A on choosing PQ Orbit (EIP-8558) vs PQ Gasper for Izar.',
    sources: [
      call('pqcl', 10, '01:27:39'),
      {
        label: 'ACDC #194 agenda',
        href: 'https://github.com/ethereum/pm/issues/2346',
      },
    ],
  },
  {
    date: '2027-01-26',
    title: 'Glamsterdam on mainnet',
    description:
      'Confirmed for January 26, 2027 at 14:40 UTC (epoch 505,600), clearing the mainnet slot ahead of Hegotá.',
    sources: [call('acdt', 107, '00:20:37')],
  },
  {
    date: '2027',
    title: 'Hegotá on mainnet',
    description:
      'No mainnet date is set yet. On December 8, the Ethereum Foundation stated it favors targeting Q1 2027, while client teams estimated end of Q1 to May or June 2027.',
    sources: [PQAI_2_POST, call('acde', 250, '00:24:21')],
  },
]
