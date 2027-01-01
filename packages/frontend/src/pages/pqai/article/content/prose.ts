import {
  BN254_ADVISORY,
  BN254_FLOWS_PATH,
} from '~/pages/privacy/bn254-flows/bn254Advisory'
import { FRAME_TRANSACTIONS_PATH, LEANSPHINCS_PATH } from '../../pqaiPaths'
import { EIP_8141_SPEC, LEAN_SPHINCS_REPO, type Source } from './sources'

/**
 * The guide under the dashboard, written by research. Markdown, shared by the
 * page and /pqai.md so the two say the same. Site paths ("/privacy/...") are
 * made absolute in the markdown.
 */

export const ARTICLE_TITLE = 'Moving Ethereum off elliptic curves'

export const INTRO = [
  'Every Ethereum transaction today relies on a secp256k1 elliptic-curve key, and many smart contracts verify elliptic-curve signatures or pairing-based proofs inside the EVM. Elliptic curves and pairings are compact because they depend on rich algebraic structure, which also makes them vulnerable to two converging threats: classical mathematical breakthroughs accelerated by frontier AI (already underscored by the December 6 BN254 advisory), and future quantum computers running Shor’s algorithm.',
  'To shrink Ethereum’s cryptographic assumptions down to minimal, unstructured hash functions like Keccak-256, core developers are building a hash-based replacement stack. This guide maps what is at risk, what accounts and apps can do now, how the new stack works, and what is shipping across Heze, Izar, and Bogotá. The dashboard above tracks which projects rely on quantum-vulnerable cryptography today.',
].join('\n\n')

export const BN254_WARNING = `**December 6, 2026 security warning on BN254:** Ethereum Foundation researchers [warned](${BN254_ADVISORY.url}) that the BN254 elliptic curve should now be treated as insecure, including against classical, non-quantum attackers. Ethereum L1 and ordinary wallets holding ETH or tokens are not affected. [Tornado Cash](/privacy/projects/tornado-cash) users are advised to calmly withdraw over the coming weeks, [RAILGUN](/privacy/projects/railgun) and [Privacy Pools](/privacy/projects/privacy-pools) users should check those apps for guidance, and rollups, bridges, and apps relying on BN254 proofs should review their defence in depth.`

export const BN254_TRACKER_CTA =
  'Track live outflows in our BN254 flows tracker'

/** The guide's sections, for its contents line and their anchors. */
export const ARTICLE_SECTIONS = {
  threats: { id: 'what-breaks', title: 'What breaks' },
  guidance: { id: 'guidance', title: 'What to do' },
  newStack: { id: 'new-stack', title: 'The new stack' },
  roadmap: { id: 'core-development', title: 'Core dev roadmap' },
  reading: { id: 'further-reading', title: 'Further reading' },
} as const

export type ThreatTier = 'classical' | 'quantum' | 'safe'

export interface ThreatRow {
  primitive: string
  tier: ThreatTier
  statusLabel: string
  whereUsed: string
  whatBreaks: string
  replacement: string
}

export const THREATS_LEAD =
  'Not all cryptography carries the same attack surface. Pairing-based BN254 already carries a classical security warning, elliptic curves rely on algebraic structure exposed to both classical breakthroughs and quantum computers, and hash-based primitives minimize assumptions.'

export const THREAT_MAP: ThreatRow[] = [
  {
    primitive: 'BN254 pairings',
    tier: 'classical',
    statusLabel: 'Insecure now',
    whereUsed:
      '[Tornado Cash](/privacy/projects/tornado-cash), [RAILGUN](/privacy/projects/railgun), [Privacy Pools](/privacy/projects/privacy-pools), Groth16 and PLONK rollup verifiers',
    whatBreaks: `Treated as insecure even against classical, non-quantum attackers since the December 6, 2026 Ethereum Foundation advisory. Track live withdrawals in our [BN254 flows tracker](${BN254_FLOWS_PATH}).`,
    replacement:
      'Hash-based STARKs (no cheap L1 verifier yet, so review defence in depth and upgradeability now).',
  },
  {
    primitive: 'secp256k1',
    tier: 'quantum',
    statusLabel: 'Algebraic curve',
    whereUsed:
      'Every mainnet transaction, EOAs, [Safe](/defi/projects/safe) multisigs, token permits, oracle and bridge signers',
    whatBreaks:
      'Relies on the elliptic-curve discrete logarithm problem. Vulnerable to Shor’s algorithm on quantum computers and exposed to any classical or AI-driven algebraic shortcut once a public key appears onchain.',
    replacement:
      'Frame transactions (EIP-8141) with hash-based leanSPHINCS signatures, plus permanent key retirement.',
  },
  {
    primitive: 'P-256 (passkeys)',
    tier: 'quantum',
    statusLabel: 'Algebraic curve',
    whereUsed: 'Passkey smart wallets and hardware secure enclaves',
    whatBreaks:
      'Faces the same algebraic discrete-logarithm exposure as secp256k1 once a public key is onchain.',
    replacement:
      'Add a hash-based signer (such as leanSPHINCS via frame transactions) alongside passkeys.',
  },
  {
    primitive: 'P-384 (TEE attestations)',
    tier: 'quantum',
    statusLabel: 'Algebraic curve',
    whereUsed: 'AWS Nitro enclave attestations verified onchain',
    whatBreaks:
      'Faces the same algebraic discrete-logarithm exposure as secp256k1. An attestation is signed with P-384 keys, so a forged signature would pass off code that never ran in an approved enclave.',
    replacement:
      'The signing keys belong to the enclave vendor, so a fix needs the vendor to sign attestations with a post-quantum scheme and the contracts to verify it.',
  },
  {
    primitive: 'KZG (BLS12-381)',
    tier: 'quantum',
    statusLabel: 'Pairing curve',
    whereUsed: 'EIP-4844 blob commitments and rollups checking blob contents',
    whatBreaks:
      'Relies on BLS12-381 pairings and a trusted setup. Breaking the curve or pairing would let an attacker recover the setup secret and open a blob commitment to arbitrary fake data.',
    replacement:
      'Hash-based blob commitments and STARK proofs (EIP-8479, targeted for a later upgrade).',
  },
  {
    primitive: 'BLS12-381 signatures',
    tier: 'quantum',
    statusLabel: 'Pairing curve',
    whereUsed: 'Beacon chain validator attestations and light clients',
    whatBreaks:
      'Relies on elliptic-curve pairings, carrying both quantum exposure and algebraic cryptanalysis risk.',
    replacement:
      'Hash-based leanXMSS consensus signatures via PQ Orbit (EIP-8558), the headliner for Izar.',
  },
  {
    primitive: 'Keccak-256 & STARKs',
    tier: 'safe',
    statusLabel: 'Hash-based',
    whereUsed:
      'Unused Ethereum addresses, Merkle trees, leanSPHINCS, and hash-based STARK provers',
    whatBreaks:
      'Minimal algebraic structure. Against unstructured hashes, Grover’s quantum search only gives a square-root speedup, and no subexponential classical attack is known.',
    replacement:
      'The conservative foundation of Ethereum’s post-quantum, post-AI stack.',
  },
]

export const NEW_STACK_LEAD =
  'Moving accounts off secp256k1 takes two pieces working together: frame transactions decouple validation from secp256k1, and leanSPHINCS supplies the hash-based signature clients verify natively.'

/** A leanSPHINCS account's transaction, frame by frame. */
export const FRAME_PIPELINE = [
  {
    tag: 'Proof frame',
    title: 'leanSPHINCS signature',
    detail: '6,772 B verified natively for 23,500 gas',
  },
  {
    tag: 'Verify frame',
    title: 'Account code checks claim',
    detail: 'HASCLAIM confirms the stored key signed',
  },
  {
    tag: 'Sender frame',
    title: 'Calls & transfers run',
    detail: 'Same UX, no secp256k1 key required',
  },
]

export interface StackPiece {
  tags: string[]
  title: string
  role: string
  summary: string
  sources: Source[]
  /** The site's guide to it, linked from its card. */
  guide?: Source
}

export const NEW_STACK: StackPiece[] = [
  {
    tags: ['EIP-8141', 'Bogotá headliner'],
    title: 'Frame transactions',
    role: 'Lets accounts choose their own signature check',
    summary:
      'Replaces today’s hardcoded secp256k1 signature and single call with a sequence of frames. Accounts validate transactions with EVM code, verify proofs natively, batch calls, or sponsor gas.',
    sources: [EIP_8141_SPEC],
    guide: {
      label: 'Read the frame transactions guide',
      href: FRAME_TRANSACTIONS_PATH,
    },
  },
  {
    tags: ['Lean 4 spec & proofs'],
    title: 'leanSPHINCS',
    role: 'The hash-based signature scheme built on Keccak',
    summary:
      'A stateless post-quantum signature scheme with machine-checked Lean proofs. Verified natively in a proof frame for 23,500 gas, with 6,772-byte signatures until block-wide aggregation ships.',
    sources: [EIP_8141_SPEC, LEAN_SPHINCS_REPO],
    guide: {
      label: 'Explore leanSPHINCS level by level',
      href: LEANSPHINCS_PATH,
    },
  },
]

export const FURTHER_READING = [
  '[0x00 Validators Are Going Away, Starting with Heze](https://blog.ethereum.org/en/2026/12/31/disallow-new-0x00-validators), the December 31, 2026 Ethereum Foundation notice on EIP-8365 and migrating legacy 0x00 validator credentials before Izar.',
  '[Consensus Layer upgrade for January 7, 2027](https://blog.ethereum.org/en/2026/12/29/cl-upgrade-jan727), the December 29, 2026 Ethereum Foundation announcement pausing automatic attester slashings (EIP-8560).',
  '[No need to move out: from EOA to PQ in one transaction](https://ethresear.ch/t/no-need-to-move-out-from-eoa-to-pq-in-one-transaction/26495), a walkthrough of Bogotá’s one-transaction EOA migration via default code and frame transactions.',
  '[PQAI #2: Cryptographic War Mode](https://blog.ethereum.org/2026/12/08/pqai-2), the December 8, 2026 Ethereum Foundation update targeting Q1 2027.',
  `[A security warning about the BN254 curve](${BN254_ADVISORY.url}), the December 6, 2026 Ethereum Foundation advisory.`,
  `[BN254 flows tracker](${BN254_FLOWS_PATH}), live deposit and withdrawal flows across affected privacy protocols since the December 6 advisory.`,
  '[PQAI #0](https://blog.ethereum.org/2026/11/23/pqai-0) and [PQAI #1](https://blog.ethereum.org/2026/11/24/pqai-1), the Ethereum Foundation’s post-quantum and post-AI roadmap.',
  '[pqai27](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351), Ethlabs’ perspective on post-quantum timelines.',
  '[Hash-based is not an assumption](/publications/hash-based-is-not-an-assumption), our research note on what hash-based cryptography does and does not assume.',
  '[Certora’s PostQuantumExposureChecker](https://github.com/Certora/PostQuantumExposureChecker), for auditing your own Solidity codebase for quantum exposure.',
]
