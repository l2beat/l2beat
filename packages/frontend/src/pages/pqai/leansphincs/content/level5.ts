import { formatCount } from '../../format'
import { KAT_SIGN_PERMUTATIONS } from '../kat'
import { specFile, TEST_VECTORS } from './sources'
import type { Level } from './types'

export const LEVEL_5: Level = {
  id: 'level-5',
  title: 'A real signature, byte by byte',
  summary:
    'Inspecting all 7,740 bytes of a real leanSPHINCS signature, stepping through verification, and signing live in your browser.',
  blocks: [
    { kind: 'heading', text: 'Inside all 7,740 bytes' },
    {
      kind: 'prose',
      text: 'Now we can put all the pieces together on real data. Below is the known-answer test vector from leanVM (carried over from EthLib and verified automatically on every build). Byte `i` of its secret seed is `(37i + 11) mod 256` and byte `i` of its message is `(7i + 3) mod 256`. Everything you inspect below is decoded and verified live in your browser using this page’s TypeScript port of the specification.',
    },
    { kind: 'widget', widget: 'signatureMap' },
    { kind: 'heading', text: 'Verification, step by step' },
    {
      kind: 'prose',
      text: 'Verifying a signature walks bottom-up in six steps and halts as soon as any check fails. Click through the steps below to inspect the real intermediate hashes, then try flipping a single bit in different parts of the signature to watch where verification catches the tamper.',
    },
    { kind: 'widget', widget: 'verifier' },
    {
      kind: 'prose',
      text: 'Notice something surprising when you flip bits: almost every tamper fails *early* at the next layer’s codeword check rather than at the final `PK.root` comparison. Why? Because each layer’s 4-byte counter was mined specifically for the exact 16-byte hash produced by the layer below it. Altering a single bit lower down feeds a completely different 16-byte value into the next layer, whose digits have only a 1-in-14,670 chance of still summing to 128 under the original counter. Only tampering with the top layer’s own chain values or Merkle path makes it all the way to the final `PK.root` check, while tampering with `PK.root` itself changes the message digest and trips the bottom layer’s codeword check.',
    },
    { kind: 'heading', text: 'Signing in your browser' },
    {
      kind: 'prose',
      text: `Signing is roughly a thousand times more work than verifying. Starting from nothing but the 32-byte secret seed, the signer rebuilds the top tree to recover \`PK.root\` (needed to compute the message digest), builds the chosen FORS instance plus the bottom and middle trees along \`idx\`, and runs three separate counter searches. For leanVM’s test vector above, signing took ${formatCount(KAT_SIGN_PERMUTATIONS)} Keccak permutations, compared to just 515 to verify.`,
    },
    { kind: 'widget', widget: 'signer' },
    {
      kind: 'prose',
      text: 'Try clicking “Sign” twice without changing the message or seed: you will get the exact same 7,740 bytes every time, because signing is completely deterministic.',
    },
    {
      kind: 'sources',
      sources: [specFile('scheme.rs'), specFile('lib.rs'), TEST_VECTORS],
    },
  ],
  quiz: [
    {
      prompt:
        'Suppose you flip a single bit in one of the bottom layer’s WOTS+C chain values. Where will verification most likely reject the signature?',
      options: [
        {
          text: 'At the bottom layer’s codeword check',
          why: 'The bottom encoding hashes the FORS public key and the bottom counter. Neither changed, so the digits still sum to 128. The flipped chain value instead produces a corrupted bottom leaf and bottom root.',
        },
        {
          text: 'At the middle layer’s codeword check',
          correct: true,
          why: 'The middle layer’s counter was mined for the true bottom root. Fed a corrupted bottom root, its digits only sum to 128 about once in 14,670 tries.',
        },
        {
          text: 'At the final comparison with PK.root',
          why: 'Only changes inside the top layer’s own chain values or Merkle path reach the final root comparison. Earlier corruptions almost always trip the next layer’s codeword check.',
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
          text: 'Because each layer’s one-time key signs a different 16-byte value',
          correct: true,
          why: 'The bottom key signs the FORS public key, the middle key signs the bottom root, and the top key signs the middle root, so each layer needs its own counter search to hit a sum of 128.',
        },
      ],
    },
    {
      prompt:
        'What happens if you sign the exact same message twice with the same secret seed?',
      options: [
        {
          text: 'You get the exact same 7,740 bytes both times',
          correct: true,
          why: 'The randomizer R is derived deterministically from the seed and message, and every counter search picks the smallest valid counter.',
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
