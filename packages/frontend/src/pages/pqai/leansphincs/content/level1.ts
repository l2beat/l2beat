import { formatNumberWithCommas } from '@l2beat/shared-pure'
import {
  PQ_PROOF_FRAME_GAS,
  PQ_TRANSFER_GAS,
} from '../../article/content/costs'
import { call, eip8141, pr } from '../../article/content/sources'
import {
  BN254_ADVISORY_POST,
  EVM_VERIFIER,
  FIPS_205,
  SPEC_FILE,
} from './sources'
import type { Level } from './types'

export const LEVEL_1: Level = {
  id: 'level-1',
  title: 'What leanSPHINCS is',
  summary:
    'Why Ethereum needs a hash-based signature, the core idea behind it, and its headline numbers.',
  blocks: [
    { kind: 'heading', text: 'The quantum threat' },
    {
      kind: 'prose',
      text: 'Today, every Ethereum EOA is controlled by a `secp256k1` elliptic-curve key pair. Your Ethereum address is the last 20 bytes of the Keccak-256 hash of your public key, so an address by itself keeps the public key hidden.',
    },
    {
      kind: 'prose',
      text: 'That changes the moment your account signs anything. In Ethereum, transactions do not even include an explicit sender field: nodes mathematically recover the public key from the signature and message, then hash that key to find out who sent the transaction. Once an account has signed even a single transaction or an offchain permit submitted onchain, its public key is permanently public.',
    },
    {
      kind: 'prose',
      text: `Elliptic curves and pairings are compact because they rely on rich algebraic structure, and that structure is also an attack surface. Any breakthrough against the elliptic-curve discrete logarithm problem, whether from classical and AI-accelerated cryptanalysis or from a large quantum computer running Shor’s algorithm, would let an attacker compute the private key from an exposed public key and sign arbitrary transactions. The [December 6, 2026 Ethereum Foundation advisory](${BN254_ADVISORY_POST.href}) declaring the BN254 pairing curve insecure even classically underlined that algebraic margins can erode well before large quantum hardware arrives.`,
    },
    { kind: 'heading', text: 'Hash-only assumptions' },
    {
      kind: 'prose',
      text: `leanSPHINCS drops elliptic curves and algebraic hardness assumptions altogether. It is a tailored variant of SPHINCS+, the stateless hash-based signature scheme NIST standardized as SLH-DSA in [FIPS 205](${FIPS_205.href}). It is built exclusively on the \`Keccak-f[1600]\` permutation: Keccak-256 for public hashing and verification, and SHAKE256 for deriving secrets from the seed.`,
    },
    {
      kind: 'prose',
      text: 'Its security rests only on the behavior of an unstructured sponge built from `Keccak-f[1600]`, hedging against both classical mathematical shortcuts and quantum computers at once. While `Keccak-f[1600]` itself is an invertible permutation, the truncated 20-byte (160-bit) Keccak-256 outputs it produces cannot be inverted in practice. Against a 160-bit hash output, the best known generic quantum preimage attack is Grover’s algorithm, which roughly halves the exponent to about $2^{80}$ sequential hash evaluations rather than breaking the scheme exponentially. leanSPHINCS proves 159 bits of single-user classical security and also includes formal single-user and multi-user proofs in the quantum random permutation model (QRPM), covered in Level 7. The main trade-off is size: a leanSPHINCS signature is 6,772 bytes, compared to 65 bytes for `secp256k1`.',
    },
    { kind: 'heading', text: 'One-way hashing' },
    {
      kind: 'prose',
      text: 'Every piece of leanSPHINCS grows out of a single asymmetry: hashing forward with Keccak is fast, while running Keccak backward from output to input is infeasible.',
    },
    {
      kind: 'prose',
      text: 'To build a public key, the signer starts from secret random values and hashes them forward, through chains and trees, until everything compresses into a single 40-byte public key. To sign a message, the signer reveals a specific subset of the intermediate values it hashed along the way, chosen by the message itself. The verifier takes those revealed values, hashes them forward along the remaining steps, and checks whether the result lands on the public key. A forger’s main routes are to invert truncated Keccak-256 and find values the signer never revealed, or to collect enough signatures that a new message needs only values already revealed (the cover attack of Level 4). The Lean proofs bound every route together. If the key stays within its signing limit and `Keccak-f[1600]` behaves like a random permutation, a classical attacker who spends $q$ permutation calls, including those that verify the forgery, succeeds with probability at most $q \\cdot 2^{-159}$.',
    },
    {
      kind: 'prose',
      text: 'Throughout this guide, we measure computational work in **Keccak permutations**, runs of the core mixing step `Keccak-f[1600]`. Keccak-256 runs it once for every 136 bytes it absorbs, padding included. Any Keccak-256 input up to 135 bytes costs 1 permutation, and larger inputs cost more.',
    },
    { kind: 'architecture', focus: 'all' },
    {
      kind: 'stats',
      items: [
        {
          label: 'Public key',
          value: '40 bytes',
          note: '20-byte P (PK.seed) plus 20-byte PK.root, the root everything hashes up to',
        },
        {
          label: 'Signature',
          value: '6,772 bytes',
          note: 'roughly 104× larger than a 65-byte secp256k1 signature',
        },
        {
          label: 'Gas to verify',
          value: '23,500',
          note: 'proposed natively in EIP-8141 PR #12932 (~80.9k warm in standalone Geas EVM assembly)',
        },
        {
          label: 'Keccak permutations to verify',
          value: '920',
          note: 'across 900 Keccak-256 calls, identical for every valid signature',
        },
        {
          label: 'Signatures per key',
          value: '130.7K / 34.0M',
          note: 'standard users vs automated users, tracked by the signer (not enforced onchain)',
        },
        {
          label: 'Secret key',
          value: '32 bytes',
          note: 'a single seed from which every secret and public key is derived',
        },
      ],
    },
    {
      kind: 'prose',
      text: `Verification gas is only part of the bill. Carrying 6,772 bytes of signature data onchain dominates transaction cost: a plain post-quantum ETH transfer takes ${formatNumberWithCommas(PQ_TRANSFER_GAS)} gas in total, of which ${formatNumberWithCommas(PQ_PROOF_FRAME_GAS)} gas pays for the proof frame at the calldata floor. See the [cost breakdown](/pqai/frame-transactions#gas) for the full math.`,
    },
    { kind: 'heading', text: 'Role in Ethereum' },
    {
      kind: 'prose',
      text: 'In a [frame transaction](/pqai/frame-transactions) under [EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) (combining the merged 40-byte `SHAKE256` signing hash with open [PR #12932](https://github.com/ethereum/EIPs/pull/12932) for 160-bit leanSPHINCS), an account places its 40-byte public key, 40 zero bytes standing for the canonical 40-byte `SHAKE256` signature hash, and 6,772-byte signature directly in a dedicated proof frame. The Ethereum client verifies the signature natively against the 40-byte public key and resolved 40-byte message without hashing the key or padding the message. The account’s smart-contract code then writes the 82-byte claim (`0x2828 || pk || 40 zero bytes`) into memory and checks via `HASCLAIM` that the trusted verifier proved it.',
    },
    {
      kind: 'prose',
      text: 'Crucially, leanSPHINCS is **stateless**: the signer never needs to remember which leaves it used between signatures. You can back up one 32-byte seed, restore it safely, or even sign from multiple devices at once, provided devices coordinate their total signing budget. By contrast, stateful hash-based schemes such as XMSS produce much smaller signatures, but they shatter if the signer ever accidentally reuses a one-time key, a notorious hazard whenever wallets sync across devices or restore from backups.',
    },
    {
      kind: 'prose',
      text: `On December 14, 2026, [PR #90](https://github.com/ethereum/lean-sphincs/pull/90) moved [ethereum/lean-sphincs](https://github.com/ethereum/lean-sphincs) from its earlier 144-bit draft to the 160-bit parameter set targeted for \`hegota-devnet-1\`. The repo is currently undergoing a formal audit and ships a [standalone Geas EVM assembly verifier](${EVM_VERIFIER.href}) alongside the [Lean specification](${SPEC_FILE.href}), taking ~80.9k warm gas on Prague (80,827 to 80,905 measured, 81,200 test cap) even without a precompile. Open EIP-8141 [PR #12932](https://github.com/ethereum/EIPs/pull/12932) updates \`LEANSPHINCS_VERIFIER\` to these 160-bit parameters at 23,500 gas. An open alternative, [EIP-8504](https://github.com/ethereum/EIPs/pull/12672), proposes carrying leanSPHINCS signatures alongside transactions and verifying them outside the EVM. EIP-8141 is scheduled for [Hegotá](/pqai/frame-transactions#timeline), tracked on the [PQAI tracker](/pqai).`,
    },
    { kind: 'heading', text: 'Formal proofs' },
    {
      kind: 'prose',
      text: `In [ethereum/lean-sphincs](https://github.com/ethereum/lean-sphincs), the [Lean 4 specification](${SPEC_FILE.href}) itself is authoritative, paired with machine-checked proofs in the random-permutation model, which models \`Keccak-f[1600]\` directly rather than as a black-box random oracle. Those proofs establish 159-bit single-user classical strong unforgeability (SUF-CMA) for up to 130,687 signing requests under the standard profile and 33,981,680 under the automated profile, direct multi-user classical security of 154 to 140 bits (standard) and 155 to 144 bits (automated) for up to $2^{10}$ to $2^{40}$ users, single-user and multi-user quantum random permutation model (QRPM) security, honest-signature correctness, and exact worst-case cost bounds. Level 7 unpacks every theorem, assumption, and open audit question in detail.`,
    },
    {
      kind: 'sources',
      sources: [
        eip8141('leanSPHINCS signatures', 'leansphincs-signatures'),
        eip8141('protocol verifiers', 'protocol-verifiers'),
        SPEC_FILE,
        EVM_VERIFIER,
        pr(12932),
        call('pqel', 1, '00:20:57'),
      ],
    },
  ],
  quiz: [
    {
      prompt:
        'Why is an Ethereum account that has already sent a transaction more exposed to a break in secp256k1 than a fresh address?',
      options: [
        {
          text: 'Sending a transaction weakens the Keccak-256 hash behind its address',
          why: 'Keccak-256 is unaffected by how many transactions an account sends. leanSPHINCS relies on Keccak staying one-way.',
        },
        {
          text: 'Only accounts with a non-zero nonce can be targeted by both curve and hash breaks',
          why: 'Breaking secp256k1 alone is enough to sign for any account whose public key is known, regardless of hash security.',
        },
        {
          text: 'Signing a transaction reveals the account’s public key onchain',
          correct: true,
          why: 'Before an account signs anything, its public key is hidden behind its address hash. Once a signature exposes the public key, any classical or quantum break of secp256k1 can recover the private key from it.',
        },
      ],
    },
    {
      prompt: 'How does a verifier check a leanSPHINCS signature?',
      options: [
        {
          text: 'It hashes the revealed values forward and checks that the result matches the public key',
          correct: true,
          why: 'Every verification step is a public Keccak-256 call. Within the key’s signature cap, only the holder of the secret seed can reveal intermediate inputs that hash forward to the public key.',
        },
        {
          text: 'It verifies an algebraic equation on an elliptic curve, just like secp256k1',
          why: 'leanSPHINCS uses no elliptic curves at all. Its sole cryptographic primitive is Keccak-f[1600].',
        },
        {
          text: 'It decrypts the signature using the public key and compares it against the message',
          why: 'Nothing is encrypted. Both signing and verifying rely exclusively on hashing.',
        },
      ],
    },
    {
      prompt:
        'Two devices restored from the same backup both sign messages with one leanSPHINCS key. Why is that safe?',
      options: [
        {
          text: 'Both devices synchronize a shared list of used keys through Ethereum',
          why: 'leanSPHINCS keeps no list at all. Stateful schemes like XMSS need that tracking, which is why restored backups are dangerous for them.',
        },
        {
          text: 'Signing is stateless: the message itself determines which values to reveal',
          correct: true,
          why: 'Each device needs only the 32-byte seed and profile. Together they still need to stay below the profile’s signing-request limit (130,687 standard or 33,981,680 automated), since nothing onchain counts signatures.',
        },
        {
          text: 'Each signature injects fresh randomness so two devices never collide',
          why: 'leanSPHINCS signing is completely deterministic, so both devices produce the exact same signature for the same message. Safety comes from letting the message, not a mutable counter, pick what to reveal.',
        },
      ],
    },
  ],
}
