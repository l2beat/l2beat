import { eip8141 } from '../../content/eip8141'
import { FIPS_205, RFC_8017, specFile } from './sources'
import type { Level } from './types'

export const LEVEL_6: Level = {
  id: 'level-6',
  title: 'Every hash in the spec',
  summary:
    'The tweakable hash and its 32-byte domain addresses, seed expansion, digest bit layout, WOTS+C encoding, and the exact 515 permutations.',
  blocks: [
    { kind: 'heading', text: 'The tweakable hash' },
    {
      kind: 'prose',
      text: 'Every hash in leanSPHINCS is Keccak-256. Aside from key expansion, the randomizer, and the message digest, every single call passes through one domain-separated wrapper called the **tweakable hash**:',
    },
    {
      kind: 'prose',
      text: '`Th(PK.seed, ADRS, M) = Keccak-256(PK.seed | ADRS | M)[0..15]` (where `|` denotes byte concatenation, keeping the first 16 bytes).',
    },
    {
      kind: 'prose',
      text: 'Each prefix field serves a distinct security purpose. **`PK.seed`** is a public 16-byte value unique to each key, designed to turn every key’s hash calls into an independent function so precomputed attack work against one key does not transfer to another (note that leanVM’s current proofs cover a single key, so multi-key security is a design goal rather than a proved bound). **`ADRS`** is a 32-byte address pinpointing the exact location of the hash inside the key, down to the layer, tree, one-time key, chain, and step, so a hash computed for one spot cannot be reused anywhere else. Truncating outputs to **16 bytes** provides 128-bit outputs, matching FIPS 205’s 128-bit parameter sets.',
    },
    { kind: 'heading', text: '32-byte addresses (ADRS)' },
    {
      kind: 'prose',
      text: 'leanSPHINCS adopts FIPS 205’s 32-byte address layout (eight 32-bit big-endian words) and adds one new type (`7`, for WOTS+C encoding):',
    },
    {
      kind: 'prose',
      text: [
        '- **Word 0:** hypertree layer, counted from `0` at the bottom.',
        '- **Words 1–3:** tree index within that layer (96 bits).',
        '- **Word 4:** call type (`0` through `7`).',
        '- **Words 5–7:** key pair, chain/height, and hash/index, interpreted according to the type in word 4.',
      ].join('\n'),
    },
    {
      kind: 'prose',
      text: 'In the FORS rows below, `κ` is the FORS tree (`0` to `23`), `s` is the leaf (`0` to `1,023`), and `j` is a node’s index at height `z`. Every FORS address uses layer `0`, the bottom tree index, and the bottom leaf as its key pair.',
    },
    {
      kind: 'table',
      headers: [
        'Code',
        'Type',
        'What the call computes',
        'Key pair',
        'Chain or height',
        'Hash or index',
      ],
      rows: [
        [
          '0',
          'WOTS_HASH',
          'One step along a WOTS+C chain',
          'Leaf',
          'Chain',
          'Starting position',
        ],
        [
          '1',
          'WOTS_PK',
          'A one-time key’s leaf, from its 64 chain ends',
          'Leaf',
          '0',
          '0',
        ],
        [
          '2',
          'TREE',
          'A hypertree node, from its two children',
          '0',
          'Height',
          'Index',
        ],
        [
          '3',
          'FORS_TREE',
          'A FORS leaf from its secret, or an internal FORS node',
          'Bottom leaf',
          'Height $z$',
          '$\\kappa \\cdot 2^{10 - z} + j$',
        ],
        [
          '4',
          'FORS_ROOTS',
          'The FORS public key, from all 24 roots',
          'Bottom leaf',
          '0',
          '0',
        ],
        [
          '5',
          'WOTS_PRF',
          'A chain’s starting secret, from SK.seed',
          'Leaf',
          'Chain',
          '0',
        ],
        [
          '6',
          'FORS_PRF',
          'A FORS leaf secret, from SK.seed',
          'Bottom leaf',
          '0',
          '$\\kappa \\cdot 2^{10} + s$',
        ],
        [
          '7',
          'WOTS_ENC',
          'The WOTS+C codeword encoding (new in leanSPHINCS)',
          'Leaf',
          '0',
          '0',
        ],
      ],
      minWidth: 'min-w-[640px]',
    },
    { kind: 'widget', widget: 'addresses' },
    { kind: 'heading', text: 'Deriving everything from one 32-byte seed' },
    {
      kind: 'prose',
      text: 'The entire secret key is a single 32-byte random seed, `SK.seed`. Unlike FIPS 205, which draws `SK.seed`, `SK.prf`, and `PK.seed` independently, leanSPHINCS derives both companion seeds from `SK.seed` so one 32-byte value backs up everything:',
    },
    {
      kind: 'prose',
      text: [
        '- **`PK.seed` (16 bytes):** first 16 bytes of `Keccak-256("leanSPHINCS" | SK.seed | 0x00)`.',
        '- **`SK.prf` (32 bytes):** full 32 bytes of `Keccak-256("leanSPHINCS" | SK.seed | 0x01)`.',
        '- **Every chain start and FORS secret:** computed via `PRF(PK.seed, SK.seed, ADRS) = Th(PK.seed, ADRS, SK.seed)` using address type `5` (`WOTS_PRF`) or `6` (`FORS_PRF`).',
      ].join('\n'),
    },
    { kind: 'heading', text: 'Building the randomizer and message digest' },
    {
      kind: 'prose',
      text: 'Only the signer computes the 16-byte randomizer **`R`** (`PRF_msg` in the spec): it takes the first 16 bytes of `Keccak-256(SK.prf | PK.seed | M′)`. Here `M′ = 0x00 | 0x0b | "leanSPHINCS" | M` wraps the 32-byte message `M` using FIPS 205’s pure-signing domain framing with `"leanSPHINCS"` as the 11-byte (`0x0b`) context string. Passing `PK.seed` where FIPS 205 optionally accepts fresh randomness is what makes leanSPHINCS deterministic.',
    },
    {
      kind: 'prose',
      text: 'Next, both signer and verifier compute the 34-byte message **digest** (`H_msg`). Let `Z = R | PK.seed | PK.root | M` (80 bytes, noting that `H_msg` hashes the raw message `M`, not the framed `M′`). They concatenate `Keccak-256(Z | 0x00000000)` and `Keccak-256(Z | 0x00000001)` and keep the first 34 bytes. This is RFC 8017’s MGF1 applied directly to `Z` (whereas FIPS 205 uses SHAKE256, or in its 128-bit SHA-2 sets runs MGF1 over `R | PK.seed | SHA-256(Z)`).',
    },
    {
      kind: 'prose',
      text: 'Reading those 34 bytes (272 bits) most significant bit first yields every index verification needs. **Bits 0–239** give the 24 FORS leaf indices (10 bits each), **bytes 30–32** give the 18-bit bottom tree index after discarding their top 6 unread bits, and **byte 33** gives the 8-bit bottom leaf index, so `idx = tree × 256 + leaf`.',
    },
    { kind: 'widget', widget: 'digestBits' },
    { kind: 'heading', text: 'The WOTS+C encoding and chain walks' },
    {
      kind: 'prose',
      text: 'To sign a 16-byte value $V$ with counter $c$ (encoded as 4 big-endian bytes), the one-time key computes the 16-byte encoding $D = \\mathrm{Th}(\\text{PK.seed}, \\text{ADRS}_{\\text{enc}}, V \\mid c)$, a 68-byte Keccak input. Its 64 base-4 digits are read most significant first: digit $i$ is $(D[\\lfloor i/4 \\rfloor] \\gg (6 - 2(i \\bmod 4))) \\bmod 4$. If those digits sum to 128, $D$ is a valid codeword. The signer tests $c = 0, 1, 2, \\dots$ and takes the first codeword. If all $2^{32}$ counters miss, signing fails on that layer, an event whose probability under uniformly random Keccak outputs is below $\\exp(-2^{18})$.',
    },
    {
      kind: 'prose',
      text: 'Chain $i$ begins at $\\mathrm{PRF}(\\text{ADRS}_{\\text{prf}}(i))$. Each step forward hashes the current value under an address of type `0` (`WOTS_HASH`) whose last word is the position the step starts from. The signature stores each chain at position $x_i$. The verifier walks each chain forward from $x_i$ to `3` and hashes all 64 chain ends together under an address of type `1` (`WOTS_PK`) to recover the one-time key’s leaf.',
    },
    { kind: 'heading', text: 'Every input and the exact 515 permutations' },
    {
      kind: 'prose',
      text: 'Keccak-256 absorbs 136 bytes per `Keccak-f[1600]` permutation and always appends at least one byte of padding, so an input of `k` bytes costs exactly `⌊k / 136⌋ + 1` permutations. Because every input in leanSPHINCS has a fixed length, we can tally verification work down to the last permutation:',
    },
    {
      kind: 'table',
      headers: [
        'Call',
        'Input',
        'Bytes',
        'Permutations',
        'Calls per verification',
      ],
      rows: [
        [
          'Key expansion',
          '"leanSPHINCS" | SK.seed | domain byte',
          '44',
          '1',
          '0',
        ],
        [
          'PRF: chain start or FORS secret',
          'PK.seed | ADRS | SK.seed',
          '80',
          '1',
          '0',
        ],
        ['PRF_msg: randomizer R', 'SK.prf | PK.seed | M′', '93', '1', '0'],
        [
          'H_msg: message digest',
          'R | PK.seed | PK.root | M | counter',
          '84',
          '1',
          '2',
        ],
        ['FORS leaf', 'PK.seed | ADRS | secret', '64', '1', '24'],
        [
          'Tree node (FORS or hypertree)',
          'PK.seed | ADRS | left | right',
          '80',
          '1',
          '266',
        ],
        ['FORS public key', 'PK.seed | ADRS | 24 roots', '432', '4', '1'],
        ['WOTS+C encoding', 'PK.seed | ADRS | value | counter', '68', '1', '3'],
        ['Chain step', 'PK.seed | ADRS | value', '64', '1', '192'],
        [
          'One-time key leaf',
          'PK.seed | ADRS | 64 chain ends',
          '1,072',
          '8',
          '3',
        ],
      ],
      numericFrom: 2,
      minWidth: 'min-w-[640px]',
    },
    { kind: 'widget', widget: 'permutations' },
    {
      kind: 'prose',
      text: 'Every valid signature requires exactly **491 hash calls** and **515 Keccak permutations** (invalid signatures abort earlier). EIP-8141 prices each permutation at 25.5 gas (matching the `KECCAK256` opcode’s rate of 6 gas per 32-byte word) and rounds `515 × 25.5 = 13,132.5` up to **13,200 gas**.',
    },
    { kind: 'heading', text: 'Where leanSPHINCS departs from FIPS 205' },
    {
      kind: 'table',
      headers: ['', 'FIPS 205', 'leanSPHINCS'],
      rows: [
        [
          'One-time signature',
          'WOTS+ with extra checksum chains',
          'WOTS+C: 64 chains, 4-byte counter, fixed digit sum 128',
        ],
        [
          'Hypertree layers',
          'Uniform layer heights',
          'Heights 8, 8, and 10 (bottom to top)',
        ],
        ['Address types', '7 types', '8 types (adds WOTS_ENC)'],
        [
          'Hash function',
          'SHAKE256 or SHA-2',
          'Keccak-256 truncated to 16 bytes',
        ],
        [
          'Message digest',
          'SHAKE256(Z), or MGF1(R | PK.seed | SHA-256(Z))',
          'MGF1 directly over Z',
        ],
        [
          'Message framing in digest',
          'Hashes framed M′ (with context)',
          'Hashes raw M, while context enters only R',
        ],
        [
          'Key material',
          'SK.seed, SK.prf, and PK.seed drawn independently',
          'SK.prf and PK.seed derived from SK.seed',
        ],
        [
          'Layer signature layout',
          'Chain values, then Merkle path',
          'Counter, chain values, then Merkle path',
        ],
      ],
      minWidth: 'min-w-[640px]',
    },
    {
      kind: 'prose',
      text: 'Finally, decoding is completely rigid: the verifier only accepts 32-byte public keys, 32-byte messages, and 7,740-byte signatures. Every 7,740-byte string decodes unambiguously to one signature, and verification returns a bare boolean (valid or invalid, never a reason).',
    },
    {
      kind: 'sources',
      sources: [
        specFile('hash.rs'),
        specFile('lib.rs'),
        specFile('wots.rs'),
        specFile('scheme.rs'),
        FIPS_205,
        RFC_8017,
        eip8141('leanSPHINCS signatures', 'leansphincs-signatures'),
      ],
    },
  ],
  quiz: [
    {
      prompt:
        'Why does every tweakable hash call include a 32-byte address (ADRS)?',
      options: [
        {
          text: 'To pad every input up to a full 136-byte Keccak block',
          why: 'Inputs range from 64 to 1,072 bytes, and some span several Keccak blocks. ADRS adds domain separation, not padding.',
        },
        {
          text: 'To separate different users’ public keys from one another',
          why: 'PK.seed separates different keys, while ADRS separates every distinct location inside a single key.',
        },
        {
          text: 'So a hash computed for one position in the key is useless at any other position',
          correct: true,
          why: 'Each spot in the key effectively gets its own hash function, because each 32-byte address uniquely encodes all six of its fields to prevent collisions between locations.',
        },
      ],
    },
    {
      prompt:
        'Why does verifying any valid leanSPHINCS signature always cost exactly 515 Keccak permutations?',
      options: [
        {
          text: 'All inputs have fixed lengths and every codeword’s digits sum to 128',
          correct: true,
          why: 'Every hash call has a fixed byte length and every Merkle path has a fixed height. The only variable piece, walking WOTS+C chains, takes 192 minus the digit sum steps per layer, which is always 64 when the sum is 128.',
        },
        {
          text: 'The verifier tracks a permutation counter and stops at 515',
          why: 'The verifier never counts permutations. It only aborts early when a layer’s digits fail to sum to 128, rejecting the signature.',
        },
        {
          text: 'The signer pads shorter signatures with dummy hashes until they reach 515',
          why: 'There is no padding. Every one of the 7,740 bytes is a real counter, chain value, secret, or Merkle sibling.',
        },
      ],
    },
    {
      prompt:
        'Besides the 32-byte SK.seed, what else must a leanSPHINCS wallet back up?',
      options: [
        {
          text: 'PK.root, which cannot be recomputed from the seed alone',
          why: 'PK.root is just the root of the top tree, which the signer derives deterministically from SK.seed.',
        },
        {
          text: 'Nothing: every public and secret value is recomputed from SK.seed',
          correct: true,
          why: 'PK.seed and SK.prf come from two 44-byte Keccak calls on SK.seed, and every chain start and FORS secret derives from the PRF.',
        },
        {
          text: 'The list of randomizers R used in past signatures',
          why: 'Signing never needs old randomizers, and any past R can be recomputed from SK.prf and the message.',
        },
      ],
    },
    {
      prompt: 'Why does each leanSPHINCS key include its own public PK.seed?',
      options: [
        {
          text: 'Because PK.seed is a secret known only to the signer',
          why: 'PK.seed is completely public. It forms the first 16 bytes of the 32-byte public key.',
        },
        {
          text: 'So verifiers can look up which public key signed the message',
          why: 'The verifier is explicitly handed the public key up front and validates against PK.root.',
        },
        {
          text: 'So each key hashes with its own domain-separated function',
          correct: true,
          why: 'The goal is ensuring precomputation done against one key cannot be reused against others. Because current proofs cover a single key, this remains a design goal rather than a proved multi-key bound.',
        },
      ],
    },
  ],
}
