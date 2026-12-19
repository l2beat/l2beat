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
      'On December 17, five commits merged into EIP-8141 (up to e20631d9): PR #12931 (carrying PR #12930’s variable-length claim format) added 66-to-130-byte proof claims with 1-byte key and message length prefixes (32 to 64 bytes each), direct 36-byte leanSPHINCS public keys, memory-slice HASCLAIM(verifier, offset, length), and a 40-byte canonical signing hash. PR #12954 switched that signing hash to SHAKE256(preimage, 40), PR #12946 banned SELFDESTRUCT inside frame transactions (leading ACDE #251 to demote EIP-4758 from CFI to PFI instead of DFI, not intended for inclusion and kept only as a fallback until the revert rule is confirmed safe), EIP-7851 PR #12947 allowed SETSELFDELEGATE during contract creation, and PR #12958 dropped the signature hash from TXPARAM now that zero msg in HASCLAIM covers both 32- and 40-byte lengths. On December 18 and 19, three pricing and mempool commits merged (up to cb3cde07): PR #12966 lowered FRAME_TX_INTRINSIC_COST from 12,000 to 9,000 gas, PR #12617 excluded frame data costs from MAX_VERIFY_GAS (closing PR #12972), and PR #12919 cut the floor rate for protocol-verifier proof bytes from 64 to 48 gas/byte (closing PR #12973). PR #12974 closed unmerged on December 19. At ACDE #251 on December 17, core developers formally declined companion EIPs EIP-7906, EIP-8250, and EIP-8272 for Hegotá and confirmed hegota-devnet-1 (cut December 21, launch December 21 to 23) will use RLP with the 40-byte SHAKE256 signing hash, deferring SSZ vs RLP (PR #12845) to the December 29 ACDE. Open PRs include #12932 (40-byte / 160-bit leanSPHINCS without padding), #12882 (witness-free tx hashes), #12907 (approve only in VERIFY), and #12803 (set-key on the default account).',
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
      'While hegota-devnet-0 runs the frozen 144-bit spec pinned by EIP-8141 PR #12912 (commit e03316dff0, 5,646-byte signatures, 36-byte keys, 21,200 verification gas), upstream ethereum/lean-sphincs moved to 160-bit / 20-byte hashes in PR #90 (6,772-byte signatures, 40-byte keys and messages, FORS 17x10, hypertree 20+5+5, WOTS+C v=40, T=375, and Lean-verified limits of 130,687 standard or 33,981,680 automated signing requests). On December 17, ethereum/lean-sphincs merged PR #120 replacing the Solidity verifier with standalone Geas EVM assembly with a verify(bytes,bytes,bytes)(bool) ABI and PR #113 adding single-user and multi-user Quantum Random Permutation Model (QRPM) SUF-CMA proofs, then tagged its v0.1 pre-release on December 18 (~80.8k warm gas on Prague, 80,783 to 80,861 measured, down from 91,330 worst case in Solidity). EIP-8141 PRs #12931 and #12954 merged the 40-byte SHAKE256 signing hash and direct public keys on December 17, while PR #12932 remains an open draft to wire 40-byte / 160-bit leanSPHINCS (23,500 verification gas proposed) into EIP-8141 for hegota-devnet-1. At ACDE #251 on December 17, a keccak-f[1600] opcode (EIP-8563, PR #12961) was set default in (not yet SFI) while SLH-DSA protocol verifiers (EIP-8562, PR #12945) were placed at PFI, default out, with one more round of decisions targeted for the week of December 21.',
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
      'Scheduled for inclusion in Hegotá at ACDE #251 on December 17, moving directly from DFI while EIP-8298 (SETCODEFROM) was formally declined for Hegotá in the same call. On December 17, PR #12947 also merged to allow SETSELFDELEGATE in initcode during contract creation (CREATE, CREATE2, or a creation transaction, including inside a deploy frame). Opcode 0xA7 (PR #12871), the EIP-8141 default-code set-delegate path (PR #12853), stealth wallet sweep clarifications (PR #12884), and EIP-8425’s switch to EIP-7851 (PR #12903) are all merged, while PR #12803 (set-key on the default account) and PR #12921 (atomic delegate + sweep test vectors) remain open.',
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
      'Scheduled for inclusion in Hegotá at ACDE #251 on December 17, with developers urging wallets and apps on ecrecover-only flows to review impact early. On December 17, PR #12964 confirmed EIP-7702 authorization recovery keeps its 3,000-gas cost after PR #12854 lowered base ecrecover gas to 2,800 (3,000 warm, 5,900 cold), PR #12959 clarified migrated account code in the motivation, and PR #12967 merged to remove the obsolete TXPARAM(0x08) digest split and canonical paymaster signer rule from EIP-8151. To keep TSTORE frame-scoped, researchers chose a dedicated VOUCH opcode (EIP-8565, provisional 0xa5, 100 gas, merged December 18 via PR #12965 and superseding precompile PR #12949), which is now included in the hegota-devnet-1 draft spec in place of TSTORE vouching.',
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
      'On December 18, PQ-CL Breakout #11 agreed to disable attester slashings until Izar while keeping proposer slashings, updating EIP-8560 via PR #12982 for confirmation at ACDC #194 on December 22. The same day, EIP-8483 merged PR #12962 (standalone leanXMSS verifier bytecodes alongside ethereum/sys-asm#62 and #63) and PR #12978 (fixed +12,000 BAL allowance for system items), following the leanVM bindings-v0.25.0 release for hegota-devnet-1. Earlier on December 17, ACDE #251 declined EIP-8148 (custom sweep threshold) for Hegotá to revisit for Izar and noted rapid elliptic-curve cryptanalysis could require prioritizing the CL over the EL as a contingency, orb-devnet-0 launched, and consensus-specs#6019 merged so Izar locks legacy 0x00 balances (268,550 ETH) in state rather than sweeping them to the zero address (separate from the 16,384-epoch exit withdrawal delay for ordinary unregistered validators).',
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
      'At ACDE #251 on December 17, core developers placed additional protocol signature verifiers (ML-DSA-44 draft PR #12902, SLH-DSA EIP-8562 draft PR #12945, and P-384/P-521 draft PR #12955) at PFI, default out for Hegotá, with one more round of decisions targeted for the week of December 21. Instead, a keccak-f[1600] opcode (EIP-8563, PR #12961) was set default in (not yet SFI) to accelerate hash-based verifiers in EVM code. Either way, frame transactions let any account verify whatever signature scheme its contract code implements.',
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
    latest: `Hegotá will ship without aggregation, leaving a minimal 160-bit leanSPHINCS transfer at ${formatNumberWithCommas(PQ_TRANSFER_GAS)} gas under the current EIP-8141 floor (even after the December 18 to 19 base-cost and proof-floor cuts). At the December 15 PQAI community call, developers reiterated that EIP-8288 is planned for a subsequent I* upgrade. Core developers agreed users should only migrate once, so leanSPHINCS parameters are being chosen now to remain compatible with future aggregation. EIP-8288’s draft still has 32-byte key and message fields, so it needs an update to fit the 40-byte ones of 160-bit leanSPHINCS (noted in EIP-8141 PR #12932).`,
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
    title: 'hegota-devnet-1 cut and launch (Dec 21 to 23)',
    description:
      'Second joint CL+EL Hegotá devnet (cut December 21, launch December 21 to 23), carrying RLP framing, the 40-byte SHAKE256 signing hash, 160-bit leanSPHINCS and leanXMSS, 9,000 base cost, 48 gas/byte proof floor, and VOUCH (EIP-8565).',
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
