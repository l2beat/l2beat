import { NOTE, specFile } from './sources'
import type { Level } from './types'

export const LEVEL_3: Level = {
  id: 'level-3',
  title: 'Trees of one-time keys',
  summary:
    'How one 16-byte root commits to $2^{26}$ one-time keys across three stacked layers of trees.',
  blocks: [
    { kind: 'architecture', focus: 'hypertree' },
    { kind: 'heading', text: 'Bundling keys into a Merkle tree' },
    {
      kind: 'prose',
      text: 'A single WOTS+C key can safely sign only one value. To let one tiny public key cover millions of one-time keys, leanSPHINCS organizes them into **Merkle trees**. Each leaf is the hash of one WOTS+C key’s 64 chain ends. Pairs of leaves hash together into parent nodes, and pairs of parents hash upward until everything collapses into a single 16-byte root.',
    },
    {
      kind: 'prose',
      text: 'When signing with a particular leaf, the signer attaches the one-time signature plus that leaf’s **authentication path**, which is one sibling hash at every level from the bottom up. The verifier recovers the leaf from the one-time signature, hashes it with each sibling in turn to climb the tree, and checks whether it arrives at the expected root. Click any leaf below to see which siblings a signature needs:',
    },
    { kind: 'widget', widget: 'merklePath' },
    {
      kind: 'heading',
      text: 'Why three stacked layers instead of one giant tree',
    },
    {
      kind: 'prose',
      text: 'leanSPHINCS puts **$2^{26}$ one-time keys** at the bottom, about 67 million. If you placed all 67 million keys into one giant Merkle tree of height 26, generating a public key would force you to compute every single leaf up front, because the root depends on all of them. That would take roughly **17.8 billion Keccak permutations**, or about **35 days** on a Ledger Nano S+ (at the 5,800 permutations/second figure in the design note).',
    },
    {
      kind: 'prose',
      text: 'To avoid building 67 million keys at key generation, leanSPHINCS splits the 26 levels into a **hypertree** of three stacked layers:',
    },
    {
      kind: 'prose',
      text: [
        '- **Top layer (height 10):** 1 tree with 1,024 one-time keys. Its root is `PK.root`, the second half of your public key. Each top key signs the root of one middle tree.',
        '- **Middle layer (height 8):** 1,024 trees of 256 one-time keys each. Each middle key signs the root of one bottom tree.',
        '- **Bottom layer (height 8):** $2^{18}$ (262,144) trees of 256 one-time keys each, giving $2^{26}$ bottom keys in total.',
      ].join('\n'),
    },
    {
      kind: 'prose',
      text: 'Now key generation only builds the single top tree: just 1,024 one-time keys and **271,361 permutations** (about **47 seconds** on a Ledger Nano S+). When you actually sign a message, the signer computes only the three small trees along that message’s path. The trade-off is signature size and verification work: each extra layer adds another WOTS+C signature (1,028 bytes) and 73 verification permutations.',
    },
    { kind: 'heading', text: 'Turning a 26-bit index into three keys' },
    {
      kind: 'prose',
      text: 'Every bottom leaf has a unique 26-bit address called `idx`. Reading `idx` from left to right splits directly into the three layers: the top 10 bits name the leaf in the top tree, the next 8 bits name the leaf in the middle tree, and the final 8 bits name the leaf in the bottom tree. The bits *above* a layer’s leaf tell you which tree you are in, so the top 10 bits also select which of the 1,024 middle trees is used, and the top 18 bits select which of the $2^{18}$ bottom trees is used.',
    },
    { kind: 'widget', widget: 'hypertreeIndex' },
    {
      kind: 'heading',
      text: 'Why reusing upper keys does not break the one-time rule',
    },
    {
      kind: 'prose',
      text: 'Every message whose index begins with the same 10 bits routes through the exact same top-layer one-time key. That sounds like it violates Level 2’s rule, until you look at *what* each key signs. A top key only ever signs the root of its one middle tree, a middle key only ever signs the root of its one bottom tree, and a bottom key only ever signs the public key of the few-time signature sitting directly beneath it (covered in Level 4).',
    },
    {
      kind: 'prose',
      text: 'Those roots never change, and the counter search is deterministic (it always picks the smallest valid counter). So no matter how many messages pass through the same upper key, it produces the exact same signature and reveals the exact same chain positions every single time.',
    },
    { kind: 'heading', text: 'How a stateless signer picks a leaf' },
    {
      kind: 'prose',
      text: 'Because leanSPHINCS keeps no list of previously used leaves, it lets the message pick its own leaf. The signer hashes the message into a pseudorandom bit string (the **digest**) and takes 26 bits of it as `idx`. The same message always maps to the same index, while distinct messages scatter randomly across the $2^{26}$ bottom leaves.',
    },
    {
      kind: 'prose',
      text: 'Here is the catch: when a key signs up to **$2^{30}$ distinct messages** across **$2^{26}$ bottom leaves**, each bottom leaf gets picked **16 times on average** (and some unlucky leaves get picked even more). A one-time WOTS+C key cannot survive signing 16 different messages, so whatever sits beneath each bottom leaf must safely sign *a few* distinct messages. That component is **FORS**, the subject of Level 4.',
    },
    {
      kind: 'sources',
      sources: [specFile('scheme.rs'), specFile('lib.rs'), NOTE],
    },
  ],
  quiz: [
    {
      prompt:
        'A Merkle tree has 256 leaves. How many sibling hashes does one leaf’s authentication path carry?',
      options: [
        {
          text: '1',
          why: 'One sibling only climbs one level. A 256-leaf tree has 8 levels above its leaves.',
        },
        {
          text: '8',
          correct: true,
          why: 'Since $2^8 = 256$, the path carries one sibling hash per level: 8 siblings, or 128 bytes.',
        },
        {
          text: '128',
          why: 'That is half the leaves. Because the verifier hashes its own way up, it only needs the single missing sibling at each level.',
        },
        {
          text: '255',
          why: 'That is every internal node in the whole tree. A Merkle path needs just one sibling per level.',
        },
      ],
    },
    {
      prompt:
        'Why does leanSPHINCS stack three trees (heights 10, 8, and 8) instead of using one Merkle tree of height 26?',
      options: [
        {
          text: 'So key generation only builds 1,024 one-time keys instead of 67 million',
          correct: true,
          why: 'Only the top tree is required to compute PK.root, while lower trees are built on the fly during signing. The trade-off is two extra WOTS+C signatures (2,056 bytes) per signature.',
        },
        {
          text: 'Because three shorter Merkle paths make signatures smaller than one tall path',
          why: 'Stacking layers actually makes signatures larger, since each extra layer adds a 1,028-byte WOTS+C signature. One height-26 tree would only need one WOTS+C signature and 26 siblings.',
        },
        {
          text: 'Because three layers hold more bottom one-time keys than one height-26 tree',
          why: 'Both layouts have exactly $2^{26}$ bottom leaves. The $2^{30}$ signature capacity comes from the few-time signature layer beneath the bottom leaves.',
        },
      ],
    },
    {
      prompt:
        'Many different messages route through the same middle-layer one-time key. Why is that safe?',
      options: [
        {
          text: 'Middle-layer keys use a different hash function than bottom-layer keys',
          why: 'Every layer hashes with Keccak-256. Safety comes from what the middle key signs, which never varies.',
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
        'How does a stateless leanSPHINCS signer choose which bottom leaf to use for a message?',
      options: [
        {
          text: 'By incrementing a stored counter so no leaf is ever reused',
          why: 'Tracking a counter across signatures would make the scheme stateful, which leanSPHINCS deliberately avoids.',
        },
        {
          text: 'From bits of the message digest, allowing multiple messages to land on the same leaf',
          correct: true,
          why: 'Across $2^{30}$ signatures, each of the $2^{26}$ bottom leaves is hit 16 times on average, which is why each bottom leaf certifies a few-time signature instead of signing messages directly.',
        },
        {
          text: 'By drawing fresh random bits so every signature picks an independent leaf',
          why: 'The digest is derived deterministically from the key and message, so signing the same message twice always lands on the same leaf.',
        },
      ],
    },
  ],
}
