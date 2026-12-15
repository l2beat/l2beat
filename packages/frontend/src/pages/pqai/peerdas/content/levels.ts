import { eip, pr } from '../../content/sources'
import { DOMAIN_PREFIXES } from '../math'
import type { Level } from './types'

const LEANVM_PR_1160 = {
  label: 'leanEthereum/leanVM#1160 (GF(2^192))',
  href: 'https://github.com/leanEthereum/leanVM/pull/1160',
}

const EIP_8479_DISCUSSION = {
  label: 'Ethereum Magicians discussion',
  href: 'https://ethereum-magicians.org/t/eip-8479-post-quantum-peerdas-and-variable-size-blobs/30167',
}

export const LEVELS: Level[] = [
  {
    id: 'level-1',
    title: 'Polynomials, erasure coding, and KZG',
    summary:
      'How Reed–Solomon erasure coding turns blobs into polynomials, the two jobs KZG does at once, and why plain Merkle trees leave an attack open.',
    blocks: [
      { kind: 'heading', text: 'Why blobs use polynomials in the first place' },
      {
        kind: 'prose',
        text: 'A blob posted to Ethereum contains **128 KiB** (`131,072 B`) of raw data. Rollup batches make up most blob traffic today, though any application can post blobs. Having every full node download every byte does not scale: Ethereum’s consensus gossip caps individual messages at **10 MiB**, and EIP-7934 caps RLP execution blocks at **8 MiB** to leave a 2 MiB beacon-block safety margin, because larger broadcasts slow propagation and cause reorgs. Meanwhile, blob schedules have already grown to **14 target / 21 max blobs** per 12-second slot in BPO2, or **1.75 / 2.625 MiB**, with higher targets planned. Peer Data Availability Sampling, or **PeerDAS**, breaks that single-node bandwidth ceiling: each node only downloads and stores a small slice of each blob, then samples a few random slices to be confident the full data is out there.',
      },
      {
        kind: 'prose',
        text: 'For sampling to work, you cannot just chop a 128 KiB file into pieces. If a malicious builder hid even a single piece, the blob would be permanently corrupted, and random sampling would almost never catch the one missing piece. So before splitting a blob, Ethereum doubles its size to **256 KiB** (`262,144 B`) using **Reed–Solomon erasure coding**, which guarantees that **any half of the pieces can mathematically reconstruct the entire blob**. Now, to hide data, a builder has to withhold *more than half* the pieces, which random sampling catches almost immediately.',
      },
      {
        kind: 'prose',
        text: '**Polynomials are how Reed–Solomon makes “any half recovers the whole” work.** Recall basic geometry: any **2 points** uniquely determine a straight line, which is a degree-1 polynomial. If your raw data is 2 numbers, you draw the unique line through them and evaluate that line at **4 points** instead of 2, so *any* 2 of those 4 points recover the line and the missing numbers. Reed–Solomon scales that exact idea up: interpret the **128 KiB** blob as $k$ numbers, fit the unique polynomial of **degree $< k$** through them, and evaluate it at **$2k$ points**, totaling **256 KiB**. Slice those 256 KiB into **128 cells of 2 KiB** (`2,048 B`). The first 64 cells (`0–63`) form the **systematic** half and hold the original 128 KiB unchanged, while the last 64 cells (`64–127`) form the **parity** half and hold the redundant evaluations. Any **64 of the 128 cells** recover the polynomial, and therefore all 128 cells.',
      },
      { kind: 'widget', widget: 'polyErasure' },
      { kind: 'heading', text: 'The two jobs KZG secretly does at once' },
      {
        kind: 'prose',
        text: 'When a node samples column `i`, it needs a short proof tying that 2 KiB cell to the blob’s onchain commitment. Today, Ethereum uses **KZG**, a cryptographic commitment built on elliptic-curve pairings (BLS12-381) and a trusted setup ceremony. Every blob gets a **48 B KZG commitment** and every 2 KiB cell gets a **48 B KZG proof**.',
      },
      {
        kind: 'prose',
        text: 'Crucially, KZG is a **polynomial commitment**: its elliptic-curve algebra ties the 48 B commitment directly to a polynomial of degree $< k$. Because of that, KZG silently performs **two jobs at once**:',
      },
      {
        kind: 'table',
        headers: ['Job', 'What it guarantees', 'Plain Merkle tree?'],
        rows: [
          [
            '**1. Position binding**',
            '“This 2 KiB cell really sits at column `i` of the blob committed to by this commitment.”',
            'Yes: a 224 B Merkle path against a 32 B root proves cell `i` is in the tree.',
          ],
          [
            '**2. Codeword binding**',
            '“All 128 cells actually lie on one degree `< k` polynomial, so any 64 cells really can reconstruct the rest.”',
            '**No:** a Merkle tree will happily hash 128 unrelated 2 KiB chunks of garbage.',
          ],
        ],
      },
      { kind: 'heading', text: 'Why a Merkle tree alone breaks PeerDAS' },
      {
        kind: 'prose',
        text: 'A large quantum computer running Shor’s algorithm breaks the elliptic-curve math behind KZG, letting an attacker forge commitments and proofs. The obvious post-quantum replacement is a **Keccak-256 Merkle tree** over the 128 cells, since hashes do not rely on elliptic curves or a trusted setup.',
      },
      {
        kind: 'prose',
        text: 'The catch is **Job 2**. Nothing stops a malicious builder from taking 128 random 2 KiB chunks that do *not* come from a degree-$< k$ polynomial and hashing them into a valid Merkle tree. Every node that samples columns verifies the Merkle paths and sees green, so the block is accepted as available. Yet when anyone later tries to reconstruct the blob from 64 cells, reconstruction is mathematically impossible.',
      },
      {
        kind: 'prose',
        text: '**EIP-8479 (Post-Quantum PeerDAS)** keeps PeerDAS’s 128-column sampling layout unchanged, replaces KZG with **Keccak-256 Merkle commitments** (Job 1), and restores Job 2 with a transparent, hash-based **STARK proof** called **LeanDA** that proves the committed cells actually form a valid Reed–Solomon codeword.',
      },
      {
        kind: 'stats',
        items: [
          {
            label: 'Raw blob',
            value: '128 KiB',
            note: '131,072 B of user data in cells 0–63, every bit usable',
          },
          {
            label: 'Extended blob',
            value: '256 KiB',
            note: '128 cells × 2 KiB, any 64 cells recover all 128',
          },
          {
            label: 'Cell proof',
            value: '224 B',
            note: '7 × 32 B Merkle path, vs 48 B KZG, ~11% of a 2 KiB cell',
          },
          {
            label: 'Commitment',
            value: '32 B',
            note: 'Keccak-256 Merkle root, down from 48 B KZG point',
          },
          {
            label: 'Versioned hash',
            value: '`0x02 || root[1:]`',
            note: '32 B ID returned by `BLOBHASH`, replacing `0x01` KZG',
          },
          {
            label: 'Max blobs / tx',
            value: '6',
            note: '768 KiB raw / 1.5 MiB extended, 131,072 blob gas each',
          },
        ],
      },
      { kind: 'widget', widget: 'fakeBlobAttack' },
      {
        kind: 'sources',
        sources: [
          pr(12604, 8479),
          eip(4844),
          eip(7594),
          eip(7892),
          eip(7934),
          EIP_8479_DISCUSSION,
        ],
      },
    ],
    quiz: [
      {
        prompt:
          'Why does PeerDAS encode a 128 KiB blob as evaluations of a polynomial before splitting it into 128 cells?',
        options: [
          {
            text: 'Because polynomials compress 128 KiB of data into fewer bytes.',
            why: 'Reed–Solomon actually doubles the blob from 128 KiB to 256 KiB to add redundancy, not compress it.',
          },
          {
            text: 'Because any k points uniquely determine a degree < k polynomial, so any 64 of the 128 cells can reconstruct the entire blob, forcing an attacker to hide over half the cells.',
            correct: true,
            why: 'Without erasure coding, hiding a single cell would break recovery while escaping random sampling.',
          },
          {
            text: 'Because Keccak-256 can only hash polynomial coefficients.',
            why: 'Keccak-256 hashes arbitrary byte strings. Polynomials exist for erasure coding and recovery.',
          },
        ],
      },
      {
        prompt:
          'Why can’t PeerDAS simply replace KZG commitments with Keccak-256 Merkle roots and stop there?',
        options: [
          {
            text: 'Because 224 B Merkle paths are too large to gossip on PeerDAS subnets.',
            why: '224 B is 4.67× larger than a 48 B KZG proof, but it is still only ~11% overhead on a 2 KiB cell. That is a bandwidth trade-off, not a soundness break.',
          },
          {
            text: 'Because a Merkle root only proves position binding, meaning each cell sits at its index, not that the 128 cells lie on a degree < k polynomial and can be reconstructed from any 64.',
            correct: true,
            why: 'Without proving codeword validity, a builder can commit to 128 random cells: PeerDAS sampling passes while 64-cell reconstruction fails.',
          },
          {
            text: 'Because Keccak-256 Merkle trees are broken by Shor’s algorithm.',
            why: 'Shor’s algorithm breaks elliptic curves and factoring, not unstructured hash functions like Keccak-256.',
          },
        ],
      },
    ],
  },
  {
    id: 'level-2',
    title: 'The 128-cell Merkle tree',
    summary:
      'Blob-local depth-7 Merkle paths, why leaf and node hashes use domain prefixes, and how systematic cells cut ZK rollup hashing in half.',
    blocks: [
      { kind: 'heading', text: 'One depth-7 Merkle tree per blob' },
      {
        kind: 'prose',
        text: 'To handle **Job 1**, proving that a 2 KiB cell belongs at column `i`, EIP-8479 builds a binary Keccak-256 Merkle tree over each extended blob’s 128 cells. Since $128 = 2^7$, the tree has depth `MERKLE_DEPTH = 7`, so authenticating any single cell takes **7 sibling hashes** (`7 × 32 B = 224 B`) plus the cell itself.',
      },
      {
        kind: 'prose',
        text: 'Crucially, each tree is **blob-local**, with one tree per blob rather than covering a whole block column across multiple blobs. That means anyone holding a blob, whether the original sender or a mempool peer, can compute its cells and 224 B authentication paths immediately, without waiting for a block builder to decide which other blobs share the block or in what order.',
      },
      { kind: 'heading', text: 'Domain separation and bit orientation' },
      {
        kind: 'prose',
        text: 'Leaves are hashed as `keccak256(0x17000000 || cell_i)` and internal parent nodes as `keccak256(0x18000000 || left || right)`. Why prepend distinct 4-byte prefixes? Without them, a 64-byte concatenation of two child hashes and a leaf payload would pass through the exact same hash function, opening second-preimage confusion between levels of the tree.',
      },
      {
        kind: 'prose',
        text: 'When a verifier walks a path from leaf level `0` up to level `6`, bit `j` of `column_index` in binary, read least-significant bit first, tells it whether its running hash goes on the **left** (`0`) or **right** (`1`) when hashing with sibling `j`. The final 32 B root is the `BlobCommitment`, and Ethereum’s `BLOBHASH` opcode returns a 32 B **versioned hash** formed by overwriting byte 0 with `0x02` to produce `0x02 || root[1:]`, keeping 248 bits of the root.',
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'The half-tree shortcut for ZK rollups',
        text: 'When a ZK rollup settles on Ethereum, its proof must prove **blob equivalence**: that it actually executed the exact bytes posted in the L1 blob, not some private substitute. Normally, verifying a 256 KiB Merkle tree inside a ZK circuit means hashing all 128 cells. Look at the top of the depth-7 tree: because cells `0..63` hold the raw 128 KiB blob unchanged, they form the entire **left depth-6 subtree** (`left_root`), while parity cells `64..127` form `right_root`, and `BlobCommitment = keccak256(0x18000000 || left_root || right_root)`. Since L1’s LeanDA STARK already proved the blob is a valid rate-1/2 codeword, `left_root` uniquely fixes `right_root`. A ZK rollup circuit therefore **never needs to compute Reed–Solomon encoding or hash the 64 parity cells**. It hashes only the 64 original cells, around 960 Keccak permutations instead of ~1,900, takes the 32 B `right_root` as an untrusted witness input, runs one final Keccak for `BlobCommitment`, and checks `0x02 || root[1:] == BLOBHASH(i)`.',
      },
      { kind: 'widget', widget: 'merklePath' },
      {
        kind: 'table',
        headers: ['Property', 'PeerDAS today (KZG)', 'EIP-8479 (PQ PeerDAS)'],
        rows: [
          [
            'Blob commitment',
            '48 B BLS12-381 G1 point',
            '32 B Keccak-256 Merkle root',
          ],
          [
            'Per-cell proof',
            '48 B KZG opening proof',
            '224 B Merkle path (`7 × 32 B`)',
          ],
          [
            'Trusted setup',
            'Required (KZG ceremony)',
            'None (transparent, hash-based)',
          ],
          [
            'Usable payload / 128 KiB blob',
            '~124–127 KiB: values must stay below BLS12-381’s prime modulus',
            'Full 128 KiB (`131,072 B`): every bit pattern is valid',
          ],
          [
            'Onchain 1-slice opening',
            '50,000 gas via EIP-4844 `0x0a` precompile, opening one 32 B slot',
            '~1,200 gas via 8 Solidity `keccak256` calls, opening a full 2 KiB cell',
          ],
        ],
      },
      { kind: 'sources', sources: [pr(12604, 8479)] },
    ],
    quiz: [
      {
        prompt:
          'Why does EIP-8479 build one Merkle tree per blob instead of one Merkle tree per PeerDAS block column?',
        options: [
          {
            text: 'Because per-column trees would be too deep to verify.',
            why: 'Depth only grows logarithmically. The real issue is when paths can be computed.',
          },
          {
            text: 'Because anyone holding a blob can compute and serve its cells and authentication paths before a builder finalizes the block’s other blobs or their order.',
            correct: true,
            why: 'Blob-local trees decouple cell authentication in the mempool and Sparse Blobpool from final block assembly.',
          },
          {
            text: 'Because Keccak-256 cannot hash across more than one blob at a time.',
            why: 'Keccak-256 handles arbitrary input lengths. Blob-local trees are a protocol-modularity choice.',
          },
        ],
      },
    ],
  },
  {
    id: 'level-3',
    title: 'Two random codeword checks',
    summary:
      'From 4 points on a straight line to folding 8,192 parity equations into one weighted sum over a binary field, and why two checks stop quantum grinding.',
    blocks: [
      { kind: 'heading', text: 'Start with 4 points on a straight line' },
      {
        kind: 'prose',
        text: 'Now for **Job 2**: how does the LeanDA STARK prove a 256 KiB blob is a genuine rate-1/2 Reed–Solomon codeword without doing a huge polynomial interpolation inside the proof? It uses an algebraic fingerprinting trick: **fold all the codeword’s parity equations into one weighted sum using a random challenge $z$.**',
      },
      {
        kind: 'prose',
        text: 'Go back to our miniature 2-number blob extended to 4 points $(v_0, v_1, v_2, v_3)$ at $x = 0, 1, 2, 3$. For all 4 points to lie on one **straight line** (degree $< 2$), the step between consecutive points must never change: jump 1 ($v_1 - v_0$) must equal jump 2 ($v_2 - v_1$), and jump 2 must equal jump 3 ($v_3 - v_2$). Moving everything to one side gives **two linear equations**:',
      },
      {
        kind: 'prose',
        text: '$$\\alpha_0 = v_0 - 2v_1 + v_2 = 0 \\qquad \\text{and} \\qquad \\alpha_1 = v_1 - 2v_2 + v_3 = 0$$',
      },
      {
        kind: 'prose',
        text: 'In general, a blob of $k$ numbers extended to $2k$ numbers must satisfy **$k$ such parity equations** ($\\alpha_0 = 0, \\dots, \\alpha_{k-1} = 0$). Checking all $8,192$ equations one by one inside a STARK would be slow. Instead, pick a random number $z$ and check **one** combined sum:',
      },
      {
        kind: 'prose',
        text: '$$f(z) = \\alpha_0 + \\alpha_1 z + \\alpha_2 z^2 + \\dots + \\alpha_{k-1} z^{k-1} = 0$$',
      },
      {
        kind: 'prose',
        text: 'Notice that when you plug our two equations into $f(z) = \\alpha_0 + \\alpha_1 z$ and group by $v_0, v_1, v_2, v_3$, you get $1\\cdot v_0 + (z-2)\\cdot v_1 + (1-2z)\\cdot v_2 + z\\cdot v_3$, which is **a single weighted sum (dot product)** of the blob’s values. You never have to compute the individual $\\alpha_r$ values at all.',
      },
      {
        kind: 'prose',
        text: 'Why can’t a cheater pass this check? If the blob is **honest**, every $\\alpha_r = 0$, so $f(z) = 0$ for **every** $z$, giving 100% completeness. If the blob is **fake**, at least one $\\alpha_r \\neq 0$, so $f(z)$ is a nonzero polynomial of degree at most $k - 1$. A basic fact of algebra is that a nonzero polynomial of degree $d$ can equal zero at **at most $d$ inputs**, just like a quadratic has at most 2 roots.',
      },
      {
        kind: 'prose',
        text: 'To stop the prover from simply picking one of those unlucky roots, EIP-8479 uses the **Fiat–Shamir heuristic**: the prover must **first** lock in the blob’s Merkle root, and **then** `keccak256` hashes that commitment to generate the random challenge $z$. Because the bad blob and its $\\le k - 1$ roots are frozen before $z$ exists, hitting a root by chance is practically impossible.',
      },
      { kind: 'heading', text: 'What are K and GF(2^128) in EIP-8479?' },
      {
        kind: 'prose',
        text: 'In cryptography, you cannot use ordinary infinite integers because numbers would explode in size. Instead, Reed–Solomon operates in a **finite field**: fixed-width numbers where $+, -, \\times, \\div$ always stay within a fixed bit width. Today’s KZG blobs use BLS12-381’s ~255-bit prime field, where any 32 B chunk larger than the prime modulus is invalid. That wastes ~1–4 KiB per blob and forces expensive big-integer arithmetic inside a STARK.',
      },
      {
        kind: 'prose',
        text: 'EIP-8479 switches to **binary fields**, which are native to XOR and cheap inside hash-based STARKs, using two nested fields:',
      },
      {
        kind: 'table',
        headers: ['Field', 'What it is in plain English', 'Role in EIP-8479'],
        rows: [
          [
            '**Base field `K`** (`GF(2^64)`)',
            'Ordinary **64-bit unsigned integers**, where `+` is bitwise `XOR` and `×` is binary polynomial multiplication wrapped mod `t^64 + t^4 + t^3 + t + 1`.',
            'Supplies the **16,384 x-coordinates** `K(0), K(1), …, K(16383)`, which are literally the integers `0..16,383` treated as 64-bit values in `K`.',
          ],
          [
            '**Symbol field `E`** (`GF(2^128)`, `FieldElement`)',
            'A **pair of 64-bit numbers from `K`** (`16 B`, 128 bits), reduced mod `Y^2 + tY + 1`. Every 16 B string is valid, with zero wasted bits.',
            'Holds the blob’s **8,192 raw symbols** (`128 KiB / 16 B`), extended to `16,384` symbols (`256 KiB`), and the **random challenges** `z` drawn from $2^{128}$ choices.',
          ],
        ],
      },
      {
        kind: 'prose',
        text: 'Because the x-coordinates `0..16,383` are closed under `XOR`, meaning XORing any two 14-bit numbers stays inside `0..16,383`, the single weight vector for challenge $z$ factors into a compact 13-step product that the STARK guest evaluates in microseconds per symbol:',
      },
      {
        kind: 'prose',
        text: '$$L_z(X) = \\prod_{j=0}^{12} \\left(1 + z^{2^j} \\widehat{V}_j(X)\\right)$$',
      },
      {
        kind: 'prose',
        text: 'Here each $\\widehat{V}_j(X)$ is a degree-$2^j$ polynomial over the XOR subspace computed in one recurrence step, so multiplying the 13 factors together automatically builds every power $z^0, z^1, \\dots, z^{8191}$ paired with its matching parity basis polynomial, with no 8,192-step loop required.',
      },
      {
        kind: 'heading',
        text: 'Why run TWO independent checks instead of one?',
      },
      {
        kind: 'prose',
        text: 'With $k = 8,192$ symbols and a random $z \\in \\mathrm{GF}(2^{128})$, a single check lets a fake blob sneak through with probability at most $\\frac{8,191}{2^{128}} < 2^{-115}$. A cheater can **grind**: tweak 1 byte of a fake blob to get a brand-new Merkle root and a fresh `keccak256` challenge $z$, repeating until they get lucky. Classically, $2^{115}$ tries is slightly below Ethereum’s 128-bit target. Worse, a quantum computer using **Grover’s search** gets a square-root speedup over random guessing, cutting $2^{115}$ down to $\\sqrt{2^{115}} = 2^{57.5}$ steps, which is completely breakable.',
      },
      {
        kind: 'prose',
        text: 'EIP-8479 fixes this by splitting the 32 B `keccak256` challenge seed into **two independent 16 B challenges $(z_0, z_1)$** and requiring **both** $f(z_0) = 0$ and $f(z_1) = 0$ separately, forbidding the guest from combining them:',
      },
      {
        kind: 'prose',
        text: '$$\\Pr_{z_0, z_1}[f(z_0) = 0 \\land f(z_1) = 0] \\le \\left(\\frac{8,191}{2^{128}}\\right)^2 < 2^{-230}$$',
      },
      {
        kind: 'prose',
        text: 'Even with Grover’s square-root speedup, $\\sqrt{2^{230}} = 2^{115}$ quantum steps is completely out of reach.',
      },
      { kind: 'widget', widget: 'rsPlayground' },
      {
        kind: 'callout',
        tone: 'warning',
        title:
          'Field alignment watch: GF(2^128) in EIP-8479 vs GF(2^192) in leanVM',
        text: 'EIP-8479 and the `leanPCS` draft both specify `GF(2^128)` (`K[Y]/(Y^2 + tY + 1)`) with two challenges. On December 13, 2026, `leanEthereum/leanVM#1160` switched `leanVM` and its `lean_da` crate to the 192-bit cubic extension `K[y]/(y^3 + y + 1)` with a **single** challenge, giving error `8,191 / 2^192 < 2^-179` so `leanPCS` can reach 160-bit security. Because both share the exact same 64-bit base field `K = GF(2^64)`, the 256 KiB extended blob bytes are identical, and only the guest’s membership-check field differs.',
      },
      { kind: 'sources', sources: [pr(12604, 8479), LEANVM_PR_1160] },
    ],
    quiz: [
      {
        prompt:
          'Why must the verifier derive `(z_0, z_1)` by hashing the batch’s committed Merkle roots instead of letting the prover choose them?',
        options: [
          {
            text: 'Because a prover who chooses `z` after building a fake blob can trivially pick one of the ≤ 8,191 roots where `f(z) = 0` and pass the check.',
            correct: true,
            why: 'Binding the blob into its Merkle root before `keccak256` picks `(z_0, z_1)` freezes `f(z)` first, forcing any cheater to rely on random luck (< 2^-230).',
          },
          {
            text: 'Because arbitrary 16 B strings might exceed the GF(2^128) modulus.',
            why: 'Binary fields have no invalid encodings: every 16-byte string is a valid element of GF(2^128).',
          },
          {
            text: 'To save 32 B of calldata in the block.',
            why: 'The challenges are tiny (32 B). Deriving them via Fiat–Shamir is purely for cryptographic soundness.',
          },
        ],
      },
      {
        prompt:
          'Why does EIP-8479 run two independent membership checks in GF(2^128) instead of one?',
        options: [
          {
            text: 'One check covers cells 0..63 and the second covers cells 64..127.',
            why: 'Each check takes an inner product across all 16,384 symbols (all 128 cells).',
          },
          {
            text: 'A single check leaves < 2^-115 cheating odds, which drops to ~57.5 bits against quantum Grover grinding, while two independent checks square the bound to < 2^-230.',
            correct: true,
            why: 'Requiring both checks independently pushes both classical and quantum grinding far out of reach.',
          },
        ],
      },
    ],
  },
  {
    id: 'level-4',
    title: 'LeanDA and block-level batching',
    summary:
      'How blob-carrying EIP-8141 frame transactions declare LEANDA_SCHEME dependencies that fold into one block-level EIP-8288 recursive STARK.',
    blocks: [
      {
        kind: 'heading',
        text: 'Why Ethereum aggregates STARKs at the block level',
      },
      {
        kind: 'prose',
        text: 'Hash-based STARK proofs are much larger and slower to verify individually than 48 B KZG proofs, so verifying a separate STARK for every blob transaction in a block would blow up block validation time. Instead, EIP-8479 plugs blobs into the same two-layer architecture Ethereum is building for post-quantum accounts: **[EIP-8141 frame transactions](/pqai/frame-transactions)** and **EIP-8288 block-level recursive aggregation**.',
      },
      {
        kind: 'prose',
        text: 'Three pieces work together from transaction creation to block validation:',
      },
      {
        kind: 'prose',
        text: '1. **Frame Transaction with `blob_commitments` and a dependency frame:** Instead of an EIP-4844 type-3 transaction, the sender submits an EIP-8141 frame transaction carrying up to 6 full 32 B `blob_commitments` (Merkle roots). It also includes an EIP-8288 **dependency frame**, a declaration saying *“this transaction is only valid if the block proves this external cryptographic claim.”* Each blob emits one dependency triple `(LEANDA_SCHEME = 0x12, root, vk_hash)`, where `vk_hash` is a 32 B fingerprint of the exact LeanDA verification program so a prover cannot substitute a fake program.\n2. **LeanDA Batch STARK (`run_guest`):** The **guest program** is the fixed computation proved inside the STARK. A proof producer can bundle extended blobs from **one or many transactions** into a single batch, summarized by one 32 B `blob_batch_commitment` over their roots and count. Inside the proof, `run_guest` recomputes every private 256 KiB blob’s Merkle root, verifies they match `blob_batch_commitment`, and runs both Reed–Solomon membership checks on every blob.\n3. **EIP-8288 Recursive Block Aggregate:** Rather than making every Ethereum node verify dozens of separate STARKs per block, the block builder runs a **recursive STARK**. That proof verifies all of the block’s LeanDA batch proofs alongside post-quantum account signatures like [leanSPHINCS](/pqai/leansphincs), producing **one** proof that every node checks once.',
      },
      { kind: 'widget', widget: 'batchInspector' },
      { kind: 'heading', text: 'Domain-separation prefixes' },
      {
        kind: 'prose',
        text: 'Every Keccak-256 hash in LeanDA prepends a unique 4-byte prefix so hashes from one step, such as challenge derivation, can never collide with or be replayed as hashes from another, such as Merkle nodes or batch commitments:',
      },
      {
        kind: 'table',
        headers: ['Constant', 'Hex prefix', 'What it separates'],
        rows: DOMAIN_PREFIXES.map((d) => [
          `\`${d.name}\``,
          `\`${d.hex}\``,
          d.purpose,
        ]),
      },
      {
        kind: 'sources',
        sources: [pr(12604, 8479), eip(8141), eip(8288)],
      },
    ],
    quiz: [
      {
        prompt:
          'If two transactions in the same block reference the exact same 32 B blob commitment, what happens to proof verification and blob gas?',
        options: [
          {
            text: 'Both transactions pay full blob gas, while one verified LeanDA claim and one consensus-layer bid entry can satisfy both references.',
            correct: true,
            why: 'EIP-8479 deduplicates dependencies and consensus-layer commitments while keeping per-transaction blob-gas accounting, so `header.blob_gas_used` can exceed `len(bid.blob_commitments) * GAS_PER_BLOB`.',
          },
          {
            text: 'The second transaction is invalid because blob commitments must be unique across transactions.',
            why: 'Commitments must be distinct inside the block’s CL bid list, but EIP-8479 explicitly allows multiple transactions to reference the same root.',
          },
        ],
      },
    ],
  },
  {
    id: 'level-5',
    title: 'Sparse Blobpool and CL sidecars',
    summary:
      'How blobs move through the mempool without flooding nodes, why 224 B Merkle paths drop to 0 B at 64+ cells, and what changes on the Consensus Layer.',
    blocks: [
      {
        kind: 'heading',
        text: 'Sparse Blobpool (`eth/76`) and the 64-cell cliff',
      },
      {
        kind: 'prose',
        text: 'Today, every Ethereum execution node participating in the public mempool downloads the full blob payload of every pending blob transaction, which becomes a major bandwidth bottleneck as blob counts rise. **Sparse Blobpool** (EIP-8070 and EIP-8408) brings PeerDAS’s column-splitting into the mempool too: nodes only download the columns they custody instead of full blobs.',
      },
      {
        kind: 'prose',
        text: 'EIP-8479 updates Sparse Blobpool to wire protocol **`eth/76`**: signed blob-carrying frame transactions no longer travel with full blobs in `Transactions` or `PooledTransactions`. Instead, they propagate inside **`ProofWrappers`** alongside their EIP-8288 dependency proofs, and peers fetch only their custody columns on demand via `GetCells`, `Cells`, or `GetCellsIndexed`.',
      },
      {
        kind: 'prose',
        text: 'Because 224 B Merkle paths are **4.67× larger** than 48 B KZG proofs, EIP-8479 introduces a clever bandwidth optimization when serving cells:',
      },
      {
        kind: 'prose',
        text: '- **Fewer than 64 cells returned (`< 64`):** The receiver does not have enough cells to reconstruct the blob, so every 2 KiB cell carries its 224 B Merkle path to allow immediate per-cell verification.\n- **64 or more cells returned (`>= 64`):** `authentication_paths` **MUST be empty (`0 B`)**. Because 64 cells suffice to Reed–Solomon reconstruct all 256 KiB of the extended blob, the receiver reconstructs all 128 cells and recomputes the 32 B Merkle root directly, making reconstructable fetches **smaller than KZG**.',
      },
      { kind: 'widget', widget: 'bandwidthCliff' },
      {
        kind: 'heading',
        text: 'Consensus Layer changes (ePBS & PeerDAS sidecars)',
      },
      {
        kind: 'prose',
        text: 'On the Consensus Layer, EIP-8479 builds on **ePBS**, Enshrined Proposer-Builder Separation from EIP-7732, scheduled for Gloas/Heze. Under ePBS, the block builder commits to the block’s blobs inside a signed **`ExecutionPayloadBid`** and distributes 128 **`DataColumnSidecar`** messages, one per PeerDAS column. Each sidecar bundles column `i`’s 2 KiB cell and proof for every blob in the block, alongside **`PartialDataColumnSidecar`** deltas under EIP-8136.',
      },
      {
        kind: 'prose',
        text: 'EIP-8479 swaps `blob_kzg_commitments` in `ExecutionPayloadBid` for 32 B `blob_commitments`, and replaces 48 B `kzg_proofs` in both sidecar types with 224 B `authentication_paths`. Path omission does **not** apply to CL column sidecars, because each column sidecar contains only 1 cell per blob. Column custody counts, subnet mappings, and sampling parameters stay unchanged.',
      },
      {
        kind: 'sources',
        sources: [
          pr(12604, 8479),
          eip(7732),
          eip(8070),
          eip(8136),
          eip(8408),
          eip(8512),
        ],
      },
    ],
    quiz: [
      {
        prompt:
          'Why does a consensus-layer `DataColumnSidecar` still require 224 B Merkle paths even when every blob in the block is present in the sidecar?',
        options: [
          {
            text: 'Because a column sidecar contains only 1 cell from each blob rather than ≥ 64 cells of any single blob, the receiver cannot reconstruct a blob to recompute its Merkle root.',
            correct: true,
            why: 'Path omission requires ≥ 64 cells of the same blob, while a single PeerDAS column holds only 1 cell per blob.',
          },
          {
            text: 'Because consensus clients do not implement Keccak-256.',
            why: 'CL clients use Keccak-256 to verify the Merkle authentication paths themselves.',
          },
        ],
      },
    ],
  },
  {
    id: 'level-6',
    title: 'Rollup impact and open questions',
    summary:
      'How rollups bind L1 blobs to L2 state today, ETHBEAT’s census of 46 projects calling the 0x0a KZG precompile on immutable contracts, and open issues in PR #12604.',
    blocks: [
      {
        kind: 'heading',
        text: 'How rollups actually connect L1 blobs to L2 state',
      },
      {
        kind: 'prose',
        text: 'Posting bytes inside an Ethereum blob only makes them available on the Consensus Layer. **EVM smart contracts can never read blob bytes directly**, only each blob’s 32 B versioned hash via `BLOBHASH`. Yet a rollup’s L1 contracts still need to bind L2 state transitions or fraud-proof disputes to the exact data inside those blobs.',
      },
      {
        kind: 'prose',
        text: 'Today, Ethereum rollups solve that in two ways. Either their L1 contract calls Ethereum’s **`0x0a` KZG Point Evaluation precompile**, paying 50,000 gas to verify a 32 B slice or random polynomial evaluation against a `0x01` KZG versioned hash, or their L1 contract simply stores `BLOBHASH` and their offchain **zkVM prover** proves the blob commitment inside the validity proof itself.',
      },
      { kind: 'heading', text: 'What ETHBEAT’s project & contract data shows' },
      {
        kind: 'prose',
        text: 'Across **87 active** scaling projects tracked on ETHBEAT, excluding archived and upcoming entries, **43** use Ethereum as their primary DA layer. Of those 43, 36 post compressed transaction data and 7 post state diffs, including 3 Stage 2 and 6 Stage 1 rollups. Another **6 hybrid** alt-DA chains still post fallback or proposal blobs to Ethereum, alongside **35 active sovereign or unlisted** blob posters such as unlisted OP Stack, Orbit, and ZKsync OS chains plus apps like Aligned, Octant, and BlobKit.',
      },
      {
        kind: 'prose',
        text: 'Bytecode and ABI discovery across all 344 tracked projects finds **46 deployed projects calling `0x0a`** (`kzgPointEvaluation`). Nearly all of those contracts are **immutable**: they cannot be upgraded in place and require deploying a new contract through governance or Security Council timelocks. Real-world blob consumption splits into five patterns:',
      },
      {
        kind: 'table',
        minWidth: 'min-w-[640px]',
        headers: [
          'L2 DA pattern',
          'Examples (ETHBEAT)',
          'Today’s L1 path',
          'Impact of EIP-8479',
        ],
        rows: [
          [
            '**1. EOA inbox + fault-proof oracle**',
            'OP Stack: 26 chains including Base, Optimism, Unichain, Ink, World Chain, plus Metis',
            'Type-3 `transfer` to an EOA `BatchInbox` with no L1 EVM code. Immutable `PreimageOracle` calls `0x0a` only during disputes.',
            '**Cheaper on L1:** replace `0x0a` (50k gas) with 8 Solidity `keccak256`s (~1.2k gas) per 2 KiB cell. Requires deploying a new oracle and supporting both `0x01` and `0x02` across 7-day dispute windows.',
          ],
          [
            '**2. Contract inbox + fraud-proof prover**',
            'Arbitrum One, Nova, Robinhood, Orbit L3s (9 chains)',
            '`SequencerInbox` reads `BLOBHASH` via `reader4844`. Immutable `OneStepProverHostIo` calls `0x0a` during interactive challenges.',
            '**Cheaper on L1:** same 8-Keccak cell opening. Requires a governance upgrade of the prover and dual-path transition across 7-day challenges.',
          ],
          [
            '**3. ZK rollups calling `0x0a` every batch**',
            'Starknet, Paradex, Linea, ZK Stack (ZKsync, Abstract, Lens), **Aztec v6 (Stage 2)**, Lighter',
            'Circuit evaluates the blob polynomial at a random challenge `z`, and L1 verifies via `0x0a` to avoid hashing 128 KiB of Keccak inside a non-Keccak circuit.',
            '**Hardest migration:** `0x0a` cannot open `0x02` Merkle blobs. Must prove 64-leaf Keccak in-circuit, adopt a Keccak-capable zkVM, or use a `leanPCS` equivalence bridge.',
          ],
          [
            '**4. `BLOBHASH` + in-zkVM proving**',
            'Scroll (OpenVM), Taiko (SP1/RISC0/SGX), Fluent (SP1), ZKsync OS (Airbender), Mantle (OP Succinct)',
            'L1 only pins `BLOBHASH`, or uses an EOA inbox for Mantle, and the zkVM verifies KZG + SHA-256 inside the validity proof.',
            '**Major win:** swapping BLS12-381 KZG for 64-leaf Keccak via the Level 2 half-tree trick is far faster in zkVMs. Note: Taiko also lets end users post forced-inclusion blobs directly.',
          ],
          [
            '**5. Non-DA proposal blobs**',
            'Kailua (BOB, MegaETH, Ronin)',
            'Posts intermediate L2 output-root proposals in Ethereum blobs, even on EigenDA chains, and calls `0x0a` in disputes.',
            '**Immutable:** must redeploy `KailuaGame` to verify 2 KiB Merkle paths instead of KZG proofs.',
          ],
        ],
      },
      {
        kind: 'callout',
        tone: 'accent',
        title: 'Two things rollups don’t lose',
        text: 'First, keeping `GAS_PER_BLOB = 131,072` and EIP-4844/7918 `BLOBBASEFEE` (`0x4a`) accounting unchanged means L2 DA fee oracles like `L1Block`, `GasPriceOracle`, and Aztec’s `getBlobBaseFee` keep working without fee-market rewrites. Second, dropping BLS12-381’s prime modulus unlocks the full **128 KiB** (`131,072 B`) per blob, though every rollup’s derivation decoder still needs a fork upgrade.',
      },
      { kind: 'heading', text: 'Open questions & draft gaps in PR #12604' },
      {
        kind: 'table',
        minWidth: 'min-w-[600px]',
        headers: ['Area', 'Severity', 'What still needs to be resolved'],
        rows: [
          [
            '**Free, unproven CL blobs**',
            'Critical',
            'EL only checks that every transaction’s blob commitments appear in the CL bid (`validate_blob_commitment_coverage`), not the reverse, and never checks uniqueness. A builder can stuff extra commitments into `bid.blob_commitments` with zero blob gas burned and no LeanDA STARK check. Fix: require exact set equality plus distinct roots.',
          ],
          [
            '**EIP-8288 batch-to-dependency wiring**',
            'Major',
            'EIP-8288 currently hashes dependencies without their `scheme` tag (`get_deps_hash`), assumes 1 witness per dependency, and defines no gas constant or Mode 0/1 wrapper rules for many-blob LeanDA batch proofs.',
          ],
          [
            '**Cross-EIP container drift (EIP-8141 & EIP-7688)**',
            'Major',
            '`FrameTransaction` still lists a removed `signatures` field and omits `nonce_keys`. `ExecutionPayloadBid` overwrites field slot 10 in-place instead of marking slot 10 inactive and appending `blob_commitments` as required by EIP-7688 `ProgressiveContainer`.',
          ],
          [
            '**Public-input binding & systematic layout**',
            'Major',
            '`run_guest` takes a 64 B `PublicInput` without hashing `LEANDA_PUBLIC_INPUT_V1` while `verify_leanda_batch` passes a 32 B digest. Making systematic cells `0..63` normative locks in the Level 2 half-tree speedup for ZK rollups.',
          ],
          [
            '**Fork transition for `0x0a` & `eth/76` announcements**',
            'L2 readiness',
            'Confirm `0x0a` stays active post-fork so 7-day disputes over pre-fork `0x01` blobs still resolve, and specify how `NewPooledTransactionHashes` announces `cell_mask` for blob-carrying frame transactions.',
          ],
        ],
      },
      {
        kind: 'sources',
        sources: [pr(12604, 8479), eip(7688), eip(8141), eip(8288), eip(8070)],
      },
    ],
  },
]
