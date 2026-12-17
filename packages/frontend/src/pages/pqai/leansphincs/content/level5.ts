import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { KEYGEN_PERMUTATIONS } from '../crypto/cost'
import { KAT_RANDOMIZER_TRIALS, KAT_SIGN_PERMUTATIONS } from '../kat'
import { PYTHON_SIGNER, SPEC_FILE, TEST_VECTORS } from './sources'
import type { Level } from './types'

export const LEVEL_5: Level = {
  id: 'level-5',
  title: 'A real signature, byte by byte',
  summary:
    'Inspecting all 6,772 bytes of a real leanSPHINCS signature, stepping through verification, and signing live in your browser.',
  blocks: [
    { kind: 'heading', text: 'Signature layout' },
    {
      kind: 'prose',
      text: `Now we can put all the pieces together on real data. Below is the standard-profile known-answer test vector from [\`formal/Tests/Spec.lean\`](${TEST_VECTORS.href}) in [ethereum/lean-sphincs](https://github.com/ethereum/lean-sphincs), verified automatically against our TypeScript port on every build. Its 32-byte seed is the sequential bytes \`0x80, 0x81, ..., 0x9f\`, signing the 40-byte message \`0xa0, 0xa1, ..., 0xc7\`. Everything you inspect below is decoded and verified live in your browser.`,
    },
    { kind: 'widget', widget: 'signatureMap' },
    { kind: 'heading', text: 'Verification' },
    {
      kind: 'prose',
      text: 'Verifying a signature walks bottom-up in six steps and halts as soon as any check fails. Click through the steps below to inspect the real intermediate hashes, then try flipping a single bit in different parts of the signature to watch where verification catches the tamper.',
    },
    { kind: 'widget', widget: 'verifier' },
    {
      kind: 'prose',
      text: 'Notice something surprising when you flip bits: almost every tamper fails *early* at a codeword check rather than at the final `PK.root` comparison. Why? Because each layer’s 4-byte counter was mined specifically for the exact 20-byte hash produced by the layer below it. Flipping a layer’s own counter almost always trips that same layer’s codeword check, while altering a single bit lower down feeds a different 20-byte value into the next layer, whose 40 digits have only a 1-in-2,017 chance of still summing to 375 under the original counter. Corruptions inside the top layer’s own chain values or Merkle path always make it all the way to the final `PK.root` check, while earlier corruptions almost always trip the next layer’s codeword check. Tampering with `PK.root` itself changes the message digest and almost always trips the bottom layer’s codeword check.',
    },
    { kind: 'heading', text: 'Live signer' },
    {
      kind: 'prose',
      text: `Signing is roughly a hundred times more work than verifying once a key is prepared. Key generation runs once per standard key: it builds the 1,024 kept top leaves and 10 surrogates in ${formatNumberWithCommas(KEYGEN_PERMUTATIONS)} permutations and keeps 41,140 bytes of tree nodes. Each signature then grinds \`R\` into those 1,024 leaves, taking ${KAT_RANDOMIZER_TRIALS} tries for the test vector above, builds one 17-tree FORS instance plus two 32-leaf lower trees, and runs three WOTS+C counter searches. For the test vector above, signing took ${formatNumberWithCommas(KAT_SIGN_PERMUTATIONS)} Keccak permutations, compared to 920 to verify.`,
    },
    { kind: 'widget', widget: 'signer' },
    {
      kind: 'prose',
      text: 'Try clicking “Sign” twice without changing the message or seed: the second run reuses the cached top-tree state and outputs the exact same 6,772 bytes every time, because signing is completely deterministic.',
    },
    {
      kind: 'sources',
      sources: [SPEC_FILE, PYTHON_SIGNER, TEST_VECTORS],
    },
  ],
  quiz: [
    {
      prompt:
        'Suppose you flip a single bit in one of the bottom layer’s WOTS+C chain values. Where will verification most likely reject the signature?',
      options: [
        {
          text: 'At the bottom layer’s codeword check',
          why: 'The bottom encoding hashes the FORS public key and the bottom counter. Neither changed, so the digits still sum to 375. The flipped chain value instead produces a corrupted bottom leaf and bottom root.',
        },
        {
          text: 'At the middle layer’s codeword check',
          correct: true,
          why: 'The middle layer’s counter was mined for the true bottom root. Fed a corrupted bottom root, its 40 digits only sum to 375 about once in 2,017 tries.',
        },
        {
          text: 'At the final comparison with PK.root',
          why: 'Corruptions inside the top layer’s own chain values or Merkle path always reach the final root comparison, whereas earlier corruptions almost always trip the next layer’s codeword check, passing it by chance only about once in 2,017 times.',
        },
      ],
    },
    {
      prompt:
        'Why does each of the three hypertree layers carry its own counter?',
      options: [
        {
          text: 'Because the counter doubles as the leaf’s index in that tree',
          why: 'Leaf indices come from the message digest, not the counter. The counter’s sole job is turning the signed value into a codeword.',
        },
        {
          text: 'So a verifier can check any single layer independently without the others',
          why: 'Each layer signs a hash computed by the layer beneath it, so verification always runs bottom-up in order.',
        },
        {
          text: 'Because each layer’s one-time key signs a different 20-byte value',
          correct: true,
          why: 'The bottom key signs the FORS public key, the middle key signs the bottom root, and the top key signs the middle root, so each layer needs its own counter search to hit a sum of 375.',
        },
      ],
    },
    {
      prompt:
        'What happens if you sign the exact same message twice with the same secret seed and profile?',
      options: [
        {
          text: 'You get the exact same 6,772 bytes both times',
          correct: true,
          why: 'The initial randomizer R0 is derived deterministically from the secret seed and the framed message, grinding always stops at the first R that lands in the kept subtree, and every counter search picks the smallest valid counter.',
        },
        {
          text: 'You get two different valid signatures',
          why: 'Generating distinct signatures for the same message would require fresh randomness, which leanSPHINCS never uses.',
        },
        {
          text: 'Signing returns an error because messages cannot be signed twice',
          why: 'leanSPHINCS keeps no record of past messages, so signing again simply repeats the same deterministic computation.',
        },
      ],
    },
  ],
}
