import { eip8141 } from '../../article/content/sources'
import { COST_MODEL, EVM_VERIFIER, FIPS_205, SPEC_FILE } from './sources'
import type { Level } from './types'

export const LEVEL_6: Level = {
  id: 'level-6',
  title: 'Every hash in the spec',
  summary:
    'Keccak-256 vs SHAKE256, 22-byte compressed addresses, seed expansion, digest bits, WOTS+C encoding, and the exact 920 permutations.',
  blocks: [
    { kind: 'heading', text: 'Keccak-256 and SHAKE256' },
    {
      kind: 'prose',
      text: 'Every call in leanSPHINCS runs the same `Keccak-f[1600]` permutation (rate 136 bytes, capacity 64 bytes) in two strictly separated sponge modes:',
    },
    {
      kind: 'prose',
      text: [
        '- **Keccak-256 (domain byte `0x01`):** fixed 32-byte output, used for every public hash during signing and verification. Onchain verification uses only this mode because Ethereum already has a native `KECCAK256` opcode.',
        '- **SHAKE256 (domain byte `0x1f`):** extendable-output mode, used only offchain by the signer to expand `SK.seed` into keys, WOTS+C chain starts, FORS leaf secrets, and top-tree surrogates.',
      ].join('\n'),
    },
    {
      kind: 'prose',
      text: 'Using SHAKE256 for secret generation buys two things at once. First, it cuts signing and keygen work by nearly 7× on secret derivation: Keccak-256 outputs at most 32 bytes per call, so generating 40 WOTS+C secrets or 1,024 FORS secrets would require 40 or 1,024 separate calls. SHAKE256 absorbs `SK.seed` once and squeezes 136 bytes per permutation, producing an 800-byte WOTS+C key in **6 permutations** instead of 40 and a 20,480-byte FORS tree in **151 permutations** instead of 1,024. Second, because `0x1f` and `0x01` padding never collide, `SK.seed` never enters Keccak-256, letting the Lean 4 proof separate secret derivation from every public hash in one check.',
    },
    { kind: 'heading', text: 'Tweakable hash' },
    {
      kind: 'prose',
      text: 'Aside from the initial randomizer and the message digest, every public Keccak-256 call passes through one domain-separated wrapper called the **tweakable hash**:',
    },
    {
      kind: 'prose',
      text: '`th(P, ADRS, x) = Keccak-256(P | ADRS | x)[0..19]`, where `|` denotes byte concatenation and `[0..19]` keeps the first 20 bytes.',
    },
    {
      kind: 'prose',
      text: 'Each prefix field serves a distinct security purpose. **`P`** (also called `PK.seed`) is a 20-byte public salt unique to each key, turning every key’s hashes into an independent function. **`ADRS`** is a 22-byte compressed address pinpointing the exact location of the call inside the key, down to the layer, tree, one-time key, chain, and step, so a hash computed for one spot cannot be reused anywhere else. Truncating outputs to **20 bytes** (160 bits) provides 159-bit single-user security.',
    },
    { kind: 'heading', text: 'Compressed addresses (ADRSc)' },
    {
      kind: 'prose',
      text: `Instead of [FIPS 205](${FIPS_205.href})’s 32-byte address, leanSPHINCS adopts FIPS 205’s **22-byte compressed address** (\`ADRSc\`, Section 11.2) and extends the 7 standard types (\`0\` through \`6\`) with three scheme-specific types (\`7\`, \`8\`, and \`9\`):`,
    },
    {
      kind: 'prose',
      text: [
        '- **Byte 0:** hypertree layer, counted from `0` at the bottom (`0`, `1`, or `2`).',
        '- **Bytes 1–8:** tree index within that layer (64-bit big-endian).',
        '- **Byte 9:** call type (`0` through `9`).',
        '- **Bytes 10–21:** three 4-byte big-endian words (`keypair`, `word2`, `word3`), interpreted according to the call type.',
      ].join('\n'),
    },
    {
      kind: 'prose',
      text: 'In the FORS rows below, `t` is the FORS tree (`0` to `16`), `j` is a node’s index at height `z`, and every FORS address uses layer `0`, the bottom tree index, and the bottom leaf as its key pair.',
    },
    {
      kind: 'table',
      headers: [
        'Code',
        'Type',
        'What the call computes',
        'Key pair',
        'Word 2',
        'Word 3',
      ],
      rows: [
        [
          '0',
          'CHAIN',
          'One step along a WOTS+C chain (Keccak-256)',
          'Leaf',
          'Chain `i`',
          'Step `j`',
        ],
        [
          '1',
          'WOTS_PK',
          'A one-time key’s leaf, from 40 chain ends (Keccak-256)',
          'Leaf',
          '0',
          '0',
        ],
        [
          '2',
          'TREE',
          'A hypertree node, from its two children (Keccak-256)',
          '0',
          'Height `z`',
          'Index `i`',
        ],
        [
          '3',
          'FORS_TREE',
          'A FORS leaf or internal node (Keccak-256)',
          'Bottom leaf',
          'Height $z$',
          '$t \\cdot 2^{10 - z} + j$',
        ],
        [
          '4',
          'FORS_ROOTS',
          'The FORS public key, from all 17 roots (Keccak-256)',
          'Bottom leaf',
          '0',
          '0',
        ],
        [
          '5',
          'WOTS_PRF',
          'All 40 chain starts of a key (SHAKE256, 800 B)',
          'Leaf',
          '0',
          '0',
        ],
        [
          '6',
          'FORS_PRF',
          'All 1,024 secrets of FORS tree `t` (SHAKE256, 20,480 B)',
          'Bottom leaf',
          '0',
          '$t \\cdot 2^{10}$',
        ],
        [
          '7',
          'ENCODING',
          'WOTS+C codeword encoding (Keccak-256, new)',
          'Leaf',
          '0',
          '0',
        ],
        [
          '8',
          'SURROGATE',
          'Surrogate siblings above kept top subtree (SHAKE256, new)',
          '0',
          '0',
          '0',
        ],
        [
          '9',
          'KEYS',
          'Derives `P` and `SK.prf` from `SK.seed` (SHAKE256, new)',
          '0',
          '0',
          '0',
        ],
      ],
      minWidth: 'min-w-[640px]',
    },
    { kind: 'widget', widget: 'addresses' },
    { kind: 'heading', text: 'Key derivation' },
    {
      kind: 'prose',
      text: 'The entire secret key starts from one 32-byte random seed `SK.seed` plus the pruning profile byte `b` (`10` standard or `20` automated):',
    },
    {
      kind: 'prose',
      text: [
        '- **Key expansion (`KEYS`):** one SHAKE256 call over `"leanSPHINCS" | 0x00^8 | b | adrs(0, 0, KEYS) | SK.seed` (74 bytes in, 52 bytes out) yields the 20-byte public salt **`P`** and the 32-byte secret PRF key **`SK.prf`**, used only to derive each message’s starting randomizer `R0`. Because `b` enters this initial hash, the standard and automated profiles produce completely separate keys from the same seed.',
        '- **Secrets (`secrets(P, SK.seed, count, ADRS)`):** `SHAKE256(P | ADRS | SK.seed, 20 × count)` (74 bytes in) sliced into 20-byte chunks generates all 40 WOTS+C chain starts (`WOTS_PRF`), all 1,024 leaf secrets of a FORS tree (`FORS_PRF`), or the `20 − b` top-tree surrogates (`SURROGATE`).',
      ].join('\n'),
    },
    { kind: 'heading', text: 'Framing and digest' },
    {
      kind: 'prose',
      text: 'Every message `m` (40 bytes) is framed with the 18-byte parameter-set context string `CONTEXT = "leanSPHINCS:160-v1"` using FIPS 205’s framing `FRAME = 0x00 | 0x12 | CONTEXT` (20 bytes).',
    },
    {
      kind: 'prose',
      text: 'To pick the 20-byte randomizer **`R`**, the signer computes `R0 = Keccak-256(SK.prf | P | FRAME | m)[0..19]` (112 bytes in, 1 permutation). It then tests `R = R0, R0 + 1, R0 + 2, ...` modulo $2^{160}$ until the resulting digest’s top leaf lands below $2^b$. For automated keys ($b = 20$), `R0` always passes on the very first try. For standard keys ($b = 10$), grinding takes 1,024 digest hashes on average.',
    },
    {
      kind: 'prose',
      text: 'Both signer and verifier compute the **message digest** in a **single** Keccak-256 call: `d = Keccak-256(R | P | root | FRAME | m)` (120 bytes in, 1 permutation). Only the first 27 bytes of `d` are read: the first 170 bits of **bytes 0–21** give the 17 FORS leaf indices (10 bits each, MSB first, leaving the low 6 bits of byte 21 unread), the low 25 bits of **bytes 22–25** give the bottom tree index (7 top bits unread), and the low 5 bits of **byte 26** give the bottom leaf index (3 top bits unread), so `idx = tree × 32 + leaf`. Bytes 27–31 are ignored.',
    },
    { kind: 'widget', widget: 'digestBits' },
    { kind: 'heading', text: 'WOTS+C encoding' },
    {
      kind: 'prose',
      text: 'To sign a 20-byte value $M$ with 4-byte big-endian counter $c$, the one-time key computes `h = Keccak-256(P | adrs(l, tau, ENCODING, e) | M | c)` (66 bytes in, 1 permutation) and reads its first 40 nibbles (20 bytes, most significant nibble first) as base-16 digits `0` to `15`. If those 40 digits sum to **375**, it is a valid codeword. The signer tests `c = 0, 1, 2, ...` (stopping after $2^{32}$ attempts) and takes the first codeword.',
    },
    {
      kind: 'prose',
      text: 'Each chain `i` starts at secret `starts[i]` from `WOTS_PRF`. Each step hashes the current 20-byte value under `CHAIN` with `word2 = i` and `word3 = j`. The signature stores chain `i` at position $x_i$. The verifier walks each chain forward from $x_i$ to `15`, always taking **225 steps total** per layer since $40 \\times 15 - 375 = 225$, and hashes all 40 chain ends under `WOTS_PK` to recover the leaf. With `P` and `ADRS` prepended, those 800 bytes total 842 bytes and 7 permutations.',
    },
    { kind: 'heading', text: 'The 920 permutations' },
    {
      kind: 'prose',
      text: 'Keccak-256 absorbs 136 bytes per `Keccak-f[1600]` permutation and appends at least one byte of padding, so an input of `k` bytes costs `⌊k / 136⌋ + 1` permutations. SHAKE256 adds one permutation per extra 136-byte output block past the first. Because every input has a fixed length, verification cost is completely constant:',
    },
    {
      kind: 'table',
      headers: [
        'Call',
        'Sponge and input',
        'In / out B',
        'Perms',
        'Calls per verify',
      ],
      rows: [
        [
          'Key expansion (`KEYS`)',
          'SHAKE256: tag | 0^8 | b | ADRS | SK.seed',
          '74 / 52',
          '1',
          '0',
        ],
        [
          'WOTS+C secrets (`WOTS_PRF`)',
          'SHAKE256: P | ADRS | SK.seed',
          '74 / 800',
          '6',
          '0',
        ],
        [
          'FORS tree secrets (`FORS_PRF`)',
          'SHAKE256: P | ADRS | SK.seed',
          '74 / 20,480',
          '151',
          '0',
        ],
        [
          'Top surrogates (`SURROGATE`, standard)',
          'SHAKE256: P | ADRS | SK.seed',
          '74 / 200',
          '2',
          '0',
        ],
        [
          'Initial randomizer `R0`',
          'Keccak-256: SK.prf | P | FRAME | m',
          '112 / 20',
          '1',
          '0',
        ],
        [
          'Message digest',
          'Keccak-256: R | P | root | FRAME | m',
          '120 / 32',
          '1',
          '1',
        ],
        ['FORS leaf', 'Keccak-256: P | ADRS | secret', '62 / 20', '1', '17'],
        [
          'Tree node (FORS + hypertree)',
          'Keccak-256: P | ADRS | left | right',
          '82 / 20',
          '1',
          '200',
        ],
        [
          'FORS public key',
          'Keccak-256: P | ADRS | 17 roots',
          '382 / 20',
          '3',
          '1',
        ],
        [
          'WOTS+C encoding',
          'Keccak-256: P | ADRS | value | counter',
          '66 / 20',
          '1',
          '3',
        ],
        [
          'WOTS+C chain step',
          'Keccak-256: P | ADRS | value',
          '62 / 20',
          '1',
          '675',
        ],
        [
          'One-time key leaf (`WOTS_PK`)',
          'Keccak-256: P | ADRS | 40 chain ends',
          '842 / 20',
          '7',
          '3',
        ],
      ],
      numericFrom: 2,
      minWidth: 'min-w-[640px]',
    },
    { kind: 'widget', widget: 'permutations' },
    {
      kind: 'prose',
      text: `Every valid signature requires exactly **900 Keccak-256 hash calls** and **920 \`Keccak-f[1600]\` permutations** inside leanSPHINCS itself. Invalid signatures whose digits fail to sum to 375 abort earlier, while corrupting the top layer’s chain values or Merkle path runs all 920 permutations before failing at \`PK.root\`. Decoding is completely rigid: the verifier only accepts 40-byte public keys, 40-byte messages, and 6,772-byte signatures, every 6,772-byte string decodes unambiguously, and verification returns a bare boolean. Because open EIP-8141 [PR #12932](https://github.com/ethereum/EIPs/pull/12932) passes the 40-byte public key and 40-byte message directly to \`LEANSPHINCS_VERIFIER\`, verification takes at most **920 permutations**. Pricing each permutation at 25.5 gas to match the \`KECCAK256\` opcode’s marginal rate of 6 gas per 32-byte word gives \`920 × 25.5 = 23,460\`, which PR #12932 rounds up to **23,500 gas** for the native verifier (plus 100 warm access). Running the standalone Geas assembly verifier [\`evm/asm/main.eas\`](${EVM_VERIFIER.href}) without a precompile costs **~80.9k warm gas** on Prague (80,827 to 80,905 measured, 81,200 test cap).`,
    },
    { kind: 'heading', text: 'Changes from FIPS 205' },
    {
      kind: 'table',
      headers: ['', 'FIPS 205 (SLH-DSA)', 'leanSPHINCS'],
      rows: [
        [
          'One-time signature',
          'WOTS+ with extra checksum chains',
          'WOTS+C: 40 chains (w = 16), 4-byte counter, fixed digit sum 375',
        ],
        [
          'Hypertree layers',
          'Uniform layer heights',
          'Heights 5, 5, and 20 (bottom to top) with optional top-tree pruning',
        ],
        [
          'Addresses',
          '32-byte `ADRS` (or 22-byte `ADRSc`), 7 types',
          '22-byte `ADRSc`, 10 types (adds `ENCODING`, `SURROGATE`, `KEYS`)',
        ],
        [
          'Hash functions',
          'SHAKE256 or SHA-2 (16, 24, or 32 B)',
          'Keccak-256 (20 B) for public hashes, SHAKE256 for secret derivation',
        ],
        [
          'Message digest',
          'SHAKE256 or MGF1 over framed message',
          'Single 120-byte Keccak-256 over `R | P | root | FRAME | m`',
        ],
        [
          'Key material',
          'SK.seed, SK.prf, and PK.seed drawn independently',
          '`P` and `SK.prf` derived from `SK.seed` + profile byte `b` via SHAKE256',
        ],
        [
          'Layer signature layout',
          'Chain values, then Merkle path',
          '4-byte counter, 40 chain values, then Merkle path',
        ],
      ],
      minWidth: 'min-w-[640px]',
    },
    {
      kind: 'sources',
      sources: [
        SPEC_FILE,
        COST_MODEL,
        EVM_VERIFIER,
        FIPS_205,
        eip8141('leanSPHINCS signatures', 'leansphincs-signatures'),
      ],
    },
  ],
  quiz: [
    {
      prompt:
        'Why does leanSPHINCS use SHAKE256 for secret derivation while using Keccak-256 for every verification hash?',
      options: [
        {
          text: 'Because EVM contracts have a native SHAKE256 opcode',
          why: 'The EVM only has `KECCAK256`, which is why verification uses Keccak-256 exclusively while only the offchain signer calls SHAKE256.',
        },
        {
          text: 'So SK.seed never enters Keccak-256 and one call can squeeze an entire WOTS+C key or FORS tree of secrets',
          correct: true,
          why: 'Different sponge domain bytes (0x1f vs 0x01) cleanly separate secret derivation from public hashing in the proof, and multi-block squeezing generates 1,024 FORS secrets in 151 permutations instead of 1,024 separate calls.',
        },
        {
          text: 'Because Keccak-256 cannot hash 74-byte inputs',
          why: 'Keccak-256 accepts inputs of any byte length.',
        },
      ],
    },
    {
      prompt:
        'Why does verifying any valid leanSPHINCS signature always cost exactly 920 Keccak permutations?',
      options: [
        {
          text: 'All inputs have fixed lengths and every codeword’s 40 digits sum to 375',
          correct: true,
          why: 'Every hash call has a fixed byte length and every Merkle path has a fixed height (5, 5, and 20). Walking WOTS+C chains takes 600 minus the digit sum steps per layer, which is always 225 when the sum is 375.',
        },
        {
          text: 'The verifier tracks a permutation counter and stops at 920',
          why: 'The verifier never counts permutations. It only aborts early when a layer’s digits fail to sum to 375, rejecting the signature.',
        },
        {
          text: 'The signer pads shorter signatures with dummy hashes until they reach 920',
          why: 'There is no padding. Every one of the 6,772 bytes is a real randomizer, secret, counter, chain value, or Merkle sibling.',
        },
      ],
    },
    {
      prompt:
        'Besides the 32-byte secret seed and choice of profile, what other cryptographic key material must a leanSPHINCS wallet back up?',
      options: [
        {
          text: 'PK.root, which cannot be recomputed from the seed alone',
          why: 'PK.root is derived deterministically from SK.seed and the profile byte b.',
        },
        {
          text: 'Nothing: every key, surrogate, chain start, and FORS secret is recomputed from SK.seed and the profile',
          correct: true,
          why: 'Caching the 41,140-byte top-tree state speeds up signing, but losing it never loses funds because keygen rebuilds it deterministically from SK.seed and b.',
        },
        {
          text: 'The list of randomizers R used in past signatures',
          why: 'Signing never needs old randomizers, and any past R is recomputed deterministically from SK.prf and the framed message.',
        },
      ],
    },
    {
      prompt:
        'Why does the pruning profile byte b enter the KEYS SHAKE256 derivation call?',
      options: [
        {
          text: 'So the verifier can read b directly from the signature',
          why: 'The verifier never sees b. Both profiles produce signatures with the exact same 6,772-byte format.',
        },
        {
          text: 'So standard and automated keys derived from the same seed have distinct public parameters and public keys',
          correct: true,
          why: 'Putting b into the KEYS derivation ensures a standard key and an automated key from the same seed never share P, SK.prf, or any internal subtree.',
        },
        {
          text: 'To double the length of the public key for automated users',
          why: 'Both profiles produce a 40-byte public key (20-byte P plus 20-byte PK.root).',
        },
      ],
    },
  ],
}
