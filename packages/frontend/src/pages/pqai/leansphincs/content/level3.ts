import {
  AUTOMATED_KEYGEN_PERMUTATIONS,
  FLAT_TREE_KEYGEN_PERMUTATIONS,
  KEYGEN_PERMUTATIONS,
  laptopTime,
} from '../crypto/cost'
import { COST_MODEL, HYPERTREE_PRUNING, SPEC_FILE } from './sources'
import type { Level } from './types'

export const LEVEL_3: Level = {
  id: 'level-3',
  title: 'Trees of one-time keys',
  summary:
    'How one 20-byte root commits to $2^{30}$ one-time keys across three stacked layers, and how top-tree pruning keeps key generation fast.',
  blocks: [
    { kind: 'architecture', focus: 'hypertree' },
    { kind: 'heading', text: 'Merkle trees' },
    {
      kind: 'prose',
      text: 'A single WOTS+C key can safely sign only one value. To let one tiny public key cover over a billion one-time keys, leanSPHINCS organizes them into **Merkle trees**. Each leaf is the hash of one WOTS+C key’s 40 chain ends. Pairs of leaves hash together into parent nodes, and pairs of parents hash upward until everything collapses into a single 20-byte root.',
    },
    {
      kind: 'prose',
      text: 'When signing with a particular leaf, the signer attaches the one-time signature plus that leaf’s **authentication path**, which is one sibling hash at every level from the bottom up. The verifier recovers the leaf from the one-time signature, hashes it with each sibling in turn to climb the tree, and checks whether it arrives at the expected root. Click any leaf below to see which siblings a signature needs:',
    },
    { kind: 'widget', widget: 'merklePath' },
    { kind: 'heading', text: 'Three layers and pruning' },
    {
      kind: 'prose',
      text: `leanSPHINCS puts **$2^{30}$ one-time keys** at the bottom, over 1.07 billion. In a single flat Merkle tree of height 30, every bottom leaf is **hashed** into \`PK.root\`. Because a hash depends on all of its inputs, generating your public key would force you to compute all 1.07 billion bottom leaves up front. That takes roughly 659 billion Keccak permutations: about ${laptopTime(FLAT_TREE_KEYGEN_PERMUTATIONS)} of hashing on one laptop core, at the 5 million short Keccak-256 calls a second we measured with OpenSSL on an Apple M4 Pro, and far longer on a hardware wallet.`,
    },
    {
      kind: 'prose',
      text: 'To avoid building 1.07 billion leaves at key generation, leanSPHINCS splits the 30 levels into a **hypertree** of three stacked layers linked by **signatures** instead of hashes. `PK.root` only hashes the leaves of the **top tree**, so no middle or bottom tree affects `PK.root` and none of them are computed at key generation. Instead, whenever you sign a message, you build only the one middle tree and one bottom tree on that message’s path on the fly, and have the upper keys sign their roots:',
    },
    {
      kind: 'prose',
      text: [
        '- **Top layer (height 20):** 1 tree of up to $2^{20}$ (1,048,576) one-time keys. Its root is `PK.root`, the second half of your public key. Each top key signs the root of one middle tree at signing time.',
        '- **Middle layer (height 5):** $2^{20}$ trees of just 32 one-time keys each. Built on demand when signing, each middle key signs the root of one bottom tree.',
        '- **Bottom layer (height 5):** $2^{25}$ (33,554,432) trees of 32 one-time keys each, giving $2^{30}$ bottom keys in total.',
      ].join('\n'),
    },
    {
      kind: 'prose',
      text: `The trade-off is signature size and verification work: bridging the three layers requires two extra WOTS+C signatures, adding 1,608 bytes. In exchange, key generation never touches the 1.07 billion bottom keys, and rebuilding the two 32-leaf lower trees during signing takes just 39,294 permutations. Still, building all 1,048,576 leaves of the height-20 top tree up front takes 643.8 million permutations and 41.9 MB of cached tree nodes. That is about ${laptopTime(AUTOMATED_KEYGEN_PERMUTATIONS)} of hashing on the same laptop core, but the chip in a hardware wallet is far slower. That leaves one question: how does a normal user generate a key without paying that cost?`,
    },
    {
      kind: 'prose',
      text: `The answer is [**hypertree pruning**](${HYPERTREE_PRUNING.href}), a technique introduced by cryptographer [Conduition](https://conduition.io). The verifier always verifies a height-20 top path and never even knows whether the signer built the full top tree. At key generation, the signer chooses one of two profiles:`,
    },
    {
      kind: 'prose',
      text: [
        `- **Standard profile ($b = 10$):** builds only the first $2^{10} = 1{,}024$ leaves of the top tree. That takes 628,748 permutations, about ${laptopTime(KEYGEN_PERMUTATIONS)} of hashing on the same laptop core, and keeps 41,140 bytes of tree nodes. Climbing the remaining 10 levels up to \`PK.root\` still needs 10 sibling hashes, which would normally be the roots of the 10 huge unbuilt subtrees on the right. Because the signer never uses any leaf in those skipped subtrees, it plugs in 10 random-looking stand-in (**surrogate**) hashes derived from its secret seed with SHAKE256. Forging a subtree beneath a surrogate would require finding two child nodes whose truncated Keccak-256 tree hash matches that existing 20-byte value, which is infeasible.`,
        '- **Automated profile ($b = 20$):** builds all $2^{20} = 1{,}048{,}576$ top leaves up front, spending 643.8 million permutations and keeping 41.9 MB of cached tree nodes. It is designed for high-volume keys on servers or laptops such as paymasters and supports 260× more signatures.',
      ].join('\n'),
    },
    { kind: 'widget', widget: 'hypertreePruning' },
    { kind: 'heading', text: 'Picking a leaf' },
    {
      kind: 'prose',
      text: 'Because leanSPHINCS is stateless, the signer does not keep a counter of used leaves. Instead, it hashes the message together with a per-signature randomizer `R` into a pseudorandom 32-byte **digest** and reads 30 bits of that digest as `idx`. For an automated key, all 1,048,576 top leaves exist, so the first `R` always lands on a valid leaf. For a standard key, only the first 1,024 top leaves exist, a 1-in-1,024 slice, so the signer increments `R` and re-hashes about 1,024 times on average until the top 10 bits of `idx` are zero and the digest lands inside the kept subtree. This randomizer search only picks the path `idx`: once the path is chosen, both profiles still run the separate WOTS+C counter `c` search from Level 2 at each of the three layers to hit a digit sum of 375.',
    },
    {
      kind: 'prose',
      text: 'Reading that 30-bit `idx` from left to right splits directly into the three layers: the top 20 bits name the leaf in the top tree, the next 5 bits name the leaf in the middle tree, and the final 5 bits name the leaf in the bottom tree. The bits *above* a layer’s leaf tell you which tree you are in, so the top 20 bits select the middle tree and the top 25 bits select the bottom tree.',
    },
    { kind: 'widget', widget: 'hypertreeIndex' },
    { kind: 'heading', text: 'Reusing upper keys' },
    {
      kind: 'prose',
      text: 'Every message whose index begins with the same 20 bits routes through the exact same top-layer one-time key. That sounds like it violates Level 2’s rule, until you look at *what* each key signs. A top key only ever signs the root of its one middle tree, a middle key only ever signs the root of its one bottom tree, and a bottom key only ever signs the fixed public key of the **FORS** instance sitting beneath it. Unlike a one-time key, a FORS instance is built to sign a *few* distinct messages safely, which we unpack in Level 4.',
    },
    {
      kind: 'prose',
      text: 'Those roots never change, and the counter search is deterministic, always picking the smallest valid counter. So no matter how many messages pass through the same upper key, it produces the exact same signature and reveals the exact same chain positions every single time.',
    },
    { kind: 'heading', text: 'Bottom-leaf collisions' },
    {
      kind: 'prose',
      text: 'Because `idx` is chosen pseudorandomly from the digest rather than sequentially, two signatures can still land on the exact same bottom leaf. Even under the standard profile’s 130,687-signature cap across $2^{20} = 1{,}048{,}576$ reachable bottom leaves, the birthday paradox guarantees many bottom leaves will get picked multiple times. A one-time WOTS+C key cannot survive signing two different messages, so whatever sits beneath each bottom leaf must safely sign *a few* distinct messages. That component is **FORS**, the subject of Level 4.',
    },
    {
      kind: 'sources',
      sources: [SPEC_FILE, COST_MODEL, HYPERTREE_PRUNING],
    },
  ],
  quiz: [
    {
      prompt:
        'A lower Merkle tree in leanSPHINCS has height 5 (32 leaves). How many sibling hashes does one leaf’s authentication path carry?',
      options: [
        {
          text: '1',
          why: 'One sibling only climbs one level. A 32-leaf tree has 5 levels above its leaves.',
        },
        {
          text: '5',
          correct: true,
          why: 'Since $2^5 = 32$, the path carries one 20-byte sibling hash per level: 5 siblings, or 100 bytes.',
        },
        {
          text: '16',
          why: 'That is half the leaves. Because the verifier hashes its own way up, it only needs the single missing sibling at each level.',
        },
        {
          text: '31',
          why: 'That is every internal node in the whole tree. A Merkle path needs just one sibling per level.',
        },
      ],
    },
    {
      prompt:
        'How does a standard-profile key avoid computing all 1,048,576 leaves of the height-20 top tree during key generation?',
      options: [
        {
          text: 'It builds only the first 1,024 top leaves, fills the 10 levels above with surrogate hashes, and grinds R to land inside those 1,024 leaves',
          correct: true,
          why: 'The verifier sees a normal 20-sibling path and does not even need to know the signer pruned the top tree. Grinding costs only ~1,024 digest hashes per signature.',
        },
        {
          text: 'It tells the verifier to skip the top 10 levels of the top Merkle path',
          why: 'Both standard and automated keys produce signatures with the exact same 6,772-byte format, verified by the same height-20 verifier.',
        },
        {
          text: 'It shrinks the bottom two layers to height 1',
          why: 'Both profiles share the exact same 20 + 5 + 5 layer heights. Pruning only reduces how much of the top tree the signer builds.',
        },
      ],
    },
    {
      prompt:
        'Many different messages route through the same middle-layer one-time key. Why is that safe?',
      options: [
        {
          text: 'Middle-layer keys use a different hash function than bottom-layer keys',
          why: 'Every layer verifies with Keccak-256. Safety comes from what the middle key signs, which never varies.',
        },
        {
          text: 'A fresh counter makes each signature from that key look different',
          why: 'The counter search is deterministic and always picks the smallest counter that works, producing identical bytes every time.',
        },
        {
          text: 'That key always signs the same fixed root, so it reveals the exact same chain positions',
          correct: true,
          why: 'A middle key only ever signs the root of the bottom tree below it, which is fixed, and deterministic signing reveals nothing new on repeat uses.',
        },
      ],
    },
    {
      prompt:
        'Why do both lower layers use height 5 (32 leaves) instead of height 8 (256 leaves)?',
      options: [
        {
          text: 'Rebuilding two 32-leaf trees during signing is 8× faster than rebuilding two 256-leaf trees',
          correct: true,
          why: 'Lower trees are rebuilt on the fly for every signature, so keeping them at 32 leaves cuts lower-tree signing work down to 39,294 permutations while the height-20 top tree carries the capacity.',
        },
        {
          text: 'Shorter lower trees make the total signature smaller',
          why: 'Moving 6 levels from the bottom two layers up to the top layer keeps the total path height at 30 siblings, so signature size depends on the total height.',
        },
        {
          text: 'Merkle trees above height 5 cannot verify WOTS+C keys',
          why: 'The top layer itself is a Merkle tree of height 20 over WOTS+C keys.',
        },
      ],
    },
  ],
}
