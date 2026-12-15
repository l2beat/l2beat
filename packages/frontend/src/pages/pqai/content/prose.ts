import type { PostQuantumPrimitive } from '@l2beat/config'

/**
 * Prose shared by the page and its markdown version, so the two can't drift.
 * Markdown, rendered with the Markdown component on the page.
 */

export const CENSUS_SCRIPTS_URL =
  'https://github.com/l2beat/l2beat/tree/main/packages/frontend/scripts/pq-census'

const PQ_CONFIG_URL =
  'https://github.com/l2beat/l2beat/tree/main/packages/config/src/postQuantum'

export const BN254_WARNING_URL =
  'https://blog.ethereum.org/2026/12/06/bn254-security-warning'

export const BN254_FLOWS_PATH = '/privacy/bn254-flows'

export const PQAI_2_URL = 'https://blog.ethereum.org/2026/12/08/pqai-2'

export const INTRO = [
  'Every Ethereum transaction today relies on a secp256k1 elliptic-curve key, and many smart contracts verify elliptic-curve signatures or pairing-based proofs inside the EVM. Elliptic curves and pairings are compact because they depend on rich algebraic structure, which also makes them vulnerable to two converging threats: classical mathematical breakthroughs accelerated by frontier AI (already underscored by the December 6 BN254 advisory), and future quantum computers running Shor’s algorithm.',
  'To shrink Ethereum’s cryptographic assumptions down to minimal, unstructured hash functions like Keccak-256, core developers are building a hash-based replacement stack. This page maps what is at risk, what accounts and apps can do now, how the new stack works, and what is shipping for Hegotá. The dashboard above tracks which projects rely on quantum-vulnerable cryptography today.',
].join('\n\n')

export const PQAI_TOC: { id: string; title: string }[] = [
  { id: 'what-breaks', title: 'What breaks' },
  { id: 'guidance', title: 'What to do' },
  { id: 'new-stack', title: 'The new stack' },
  { id: 'core-development', title: 'Core dev roadmap' },
  { id: 'methodology', title: 'How we measure' },
]

export type ThreatTier = 'classical' | 'quantum' | 'safe'

export interface ThreatRow {
  /** The row's anchor on the page. */
  id: string
  primitive: string
  tier: ThreatTier
  statusLabel: string
  whereUsed: string
  whatBreaks: string
  replacement: string
}

export const THREAT_MAP: ThreatRow[] = [
  {
    id: 'threat-bn254',
    primitive: 'BN254 pairings',
    tier: 'classical',
    statusLabel: 'Insecure now',
    whereUsed:
      '[Tornado Cash](/privacy/projects/tornado-cash), [RAILGUN](/privacy/projects/railgun), [Privacy Pools](/privacy/projects/privacy-pools), Groth16 and PLONK rollup verifiers',
    whatBreaks:
      'Treated as insecure even against classical, non-quantum attackers since the December 6, 2026 Ethereum Foundation advisory. Track live withdrawals in our [BN254 flows tracker](/privacy/bn254-flows).',
    replacement:
      'Hash-based STARKs (no cheap L1 verifier yet, so review defence in depth and upgradeability now).',
  },
  {
    id: 'threat-secp256k1',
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
    id: 'threat-p256',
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
    id: 'threat-p384',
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
    id: 'threat-kzg',
    primitive: 'KZG (BLS12-381)',
    tier: 'quantum',
    statusLabel: 'Pairing curve',
    whereUsed: 'EIP-4844 blob commitments and rollups checking blob contents',
    whatBreaks:
      'Relies on BLS12-381 pairings and a trusted setup. Breaking the curve or pairing would let an attacker recover the setup secret and open a blob commitment to arbitrary fake data.',
    replacement:
      'Hash-based blob commitments and STARK proofs (EIP-8479, targeted after Hegotá).',
  },
  {
    id: 'threat-bls12-381',
    primitive: 'BLS12-381 signatures',
    tier: 'quantum',
    statusLabel: 'Pairing curve',
    whereUsed: 'Beacon chain validator attestations and light clients',
    whatBreaks:
      'Relies on elliptic-curve pairings, carrying both quantum exposure and algebraic cryptanalysis risk.',
    replacement:
      'Hash-based consensus signatures on the beacon chain (targeted after Hegotá).',
  },
  {
    id: 'threat-hash-based',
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

/**
 * The threat map row that covers each of the dashboard's cryptography tags,
 * which link to it. A tag without a row of its own (the STARK curve, Ed25519)
 * is left out and stays plain.
 */
export const THREAT_ROW_BY_PRIMITIVE: Partial<
  Record<PostQuantumPrimitive, string>
> = {
  BN254: 'threat-bn254',
  ECDSA: 'threat-secp256k1',
  'P-256': 'threat-p256',
  'P-384': 'threat-p384',
  KZG: 'threat-kzg',
  'BLS12-381': 'threat-bls12-381',
}

export interface ExplainerCard {
  eyebrow: string[]
  title: string
  role: string
  summary: string
  href: string
  cta: string
}

export const NEW_STACK_CARDS: ExplainerCard[] = [
  {
    eyebrow: ['EIP-8141', 'Hegotá headliner'],
    title: 'Frame transactions',
    role: 'Lets accounts choose their own signature check',
    summary:
      'Replaces today’s hardcoded secp256k1 signature and single call with a sequence of frames. Accounts validate transactions with EVM code, verify proofs natively, batch calls, or sponsor gas.',
    href: '/pqai/frame-transactions',
    cta: 'Read the frame transactions guide',
  },
  {
    eyebrow: ['Lean 4 spec & proofs', '7 levels'],
    title: 'leanSPHINCS',
    role: 'The hash-based signature scheme built on Keccak-256',
    summary:
      'A stateless post-quantum signature scheme with machine-checked Lean proofs. Verified natively in a proof frame for 21,200 gas, with 5,646-byte signatures until block-wide aggregation ships.',
    href: '/pqai/leansphincs',
    cta: 'Explore leanSPHINCS level by level',
  },
  {
    eyebrow: ['EIP-8479 draft', '6 levels'],
    title: 'Post-Quantum PeerDAS',
    role: 'Replaces KZG blob commitments with Merkle trees and LeanDA STARKs',
    summary:
      'Keeps PeerDAS’s 128-column sampling geometry while swapping pairing-based KZG proofs for Keccak-256 Merkle paths, dual-code STARK membership checks, and eth/76 Sparse Blobpool path omission.',
    href: '/pqai/peerdas',
    cta: 'Explore Post-Quantum PeerDAS level by level',
  },
]

export const BN254_WARNING = `**December 6, 2026 security warning on BN254:** Ethereum Foundation researchers [warned](${BN254_WARNING_URL}) that the BN254 elliptic curve should now be treated as insecure, including against classical, non-quantum attackers. Ethereum L1 and ordinary wallets holding ETH or tokens are not affected. [Tornado Cash](/privacy/projects/tornado-cash) users are advised to calmly withdraw over the coming weeks, [RAILGUN](/privacy/projects/railgun) and [Privacy Pools](/privacy/projects/privacy-pools) users should check those apps for guidance, and rollups, bridges, and apps relying on BN254 proofs should review their defence in depth.`

/** The warning's call to action: its own line on the page, a closing
 *  sentence in the Markdown page. */
export const BN254_TRACKER_CTA =
  'Track live outflows in our BN254 flows tracker'

export const METHODOLOGY: { title: string; body: string }[] = [
  {
    title: 'How the dashboard finds affected contracts',
    body: [
      `For every project we track, discovery records which precompiles each contract’s bytecode calls. A contract is listed when it calls \`ecrecover\`, the BN254 or BLS12-381 precompiles, KZG point evaluation, or \`P256VERIFY\`. A reviewer then corrects that list in the project’s \`pq.json\`: contracts whose flagged cryptography does not protect user funds or the project’s security are excluded, and contracts the bytecode scan cannot see (curves written in plain EVM code, and contracts on chains other than Ethereum) are added. A project appears on the dashboard only after this review. The [code](${PQ_CONFIG_URL}) and every \`pq.json\` are public.`,
      'Each affected contract is classified using discovery’s 3-valued mutability model into four action buckets: **User migration** when classified as immutable behind a contract holding user funds or state, **Protocol upgrade** when discovery shows it can be upgraded in place or replaced through an upstream contract swap by an active authority, **Signers** for permissioned Gnosis Safes and direct externally owned accounts, and **Undetermined** whenever dependency or authority coverage is incomplete. A project’s overall **Migration path** takes the highest-friction bucket among its affected contracts, and shared contracts use the same conservative rule across projects. Discovery’s bytecode-literal check runs on Ethereum only, so contracts on other chains are classified with less static-analysis evidence.',
      'The value chart sums the value secured by every affected project that has tracked TVS on ETHBEAT (projects without tracked TVS are omitted from the sum, and L2/L3 canonical overlap is counted once). Within those tracked projects, not all value necessarily depends on their affected contracts.',
    ].join('\n\n'),
  },
  {
    title: 'What the transaction scan records',
    body: [
      'We replay every block on an archive node using `debug_traceBlockByNumber` with the native `callTracer`. The scanner logs every call to `ecrecover` (`0x01`), `modexp` (`0x05`), the BN254 precompiles (`0x06`–`0x08`), KZG point evaluation (`0x0a`), the BLS12-381 precompiles (`0x0b`–`0x11`), and `P256VERIFY` (`0x100`). A `modexp` call is counted only when its modulus matches a known elliptic-curve field or is at least 1,024 bits long (RSA). Calls over the STARK field used by hash-based provers are ignored.',
      'A transaction is counted once, however many precompile calls it makes. Precompile calls that revert are excluded. A call that returns nothing, as `ecrecover` and `P256VERIFY` do for an invalid signature, still counts, since the contract checked with that curve. A call also counts if the surrounding transaction reverts later. The daily chart covers full UTC days only.',
    ].join('\n\n'),
  },
  {
    title: 'What the measurements miss',
    body: [
      '- Projects we do not track, and tracked projects whose contracts have not been reviewed yet.',
      '- In the transaction scan, signature or proof verification implemented directly in Solidity without calling a precompile (for example, some passkey or SNARK verifiers).',
      '- Signatures verified entirely offchain, such as oracle or bridge committee signatures aggregated before reaching Ethereum.',
      '- Externally owned accounts: every one that has signed a transaction has its secp256k1 public key onchain, and the dashboard counts contracts only.',
      '- Governance analysis of who holds the keys authorized to upgrade each contract. See each project’s page for that.',
    ].join('\n'),
  },
  {
    title: 'Reproducibility and cross-checks',
    body: `Both the scanner and aggregation pipeline are [open source](${CENSUS_SCRIPTS_URL}), so anyone running an archive node can reproduce the transaction figures. We cross-check them against [pq-chain-analysis](https://kevaundray.github.io/pq-chain-analysis/), an independent census built with different methods, rather than copying its numbers. If you want to audit your own Solidity codebase for quantum exposure, see [Certora’s PostQuantumExposureChecker](https://github.com/Certora/PostQuantumExposureChecker).`,
  },
  {
    title: 'Further reading',
    body: [
      `- [PQAI #2: Cryptographic War Mode](${PQAI_2_URL}), the December 8, 2026 Ethereum Foundation update targeting Q1 2027.`,
      `- [A security warning about the BN254 curve](${BN254_WARNING_URL}), the December 6, 2026 Ethereum Foundation advisory.`,
      `- [BN254 flows tracker](${BN254_FLOWS_PATH}), live deposit and withdrawal flows across affected privacy protocols since the December 6 advisory.`,
      '- [PQAI #0](https://blog.ethereum.org/2026/11/23/pqai-0) and [PQAI #1](https://blog.ethereum.org/2026/11/24/pqai-1), the Ethereum Foundation’s post-quantum and post-AI roadmap.',
      '- [pqai27](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351), Ethlabs’ perspective on post-quantum timelines.',
      '- [Hash-based is not an assumption](/publications/hash-based-is-not-an-assumption), our research note on what hash-based cryptography does and does not assume.',
    ].join('\n'),
  },
]
