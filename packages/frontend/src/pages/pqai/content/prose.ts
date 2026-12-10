/**
 * Prose shared by the page and its markdown version, so the two can't drift.
 * Markdown, rendered with the Markdown component on the page.
 */

export const CENSUS_SCRIPTS_URL =
  'https://github.com/l2beat/l2beat/tree/main/packages/frontend/scripts/pq-census'

const CENSUS_EXPOSURE_URL =
  'https://github.com/l2beat/l2beat/blob/main/packages/frontend/scripts/pq-census/exposure.ts'

const CENSUS_KEYS_URL =
  'https://github.com/l2beat/l2beat/blob/main/packages/frontend/scripts/pq-census/keys.ts'

export const BN254_WARNING_URL =
  'https://blog.ethereum.org/2026/12/06/bn254-security-warning'

export const BN254_FLOWS_PATH = '/privacy/bn254-flows'

export const PQAI_2_URL = 'https://blog.ethereum.org/2026/12/08/pqai-2'

export const INTRO = [
  'Every Ethereum transaction today relies on a secp256k1 elliptic-curve key, and many smart contracts verify elliptic-curve signatures or pairing-based proofs inside the EVM. Elliptic curves and pairings are compact because they depend on rich algebraic structure, which also makes them vulnerable to two converging threats: classical mathematical breakthroughs accelerated by frontier AI (already underscored by the December 6 BN254 advisory), and future quantum computers running Shor’s algorithm.',
  'To shrink Ethereum’s cryptographic assumptions down to minimal, unstructured hash functions like Keccak-256, core developers are building a hash-based replacement stack. This page maps what is at risk, what accounts and apps can do now, how the new stack works, what is shipping for Hegotá, and what our mainnet census measures onchain.',
].join('\n\n')

export const PQAI_TOC: { id: string; title: string }[] = [
  { id: 'what-breaks', title: 'What breaks' },
  { id: 'guidance', title: 'What to do' },
  { id: 'new-stack', title: 'The new stack' },
  { id: 'core-development', title: 'Core dev roadmap' },
  { id: 'census', title: 'Onchain census' },
  { id: 'methodology', title: 'How the scan works' },
]

export type ThreatTier = 'classical' | 'quantum' | 'safe'

export interface ThreatRow {
  primitive: string
  tier: ThreatTier
  statusLabel: string
  whereUsed: string
  whatBreaks: string
  replacement: string
}

export const THREAT_MAP: ThreatRow[] = [
  {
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
    eyebrow: ['leanVM spec & proofs', '7 levels'],
    title: 'leanSPHINCS',
    role: 'The hash-based signature scheme built on Keccak-256',
    summary:
      'A stateless post-quantum signature scheme with machine-checked Lean proofs. Verified natively in a proof frame for 13,200 gas, with 7,740-byte signatures until block-wide aggregation ships.',
    href: '/pqai/leansphincs',
    cta: 'Explore leanSPHINCS level by level',
  },
]

export const BN254_WARNING = `**December 6, 2026 security warning on BN254:** Ethereum Foundation researchers [warned](${BN254_WARNING_URL}) that the BN254 elliptic curve should now be treated as insecure, including against classical, non-quantum attackers. Ethereum L1 and ordinary wallets holding ETH or tokens are not affected. [Tornado Cash](/privacy/projects/tornado-cash) users are advised to calmly withdraw over the coming weeks, [RAILGUN](/privacy/projects/railgun) and [Privacy Pools](/privacy/projects/privacy-pools) users should check those apps for guidance, and rollups, bridges, and apps relying on BN254 proofs should review their defence in depth. Track live outflows in our [BN254 flows tracker](${BN254_FLOWS_PATH}).`

/** Under the census' precompile counts, next to KZG. */
export const BLOBS_NOTE =
  'Every blob also depends on KZG: nodes verify each blob against its KZG commitment outside the EVM, where this precompile scan cannot see it. The count above only captures smart contracts that inspect a blob’s contents through the point-evaluation precompile. See [Blobs](/blobs) for how much blob data L2s post.'

/** Under the ETH held by each group of accounts. */
export function exposureNote(block: number, date: string) {
  return `Measured at block ${block} (${date}). “Never sent a transaction” is an upper bound: an account’s public key is also exposed if someone else submits one of its signatures onchain, such as a gasless token permit. This snapshot excludes the beacon deposit contract, whose balance reflects all historical deposits rather than withdrawable ETH.`
}

export const METHODOLOGY: { title: string; body: string }[] = [
  {
    title: 'What the scan records',
    body: [
      'We replay every block on an archive node using `debug_traceBlockByNumber` with a custom tracer. The tracer logs every call to `ecrecover` (`0x01`), `modexp` (`0x05`), the BN254 precompiles (`0x06`–`0x08`), KZG point evaluation (`0x0a`), the BLS12-381 precompiles (`0x0b`–`0x11`), and `P256VERIFY` (`0x100`). For each call, we attribute it to the contract executing the call, meaning a proxy is credited rather than its implementation. A `modexp` call is counted only when its modulus matches a known elliptic-curve field or is at least 1,024 bits long (RSA). Calls over the STARK field used by hash-based provers are ignored.',
      'Each transaction is counted at most once per cryptographic primitive and caller, regardless of how many precompile calls it makes. Precompile calls that revert are excluded. A call that returns nothing, as `ecrecover` and `P256VERIFY` do for an invalid signature, still counts, since the contract checked with that curve. A call also counts if the surrounding transaction reverts later.',
      'We classify each caller from its code at the final block of the scan window. ERC-4337 paymasters are counted as regular contracts rather than accounts. An address with empty code and a non-zero nonce is an EOA that previously delegated via EIP-7702 and later cleared its delegation, so we classify it as an EIP-7702 account.',
    ].join('\n\n'),
  },
  {
    title: 'Whose key a contract trusts',
    body: [
      `For the most active contracts, we inspect the source code (or an example transaction when the code is unverified) to identify whose signature or proof the contract checks. All classifications and supporting notes live in [keys.ts](${CENSUS_KEYS_URL}):`,
      [
        '- **User keys:** the end users whose assets are being moved, such as token permits and signed swap orders.',
        '- **Operator key:** keys controlled by a single entity, such as a solver or relayer.',
        '- **Committee keys:** keys held by independent signers, such as oracle networks or bridge multisigs.',
        '- **Proof system:** no signing key, just a cryptographic proof verified over an elliptic curve.',
      ].join('\n'),
    ].join('\n\n'),
  },
  {
    title: 'Whether a contract’s code can change',
    body: 'Since EIP-6780 removed the ability to destroy and redeploy contracts in separate transactions, a contract’s code can only change if it delegates execution elsewhere. We mark a contract as upgradeable (**Yes**) if it sits behind a proxy (EIP-1967, EIP-1822, or ZeppelinOS) or allows someone to change its `delegatecall` target. We mark it **No** if it makes no `delegatecall` at all, or only delegates to itself, to an address fixed at deployment, or inside a simulation that always reverts. Expanding any row shows the exact basis. Keep in mind that an immutable contract may still allow updating which keys it trusts, or call out to other contracts that are upgradeable.',
  },
  {
    title: 'How we measure ETH behind exposed keys',
    body: `We iterate over every account at a single finalized block using Erigon’s \`debug_accountRange\` ([exposure.ts](${CENSUS_EXPOSURE_URL})). An EOA’s public key becomes visible onchain as soon as it signs a transaction or an EIP-7702 authorization, both of which increment its nonce. Therefore, an account without code has an exposed key whenever its nonce is greater than zero, and an EIP-7702 account always does. An account with a nonce of zero still hides its public key behind its address hash, unless someone else submitted one of its offchain signatures, such as a gasless permit. Burn addresses (which have no known private key) also land in the zero-nonce bucket. We exclude the beacon deposit contract because its ETH balance is an accounting record of historical deposits that cannot be withdrawn directly. Staked ETH lives on the beacon chain.`,
  },
  {
    title: 'What the scan misses',
    body: [
      '- Signature or proof verification implemented directly in Solidity without calling a precompile (for example, some passkey or SNARK verifiers).',
      '- Contracts that did not run any cryptographic checks during the scanned window.',
      '- Signatures verified entirely offchain, such as oracle or bridge committee signatures aggregated before reaching Ethereum.',
      '- Governance analysis of who holds the keys authorized to upgrade each contract.',
    ].join('\n'),
  },
  {
    title: 'Reproducibility and cross-checks',
    body: `Both the scanner and aggregation pipeline are [open source](${CENSUS_SCRIPTS_URL}), so anyone running an archive node can reproduce these figures. We cross-check our results against [pq-chain-analysis](https://kevaundray.github.io/pq-chain-analysis/), an independent census built with different methods, rather than copying its numbers. If you want to audit your own Solidity codebase for quantum exposure, see [Certora’s PostQuantumExposureChecker](https://github.com/Certora/PostQuantumExposureChecker).`,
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
