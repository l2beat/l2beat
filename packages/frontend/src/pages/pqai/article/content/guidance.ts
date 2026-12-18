import type { PostQuantumPrimitive } from '@l2beat/config'
import {
  BN254_ADVISORY,
  BN254_FLOWS_PATH,
} from '~/pages/privacy/bn254-flows/bn254Advisory'
import {
  BUNKER_MODE,
  call,
  discordThread,
  eip,
  erc,
  PQAI_2_POST,
  pr,
  type Source,
} from './sources'
import { BLOB_THREAD } from './tracker'

export interface AccountGuidance {
  account: string
  /** Short forms for the page table; the long ones are behind a toggle. */
  todayShort: string
  nextShort: string
  signsWith: string
  path: string
  now: string
  sources: Source[]
}

export interface AppPattern {
  title: string
  examples: string
  /**
   * The dashboard's cryptography whose affected projects show how common the
   * pattern is. Left out when the dashboard does not tell the pattern apart.
   */
  primitive?: PostQuantumPrimitive
  actionShort: string
  risk: string
  /** What a team can do now, or that nothing can be done yet and why. */
  today: string
  /** What changes once something outside the team ships. */
  later?: string
  sources: Source[]
}

const SPHINCS_REPO: Source = {
  label: 'nconsigny/SPHINCS-',
  href: 'https://github.com/nconsigny/SPHINCS-/tree/61b63f1',
}

const LEAN_SPHINCS_GEAS_PR: Source = {
  label: 'ethereum/lean-sphincs PR #120 (Geas)',
  href: 'https://github.com/ethereum/lean-sphincs/pull/120',
}

const ZK_CATALOG: Source = { label: 'ZK catalog', href: '/zk-catalog' }

/** A contract whose code can never change, the last of the app patterns. */
export const IMMUTABLE_TITLE = 'Can’t be upgraded'
export const IMMUTABLE_EXAMPLES = 'No proxy or other way to change its code.'
export const IMMUTABLE_ACTION =
  'Find where it verifies. If that can’t change, plan a new deployment and how users move to it.'
export const IMMUTABLE_RISK =
  'Its code can never change. If it checks signatures or proofs itself, with a fixed scheme, it cannot switch to a post-quantum one, and users must migrate to a new deployment. If it hands the check to another contract, such as a signer’s ERC-1271 wallet or a verifier it can repoint, that contract can switch instead.'
export const IMMUTABLE_TODAY =
  'Find where it verifies. If the scheme is fixed in its own code, design the new deployment and user migration flow now, and give users plenty of advance notice.'

export const ACCOUNT_GUIDANCE: AccountGuidance[] = [
  {
    account: 'EOA',
    todayShort:
      'Use bunker mode: hold funds at an address that has never signed.',
    nextShort: 'Convert to a smart account verified by a post-quantum key.',
    signsWith: 'A single secp256k1 key, from which the address is hashed.',
    path: 'Keep the same address by turning it into a smart account that checks a post-quantum signature inside frame transactions. Permanently locking out the old secp256k1 key requires SETSELFDELEGATE (EIP-7851), plus EIP-8151 to stop apps from accepting old-key permits.',
    now: 'There is no protocol migration path yet. An attacker needs your public key to break secp256k1, and an EOA only reveals its public key when it signs a transaction or offchain message. Bunker mode protects funds by keeping them at fresh addresses whose public keys remain hidden behind an address hash, sweeping any remaining balance to a new address after each spend.',
    sources: [BUNKER_MODE, eip(8141), eip(7851), eip(8151)],
  },
  {
    account: 'EIP-7702 account',
    todayShort:
      'Move funds to a fresh address for bunker mode. The old EOA key is already exposed and overrides any delegation.',
    nextShort:
      'Permanently retire the old EOA key with SETSELFDELEGATE (EIP-7851).',
    signsWith:
      'The original secp256k1 EOA key, plus whatever signers the delegated code accepts.',
    path: 'Because the original EOA key can always overwrite the delegation, it remains in ultimate control. EIP-8151 also exempts standard EIP-7702 delegations, so old-key permits stay valid. Retiring that key permanently requires SETSELFDELEGATE (EIP-7851).',
    now: 'Delegation code alone cannot protect an EIP-7702 account today: the underlying secp256k1 key can always overwrite or clear the delegation, and production post-quantum signer modules are still in development. Because the EIP-7702 authorization exposed the EOA’s public key onchain, bunker mode requires moving funds to a fresh address that has never signed.',
    sources: [eip(7702), eip(8151), eip(7851), BUNKER_MODE],
  },
  {
    account: '[Safe](/defi/projects/safe) multisig',
    todayShort: 'Use bunker mode: rotate each owner key after it signs.',
    nextShort:
      'Use post-quantum owners via frame transactions. A leanSPHINCS [Safe](/defi/projects/safe) is planned for early 2027.',
    signsWith:
      'Owner EOAs checked via ecrecover, or smart-contract owners checked via ERC-1271.',
    path: 'One owner submits a frame transaction from a post-quantum account while the [Safe](/defi/projects/safe) verifies the remaining owners through ERC-1271, requiring no changes to Safe itself or to frame transactions. A Safe version built around leanSPHINCS is planned for early 2027.',
    now: 'Every executed [Safe](/defi/projects/safe) transaction exposes its signers’ public keys onchain. For high-stakes multisigs such as L2 security councils, bunker mode means rotating each owner to a fresh key immediately after it signs, or adding a hash-based co-signer. Safe already supports ERC-1271 contract owners, which is how a post-quantum owner plugs in.',
    sources: [
      BUNKER_MODE,
      call('acde', 249, '01:21:23'),
      call('acde', 250, '01:16:45'),
    ],
  },
  {
    account: 'ERC-4337 account',
    todayShort:
      'No protocol blocker if upgradeable, but audited post-quantum modules are still in development. Audit your upgrade path and admin key.',
    nextShort:
      'Switch to an audited post-quantum validator module, or move to native frame transactions.',
    signsWith:
      'Whatever its smart-contract validation code checks, usually a secp256k1 owner or a P-256 passkey.',
    path: 'Because validation is already smart-contract code with no underlying EOA key overriding it, an upgradeable or modular account can switch to a post-quantum verifier without waiting for a hard fork. Frame transactions bring the same programmable model into Ethereum itself with cheaper native verification.',
    now: 'Check whether your account supports upgrading or swapping its validator module, and identify which key has permission to make that change. Audited, production post-quantum ERC-4337 validator modules are still in active development, so focus on securing that admin key first (or using bunker mode for high-value funds).',
    sources: [eip(8141), PQAI_2_POST],
  },
]

export const APP_PATTERNS: AppPattern[] = [
  {
    title: 'Checks user signatures with ecrecover',
    examples: 'Token permits, Permit2, signed swap orders, meta-transactions.',
    primitive: 'ECDSA',
    actionShort: 'Support ERC-1271 and ERC-7913 alongside ecrecover.',
    risk: 'A contract that relies solely on ecrecover will reject signatures from migrated post-quantum accounts, and until EIP-8151, scheduled for Hegotá, activates, it will keep accepting signatures forged from those accounts’ retired secp256k1 keys.',
    today:
      'Add support for ERC-1271 (contract-based signature verification) and ERC-7913 (for signers that do not have an Ethereum address).',
    sources: [erc(1271), erc(7913), eip(8151)],
  },
  {
    title: 'Trusts an offchain signer committee',
    examples: 'Oracles, bridges, cross-chain messaging verifiers.',
    actionShort: 'Make the signature verification scheme swappable.',
    risk: 'Committee members are typically identified by elliptic-curve keys (most often secp256k1 addresses, or BLS keys over BN254 or BLS12-381). Anyone who can forge their signatures can spoof oracle prices or bridge messages.',
    today:
      'Design a path to swap out the verification scheme, either via an upgrade or a pluggable verifier contract. In our local EVM benchmarks, verifying a hash-based signature in contract code takes ~82,000 execution gas for 144-bit ethereum/lean-sphincs (exact worst-case bound 82,952 gas) or ~146,000 gas for FIPS-aligned SLH-DSA-SHA2-128-24 (versus 3,000 for ecrecover). Upstream ethereum/lean-sphincs (PR #120) also reports ~80.9k warm gas on Prague (80,827 to 80,905 measured) for its standalone 160-bit Geas assembly verifier. Under Glamsterdam’s 64-gas-per-byte calldata floor (EIP-7976), carrying the signature dominates total transaction cost (~361,000 gas for a 5,646-byte 144-bit leanSPHINCS signature, or 390,040 gas with full EVM calldata, rising to ~433,000 gas and 469,912 gas at 160-bit, versus ~247,000 gas for a 3,856-byte SLH-DSA signature), and current EVM verifiers remain under audit. As an interim bunker mode, committee members can rotate to a fresh key after every signature.',
    later:
      'Once frame transactions ship, committee signatures can travel in proof frames verified natively (21,200 gas for leanSPHINCS in the current 144-bit specification, with 23,500 gas proposed for 160-bit in PR #12932) and checked by your contract via HASCLAIM.',
    sources: [
      SPHINCS_REPO,
      LEAN_SPHINCS_GEAS_PR,
      pr(12932),
      eip(7976),
      eip(8141),
      BUNKER_MODE,
    ],
  },
  {
    title: 'Verifies BN254 SNARKs',
    examples: 'Rollup proof verifiers, privacy pools, ZK identity.',
    primitive: 'BN254',
    actionShort:
      'Treat BN254 as insecure now (classical risk too). Audit defence in depth and verifier upgrades.',
    risk: 'On December 6, 2026, Ethereum Foundation researchers warned that BN254 should now be treated as insecure, even against classical, non-quantum attackers. Pairing-based SNARKs such as Groth16 and KZG-backed PLONK are also broken by quantum computers. Anyone able to break BN254 can forge proofs for false state transitions or unauthorized withdrawals. Ethereum L1 and ordinary wallets are not affected, but privacy protocols (including [Tornado Cash](/privacy/projects/tornado-cash), [RAILGUN](/privacy/projects/railgun), and [Privacy Pools](/privacy/projects/privacy-pools)), rollups, and bridges using BN254 proofs are.',
    today:
      'Review defence in depth immediately, and audit whether your verifier can be replaced, who controls the upgrade, and what timelock protects users. For users, the Ethereum Foundation recommends [Tornado Cash](/privacy/projects/tornado-cash) users calmly withdraw over the coming weeks and [RAILGUN](/privacy/projects/railgun) and [Privacy Pools](/privacy/projects/privacy-pools) users check those apps for guidance (track live outflows in our [BN254 flows tracker](/privacy/bn254-flows)). There is still no cheap onchain post-quantum replacement. zkVMs such as [SP1](/zk-catalog/sp1turbo), [RISC Zero](/zk-catalog/risc0), and [OpenVM](/zk-catalog/openvmprover) already generate hash-based STARK proofs internally and only wrap them in a BN254 SNARK to cut verification gas. The only direct onchain STARK verifier in our ZK catalog is StarkWare’s (used by [Starknet](/layer2s/projects/starknet) and [Paradex](/layer2s/projects/paradex)), which spreads verification across 12 transactions per proof: ~5.7M gas on mainnet today and ~10.0M gas under Glamsterdam pricing (EIP-7976’s 64-gas-per-byte calldata floor across 10 data-heavy fact transactions plus EIP-8037’s state gas across 23 new storage slots), compared to 181,000 gas for Groth16 pairings (~241,000 gas for a full [Tornado Cash](/privacy/projects/tornado-cash) verifyProof call). Privacy pools built directly on Groth16 circuits will need to rewrite their circuits for a hash-based proof system.',
    later:
      'Nothing scheduled for Hegotá reduces onchain STARK verification costs. EIP-8288 (targeted for the fork after Hegotá) reserves a slot for protocol-verified STARK proofs but leaves the format unspecified. A separate research proposal explores letting contracts verify that a transaction carries a proof for their own circuit without running a full verifier in the EVM.',
    sources: [
      {
        label: 'BN254 security warning (6 Dec 2026)',
        href: BN254_ADVISORY.url,
      },
      {
        label: 'BN254 flows tracker',
        href: BN254_FLOWS_PATH,
      },
      ZK_CATALOG,
      {
        label: 'StarkWare verifier transactions',
        href: 'https://etherscan.io/address/0xddac42eaabc20bb0ddaee07ffcca802c8604d078',
      },
      eip(1108),
      eip(7976),
      eip(8037),
      eip(8288),
      {
        label: 'Exposing an ISA for post-quantum proofs',
        href: 'https://ethresear.ch/t/exposing-an-isa-for-post-quantum-proofs-on-ethereum/26136',
      },
    ],
  },
  {
    title: 'Verifies passkeys',
    examples: 'Passkey smart wallets, hardware secure enclaves.',
    primitive: 'P-256',
    actionShort: 'Support adding a post-quantum signer.',
    risk: 'Passkeys use the P-256 elliptic curve, which is just as vulnerable to Shor’s algorithm as secp256k1.',
    today:
      'Allow accounts to register a second signer so users can attach a post-quantum key alongside their passkey and eventually switch over. In our local benchmarks, hash-based verifiers written in contract code take ~82,000 execution gas for 144-bit ethereum/lean-sphincs (82,952 gas worst case) or ~146,000 gas for FIPS-aligned SLH-DSA-SHA2-128-24, while upstream ethereum/lean-sphincs (PR #120) reports ~80.9k warm gas on Prague (80,827 to 80,905 measured) for its 160-bit Geas assembly verifier. Under Glamsterdam’s 64-gas-per-byte calldata floor, the signature bytes alone set a minimum of ~361,000 gas for 144-bit leanSPHINCS (~433,000 gas at 160-bit) or ~247,000 gas for SLH-DSA, and current verifiers remain under audit.',
    later:
      'In frame transactions, leanSPHINCS signatures will verify natively for 21,200 gas in the current 144-bit specification (23,500 gas proposed for 160-bit in PR #12932).',
    sources: [
      SPHINCS_REPO,
      LEAN_SPHINCS_GEAS_PR,
      pr(12932),
      eip(7976),
      eip(8141),
    ],
  },
  {
    title: 'Checks blobs with KZG',
    examples: 'Rollups proving data posted in blobs.',
    primitive: 'KZG',
    actionShort: 'Prepare to update blob checks once Ethereum replaces KZG.',
    risk: 'KZG commitments rely on BLS12-381 pairings and a trusted setup. A quantum attacker could recover the trusted setup’s secret from its public parameters and open any blob commitment to arbitrary fake data, tricking contracts that rely on the point-evaluation precompile.',
    today: 'No action yet: the Ethereum protocol must replace KZG first.',
    later:
      'EIP-8479 proposes a hash-based replacement targeted after Hegotá. It does not yet specify how smart contracts query blob contents, so plan to update your blob-verification logic once that interface is defined.',
    sources: [
      eip(4844),
      pr(12604, 8479),
      discordThread('pq-cl', BLOB_THREAD, '2026-11-30'),
    ],
  },
  {
    title: 'Verifies BLS signatures',
    examples: 'Beacon chain light clients, threshold signatures.',
    primitive: 'BLS12-381',
    actionShort: 'Prepare to follow consensus’s move to hash-based signatures.',
    risk: 'BLS12-381 relies on elliptic-curve pairings and is vulnerable to quantum attacks.',
    today:
      'No action yet: Ethereum’s consensus layer continues signing with BLS until it migrates to hash-based signatures.',
    later:
      'If your contract verifies beacon chain state, its light client will need an updated verifier for the new consensus signature scheme.',
    sources: [],
  },
]
