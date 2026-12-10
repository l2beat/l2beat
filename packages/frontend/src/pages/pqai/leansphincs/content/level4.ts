import { eip8141 } from '../../content/eip8141'
import { formatCount } from '../../format'
import {
  coverBits,
  coverLifetime,
  instanceBits,
  PROVED_LIFETIME,
} from '../cover'
import { SIGNATURE_LIMIT } from '../crypto/constants'
import { formatDuration, formatLarge, pow2 } from '../format'
import { NOTE, specFile } from './sources'
import type { Level } from './types'

const bitsAt = (exponent: number) => coverBits(2 ** exponent)
const whole = (bits: number) => Math.floor(bits)

const RATES: { label: string; perSecond: number }[] = [
  { label: '100 a day', perSecond: 100 / 86_400 },
  { label: '1 a minute', perSecond: 1 / 60 },
  { label: '1 a second', perSecond: 1 },
  { label: '10 a second', perSecond: 10 },
  { label: '100 a second', perSecond: 100 },
]

export const LEVEL_4: Level = {
  id: 'level-4',
  title: 'FORS and the $2^{30}$ limit',
  summary:
    'The few-time signature sitting beneath every bottom leaf, and why each key must stop at $2^{30}$ signatures.',
  blocks: [
    { kind: 'architecture', focus: 'fors' },
    { kind: 'heading', text: 'A forest of random subsets' },
    {
      kind: 'prose',
      text: 'Directly beneath each of the $2^{26}$ bottom leaves sits a **FORS** instance (“Forest of Random Subsets”), a few-time signature scheme designed to survive signing multiple distinct messages safely.',
    },
    {
      kind: 'prose',
      text: 'One FORS instance consists of **24 independent Merkle trees**, each with **1,024 leaves** (height 10), where every leaf is the hash of a secret value (24,576 secrets in all). When signing a message, its digest supplies 24 numbers of 10 bits each, picking one leaf inside each of the 24 trees. The signer reveals those 24 secrets alongside each leaf’s 10 Merkle siblings (together called an **opening**).',
    },
    {
      kind: 'prose',
      text: 'To verify, the verifier hashes each revealed secret into its leaf, climbs all 24 Merkle trees to their roots, and hashes those 24 roots together into a single 16-byte **FORS public key**. That FORS public key is the fixed value signed by the bottom one-time key from Level 3.',
    },
    { kind: 'heading', text: 'The cover attack' },
    {
      kind: 'prose',
      text: 'Every signature from a FORS instance exposes 24 of its 24,576 secrets. A forger can sign a new message using that instance whenever they find a digest whose 24 chosen leaves have *all* been revealed by earlier signatures, because the forger already possesses every secret and sibling needed to assemble a valid opening. Searching for such a digest is called the **cover attack**.',
    },
    {
      kind: 'prose',
      text: 'After a single signature, only 1 of 1,024 leaves is exposed in each tree, so the probability that a random digest hits revealed leaves in all 24 trees is $(1 / 1{,}024)^{24} = 1$ in $2^{240}$. Each additional signature on the same FORS instance exposes more leaves and steadily raises that probability. Try signing a few messages and attempting forgeries on the miniature FORS instance below:',
    },
    { kind: 'widget', widget: 'forsCover' },
    {
      kind: 'table',
      headers: [
        'Signatures from one instance',
        'Chance a random digest hits only revealed leaves',
      ],
      rows: [1, 2, 4, 8, 16, 32, 64].map((r) => [
        String(r),
        `1 in ${pow2(Math.round(instanceBits(r)))}`,
      ]),
      numericFrom: 1,
    },
    { kind: 'heading', text: 'Why the randomizer R lets a forger grind' },
    {
      kind: 'prose',
      text: 'To compute the message digest, the signer hashes the message and public key together with a 16-byte **randomizer** \`R\`, and includes \`R\` inside the signature. Because the verifier has no way to check how \`R\` was generated, a forger is free to try as many \`(R, message)\` pairs as they have compute to burn. Each attempt costs just the two Keccak calls needed to compute a digest and lands on a random FORS instance with 24 random leaf picks.',
    },
    {
      kind: 'prose',
      text: `When a key signs $N$ distinct messages across ${pow2(26)} FORS instances, signatures do not distribute evenly: by chance, some instances get hit far more often than the average of $N / 2^{26}$. Those heavily used instances have many more revealed leaves, so most successful cover-attack attempts happen there.`,
    },
    { kind: 'heading', text: 'Security bits and the $2^{30}$ ceiling' },
    {
      kind: 'prose',
      text: `We measure security in **bits**, the power of 2 representing how many tries a forger needs, taking into account that some instances have signed more than others. Against the cover attack, a key at ${pow2(30)} signatures maintains **${coverBits(SIGNATURE_LIMIT).toFixed(1)} bits** of security. leanVM’s formal theorem proves 127 bits for up to ${formatCount(PROVED_LIFETIME)} signatures (for a single key, in the random-permutation model, detailed in Level 7), and the crate sets the operational ceiling at ${pow2(30)}. Beyond 128 bits, cheaper attacks such as brute-forcing a single 16-byte hash dominate anyway, so extra bits against the cover attack buy nothing.`,
    },
    { kind: 'widget', widget: 'lifetime' },
    {
      kind: 'prose',
      text: `Nothing snaps off abruptly at ${pow2(30)} signatures, but security erodes rapidly past it, losing roughly **20 bits every time you double** the signature count (${whole(bitsAt(32))} bits at ${pow2(32)} signatures, ${whole(bitsAt(34))} bits at ${pow2(34)}). Because neither leanVM nor the Ethereum protocol tracks signature counts, high-volume signers must count distinct messages themselves and rotate keys before reaching the ceiling. Re-signing the exact same message produces the exact same signature and does not consume any of the budget.`,
    },
    {
      kind: 'table',
      headers: ['Signing rate', `Time to reach ${pow2(30)} signatures`],
      rows: RATES.map((r) => [
        r.label,
        formatDuration(SIGNATURE_LIMIT / r.perSecond),
      ]),
      numericFrom: 1,
    },
    {
      kind: 'prose',
      text: 'For an individual user, $2^{30}$ signatures is practically unreachable. EIP-8141 specifically flags high-throughput signers, such as a paymaster signing every sponsored transaction, as accounts that must count their signatures and rotate keys in time.',
    },
    { kind: 'heading', text: 'Why 24 trees of height 10' },
    {
      kind: 'prose',
      text: `Every FORS tree adds 176 bytes to the signature (one 16-byte secret plus ten 16-byte siblings) and 11 permutations to verification. Twenty-four is the fewest height-10 trees that keep cover-attack security above 127 bits at ${pow2(30)} signatures: dropping to 23 trees would fall to 127 bits after only about ${formatLarge(coverLifetime(23))} signatures.`,
    },
    {
      kind: 'sources',
      sources: [
        specFile('fors.rs'),
        specFile('lib.rs'),
        NOTE,
        eip8141('leanSPHINCS signature limit', 'leansphincs-signature-limit'),
      ],
    },
  ],
  quiz: [
    {
      prompt:
        'Which attack on FORS gets cheaper with every distinct message the key signs?',
      options: [
        {
          text: 'Replaying an earlier signature directly on a different message',
          why: 'Replaying never works: a new message hashes to a new digest, selecting different leaves and almost always a different FORS instance.',
        },
        {
          text: 'Finding a digest whose 24 chosen leaves were all revealed by earlier signatures',
          correct: true,
          why: 'Each signature exposes more leaves, making it progressively easier for a random digest to land entirely on already-public openings.',
        },
        {
          text: 'Inverting leaf hashes to recover unrevealed FORS secrets',
          why: 'Inverting a 16-byte hash costs ~$2^{128}$ work regardless of how many signatures have been made, so the $2^{30}$ limit does not govern it.',
        },
      ],
    },
    {
      prompt:
        'The verifier never checks how the randomizer R was generated. What does that allow a forger to do?',
      options: [
        {
          text: 'Directly aim for whichever FORS instance and leaves they want',
          why: 'R is hashed through Keccak alongside the message and public key, so the forger cannot aim. Each attempt lands at random.',
        },
        {
          text: 'Nothing, because the verifier checks R against the secret key',
          why: 'The verifier only holds the public key, so it cannot verify how R was constructed.',
        },
        {
          text: 'Grind through many (R, message) pairs, getting a fresh random draw each time',
          correct: true,
          why: 'Each trial costs just two Keccak calls to compute the digest, landing on a random instance and leaves, which is why cover-attack security is measured in number of tries.',
        },
      ],
    },
    {
      prompt:
        'A busy paymaster keeps signing distinct messages with the same key past $2^{30}$ signatures. What happens?',
      options: [
        {
          text: 'Its signatures keep verifying normally, while its security steadily degrades',
          correct: true,
          why: `Nothing stops it onchain, and every doubling of signatures costs ~20 bits of security. At ${pow2(32)} signatures a forger needs ~${pow2(whole(bitsAt(32)))} tries, a mark a 100 sig/s signer hits in about ${(2 ** 32 / 100 / 86_400 / 365.25).toFixed(1)} years.`,
        },
        {
          text: 'Signing refuses to run until the paymaster rotates to a new key',
          why: 'Neither leanVM nor Ethereum tracks signature counts, so the signer must enforce the cap itself.',
        },
        {
          text: 'Nothing changes, because each FORS instance is only used once',
          why: `Because ${pow2(30)} messages scatter randomly over ${pow2(26)} instances, each instance signs 16 messages on average, and some sign many more.`,
        },
      ],
    },
  ],
}
