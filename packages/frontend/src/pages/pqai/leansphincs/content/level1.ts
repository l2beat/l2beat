import { eip8141 } from '../../content/eip8141'
import { call, pr } from '../../content/sources'
import { getCostsSnapshot } from '../../costs/getCosts'
import { formatCount } from '../../format'
import { SPEC_README } from './sources'
import type { Level } from './types'

const TRANSFER = getCostsSnapshot().pqTransfer

export const LEVEL_1: Level = {
  id: 'level-1',
  title: 'What leanSPHINCS is',
  summary:
    'Why Ethereum needs a hash-based signature, the core idea behind it, and its headline numbers.',
  blocks: [
    {
      kind: 'heading',
      text: 'Why today’s accounts are moving off elliptic curves',
    },
    {
      kind: 'prose',
      text: 'Today, every Ethereum EOA is controlled by a `secp256k1` elliptic-curve key pair. Your Ethereum address is the last 20 bytes of the Keccak-256 hash of your public key, so an address by itself keeps the public key hidden.',
    },
    {
      kind: 'prose',
      text: 'That changes the moment your account signs anything. In Ethereum, transactions do not even include an explicit sender field: nodes mathematically recover the public key from the signature and message, then hash that key to find out who sent the transaction. Once an account has signed even a single transaction (or an offchain permit submitted onchain), its public key is permanently public.',
    },
    {
      kind: 'prose',
      text: 'Elliptic curves and pairings are compact because they rely on rich algebraic structure, and that structure is also an attack surface. Any breakthrough against the elliptic-curve discrete logarithm problem, whether from classical and AI-accelerated cryptanalysis or from a large quantum computer running Shor’s algorithm, would let an attacker compute the private key from an exposed public key and sign arbitrary transactions. The December 6, 2026 Ethereum Foundation advisory declaring the BN254 pairing curve insecure even classically underlined that algebraic margins can erode well before large quantum hardware arrives.',
    },
    { kind: 'heading', text: 'Shrinking assumptions down to a hash' },
    {
      kind: 'prose',
      text: 'leanSPHINCS drops elliptic curves and algebraic hardness assumptions altogether. It is a tailored variant of SPHINCS+ (the stateless, hash-based signature scheme NIST standardized as SLH-DSA in FIPS 205), built exclusively on Keccak-256, the hash function Ethereum already uses everywhere.',
    },
    {
      kind: 'prose',
      text: 'Its security rests only on the one-wayness of an unstructured hash function, which hedges against both classical mathematical shortcuts and quantum computers at once. Against a hash function, the best known quantum attack is Grover’s algorithm, which offers only a square-root speedup rather than an exponential break. leanSPHINCS truncates its internal hashes to 16 bytes (128 bits), so reversing a single hash would take roughly $2^{128}$ classical steps or $2^{64}$ quantum steps, matching NIST’s smallest SLH-DSA security tier. The main trade-off is size: a leanSPHINCS signature is 7,740 bytes, compared to 65 bytes for `secp256k1`.',
    },
    { kind: 'heading', text: 'The core idea: hashing only goes forward' },
    {
      kind: 'prose',
      text: 'Every piece of leanSPHINCS grows out of a single asymmetry: hashing forward with Keccak is fast, while running Keccak backward from output to input is infeasible.',
    },
    {
      kind: 'prose',
      text: 'To build a public key, the signer starts from secret random values and hashes them forward, through chains and trees, until everything compresses into a single 32-byte public key. To sign a message, the signer reveals a specific subset of the intermediate values it hashed along the way, chosen by the message itself. The verifier takes those revealed values, hashes them forward along the remaining steps, and checks whether the result lands on the public key. Forging a signature on a different message would require revealing secret inputs the signer never disclosed, which means walking Keccak backward.',
    },
    {
      kind: 'prose',
      text: 'Throughout this guide, we measure computational work in **Keccak permutations**, the core mixing step Keccak runs once for every 136 bytes of input (so any input up to 135 bytes costs 1 permutation, and larger inputs cost more).',
    },
    { kind: 'architecture', focus: 'all' },
    {
      kind: 'stats',
      items: [
        {
          label: 'Public key',
          value: '32 bytes',
          note: '16-byte PK.seed plus 16-byte PK.root, the root everything hashes up to',
        },
        {
          label: 'Signature',
          value: '7,740 bytes',
          note: 'roughly 119× larger than a 65-byte secp256k1 signature',
        },
        {
          label: 'Gas to verify',
          value: '13,200',
          note: 'natively in a frame transaction, compared to 3,000 for secp256k1',
        },
        {
          label: 'Keccak permutations to verify',
          value: '515',
          note: 'identical for every valid signature',
        },
        {
          label: 'Signatures per key',
          value: '$2^{30}$',
          note: '1,073,741,824 max. Not enforced onchain, so the signer must count',
        },
        {
          label: 'Secret key',
          value: '32 bytes',
          note: 'a single seed from which every secret is derived',
        },
      ],
    },
    {
      kind: 'prose',
      text: `Verification gas is only part of the bill. Carrying the frozen 5,646-byte signature onchain dominates transaction cost: a plain post-quantum ETH transfer takes ${formatCount(TRANSFER.total)} gas in total, of which ${formatCount(TRANSFER.signatureGas)} gas pays for the proof frame at the floor. See the [cost breakdown](/pqai#costs) for the full math.`,
    },
    { kind: 'heading', text: 'Where it fits in Ethereum' },
    {
      kind: 'prose',
      text: 'In a [frame transaction](/pqai/frame-transactions) (EIP-8141), an account places its leanSPHINCS signature in a dedicated proof frame. The Ethereum client verifies the signature natively against the 32-byte public key named in the frame, and the account’s smart-contract code simply checks that the verified key matches the one it stores.',
    },
    {
      kind: 'prose',
      text: 'Crucially, leanSPHINCS is **stateless**: the signer never needs to remember anything between signatures beyond its 32-byte secret seed. You can back up one seed, restore it safely, or even sign from multiple devices at once. By contrast, stateful hash-based schemes such as XMSS produce much smaller signatures, but they shatter if the signer ever accidentally reuses a one-time key, a notorious hazard whenever wallets sync across devices or restore from backups.',
    },
    {
      kind: 'prose',
      text: 'EIP-8141 itself does not spell out leanSPHINCS’s math. On December 11, [PR #12912](https://github.com/ethereum/EIPs/pull/12912) merged into EIP-8141 to freeze `LEANSPHINCS_VERIFIER` on [ethereum/lean-sphincs](https://github.com/ethereum/lean-sphincs/tree/ed97c8c), which uses 5,646-byte signatures, 36-byte public keys, 21,200 verification gas, 143-bit single-user and 143 minus k bit multi-user security proved in Lean 4, and key limits of 340,000 standard or 32,610,000 automated signatures. This interactive walkthrough and in-browser signer still demonstrate the earlier 7,740-byte `leanVM` parameter set (`n=16`, 13,200 gas), which uses the same FORS, hypertree, and WOTS+C construction. An open alternative, [EIP-8504](https://github.com/ethereum/EIPs/pull/12672), proposes carrying leanSPHINCS signatures alongside transactions and verifying them outside the EVM. EIP-8141 is scheduled for Hegotá, whose final execution-layer scope core developers plan to ratify on December 17, 2026.',
    },
    { kind: 'heading', text: 'What is formally proved' },
    {
      kind: 'prose',
      text: 'Alongside the Rust crate, leanVM ships machine-checked Lean 4 security proofs in the random-permutation model (modeling Keccak’s permutation directly rather than as a black-box random oracle). Those proofs establish that an adversary making up to $q$ permutation calls itself and requesting signatures on up to 1,182,000,000 chosen messages (above the $2^{30}$ operational cap) can forge a new signature with probability at most $(q + 2^{19}) / 2^{127}$. For example, an attacker making $2^{80}$ permutation calls succeeds with probability at most ~$2^{-47}$. This bound covers a single key and is classical rather than quantum. Level 7 unpacks every assumption and remaining gap in detail.',
    },
    {
      kind: 'sources',
      sources: [
        eip8141('leanSPHINCS signatures', 'leansphincs-signatures'),
        eip8141('protocol verifiers', 'protocol-verifiers'),
        SPEC_README,
        pr(12826),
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
          why: 'Every verification step is a public Keccak call. Only the holder of the secret seed could have revealed intermediate inputs that hash forward to the public key.',
        },
        {
          text: 'It verifies an algebraic equation on an elliptic curve, just like secp256k1',
          why: 'leanSPHINCS uses no elliptic curves at all. Its sole cryptographic primitive is Keccak-256.',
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
          why: 'Each device needs only the 32-byte seed. Together they still need to stay below $2^{30}$ distinct messages, since nothing in the protocol enforces that cap.',
        },
        {
          text: 'Each signature injects fresh randomness so two devices never collide',
          why: 'leanSPHINCS signing is completely deterministic, so both devices produce the exact same signature for the same message. Safety comes from letting the message, not a counter of past signatures, pick what to reveal.',
        },
      ],
    },
  ],
}
