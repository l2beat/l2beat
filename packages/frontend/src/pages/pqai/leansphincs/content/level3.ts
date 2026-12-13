import { COST_MODEL, HYPERTREE_PRUNING, SPEC_FILE } from './sources'
import type { Level } from './types'

export const LEVEL_3: Level = {
  id: 'level-3',
  title: 'Trees of one-time keys',
  summary:
    'How one 18-byte root commits to $2^{28}$ one-time keys across three stacked layers, and how top-tree pruning keeps key generation fast.',
  blocks: [
    { kind: 'architecture', focus: 'hypertree' },
    { kind: 'heading', text: 'Bundling keys into a Merkle tree' },
    {
      kind: 'prose',
      text: 'A single WOTS+C key can safely sign only one value. To let one tiny public key cover millions of one-time keys, leanSPHINCS organizes them into **Merkle trees**. Each leaf is the hash of one WOTS+C key’s 36 chain ends. Pairs of leaves hash together into parent nodes, and pairs of parents hash upward until everything collapses into a single 18-byte root.',
    },
    {
      kind: 'prose',
      text: 'When signing with a particular leaf, the signer attaches the one-time signature plus that leaf’s **authentication path**, which is one sibling hash at every level from the bottom up. The verifier recovers the leaf from the one-time signature, hashes it with each sibling in turn to climb the tree, and checks whether it arrives at the expected root. Click any leaf below to see which siblings a signature needs:',
    },
    { kind: 'widget', widget: 'merklePath' },
    {
      kind: 'heading',
      text: 'Why three stacked layers and a pruned top tree',
    },
    {
      kind: 'prose',
      text: 'leanSPHINCS puts **$2^{28}$ one-time keys** at the bottom, over 268 million. In a single flat Merkle tree of height 28, every bottom leaf is **hashed** into `PK.root`. Because a hash depends on all of its inputs, generating your public key would force you to compute all 268 million bottom leaves up front, taking roughly 148 billion Keccak permutations.',
    },
    {
      kind: 'prose',
      text: 'To avoid building 268 million leaves at key generation, leanSPHINCS splits the 28 levels into a **hypertree** of three stacked layers linked by **signatures** instead of hashes. `PK.root` only hashes the leaves of the **top tree**, so no middle or bottom tree affects `PK.root` and none of them are computed at key generation. Instead, whenever you sign a message, you build only the one middle tree and one bottom tree on that message’s path on the fly, and have the upper keys sign their roots:',
    },
    {
      kind: 'prose',
      text: [
        '- **Top layer (height 18):** 1 tree of up to $2^{18}$ (262,144) one-time keys. Its root is `PK.root`, the second half of your public key. Each top key signs the root of one middle tree at signing time.',
        '- **Middle layer (height 5):** $2^{18}$ trees of just 32 one-time keys each. Built on demand when signing, each middle key signs the root of one bottom tree.',
        '- **Bottom layer (height 5):** $2^{23}$ (8,388,608) trees of 32 one-time keys each, giving $2^{28}$ bottom keys in total.',
      ].join('\n'),
    },
    {
      kind: 'prose',
      text: 'The trade-off is signature size and verification work: bridging the three layers requires two extra WOTS+C signatures (1,304 bytes). In exchange, key generation never touches the 268 million bottom keys, and rebuilding the two 32-leaf lower trees during signing takes just 35,326 permutations. That leaves one question: how does a normal user generate a key without building all 262,144 leaves of the height-18 top tree?',
    },
    {
      kind: 'prose',
      text: 'The answer is **hypertree pruning** (an idea from Conduition). The verifier always verifies a height-18 top path and never even knows whether the signer built the full top tree. At key generation, the signer chooses one of two profiles:',
    },
    {
      kind: 'prose',
      text: [
        '- **Standard profile ($b = 10$):** builds only the first $2^{10} = 1{,}024$ leaves of the top tree (565,258 permutations total, keeping 36,990 bytes of tree nodes). The 8 missing sibling subtrees above height 10 are replaced with pseudorandom **surrogate** hashes derived from SHAKE256. When signing, the signer grinds the randomizer `R` about 256 times until the digest lands inside those 1,024 kept top leaves.',
        '- **Automated profile ($b = 18$):** builds all $2^{18} = 262{,}144$ top leaves up front (144.7 million permutations, 9.4 MB of cached tree nodes) for high-volume keys such as paymasters, needing zero randomizer grinding and supporting nearly 100× more signatures.',
      ].join('\n'),
    },
    { kind: 'heading', text: 'Turning a 28-bit index into three keys' },
    {
      kind: 'prose',
      text: 'Every bottom leaf has a unique 28-bit address called `idx`. Reading `idx` from left to right splits directly into the three layers: the top 18 bits name the leaf in the top tree, the next 5 bits name the leaf in the middle tree, and the final 5 bits name the leaf in the bottom tree. The bits *above* a layer’s leaf tell you which tree you are in, so the top 18 bits select the middle tree and the top 23 bits select the bottom tree. For a standard-profile signature, grinding forces the top 8 bits of `idx` to be zero.',
    },
    { kind: 'widget', widget: 'hypertreeIndex' },
    {
      kind: 'heading',
      text: 'Why reusing upper keys does not break the one-time rule',
    },
    {
      kind: 'prose',
      text: 'Every message whose index begins with the same 18 bits routes through the exact same top-layer one-time key. That sounds like it violates Level 2’s rule, until you look at *what* each key signs. A top key only ever signs the root of its one middle tree, a middle key only ever signs the root of its one bottom tree, and a bottom key only ever signs the public key of the few-time signature sitting directly beneath it (covered in Level 4).',
    },
    {
      kind: 'prose',
      text: 'Those roots never change, and the counter search is deterministic, always picking the smallest valid counter. So no matter how many messages pass through the same upper key, it produces the exact same signature and reveals the exact same chain positions every single time.',
    },
    { kind: 'heading', text: 'How a stateless signer picks a leaf' },
    {
      kind: 'prose',
      text: 'Because leanSPHINCS keeps no list of previously used leaves, it lets the message and randomizer pick the leaf. The signer hashes them into a pseudorandom 32-byte **digest** and reads 28 bits as `idx`. Even under the standard profile’s 340,000-signature cap (spread across $2^{20} = 1{,}048{,}576$ reachable bottom leaves), the birthday paradox guarantees many bottom leaves will get picked multiple times. A one-time WOTS+C key cannot survive signing two different messages, so whatever sits beneath each bottom leaf must safely sign *a few* distinct messages. That component is **FORS**, the subject of Level 4.',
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
          why: 'Since $2^5 = 32$, the path carries one 18-byte sibling hash per level: 5 siblings, or 90 bytes.',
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
        'How does a standard-profile key avoid computing all 262,144 leaves of the height-18 top tree during key generation?',
      options: [
        {
          text: 'It builds only the first 1,024 top leaves, fills the 8 levels above with surrogate hashes, and grinds R to land inside those 1,024 leaves',
          correct: true,
          why: 'The verifier sees a normal 18-sibling path and does not even need to know the signer pruned the top tree. Grinding costs only ~256 digest hashes per signature.',
        },
        {
          text: 'It tells the verifier to skip the top 8 levels of the top Merkle path',
          why: 'Both standard and automated keys produce signatures with the exact same 5,646-byte format, verified by the same height-18 verifier.',
        },
        {
          text: 'It shrinks the bottom two layers to height 1',
          why: 'Both profiles share the exact same 18 + 5 + 5 layer heights. Pruning only reduces how much of the top tree the signer builds.',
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
          why: 'Lower trees are rebuilt on the fly for every signature, so keeping them at 32 leaves cuts lower-tree signing work down to 35,326 permutations while the height-18 top tree carries the capacity.',
        },
        {
          text: 'Shorter lower trees make the total signature smaller',
          why: 'Moving 6 levels from the bottom two layers up to the top layer keeps the total path height at 28 siblings, so signature size depends on the total height.',
        },
        {
          text: 'Merkle trees above height 5 cannot verify WOTS+C keys',
          why: 'The top layer itself is a Merkle tree of height 18 over WOTS+C keys.',
        },
      ],
    },
  ],
}
