import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { eip8141, pr } from '../../article/content/sources'
import { coverBits, coverLifetime, instanceBits, PROVED_LIMITS } from '../cover'
import { AUTOMATED_KEYGEN_PERMUTATIONS, laptopTime } from '../crypto/cost'
import { formatDuration, formatLarge, pow2 } from '../format'
import {
  COST_MODEL,
  HYPERTREE_PRUNING,
  SPEC_FILE,
  STATEMENTS_SECURITY,
} from './sources'
import type { Level } from './types'

const RATES: { label: string; perSecond: number }[] = [
  { label: '10 a day', perSecond: 10 / 86_400 },
  { label: '100 a day', perSecond: 100 / 86_400 },
  { label: '1 a minute', perSecond: 1 / 60 },
  { label: '1 a second', perSecond: 1 },
  { label: '10 a second', perSecond: 10 },
]

export const LEVEL_4: Level = {
  id: 'level-4',
  title: 'FORS and signature limits',
  summary:
    'The few-time signature beneath every bottom leaf, why pruning gives standard keys 10 free defense bits, and the 130.7K / 34.0M limits.',
  blocks: [
    { kind: 'architecture', focus: 'fors' },
    { kind: 'heading', text: 'Forest of random subsets' },
    {
      kind: 'prose',
      text: 'Directly beneath each of the $2^{30}$ bottom leaves sits a **FORS** instance (“Forest of Random Subsets”), a few-time signature scheme designed to survive signing multiple distinct messages safely.',
    },
    {
      kind: 'prose',
      text: 'How can a hash-based key survive signing more than once when Level 2’s one-time keys break immediately? The trick is **dilution**. A Lamport or WOTS+C key holds only a small number of secrets, so two signatures expose enough pieces for a forger to mix and match right away. A few-time key instead generates a **huge pool of secrets** (17,408 in leanSPHINCS) and reveals only a tiny random subset on each signature (17 secrets, less than 0.1% of the pool). Signing two, four, or even eight distinct messages still leaves almost the entire pool hidden, so security erodes gradually rather than snapping on the second signature.',
    },
    {
      kind: 'prose',
      text: 'To commit to all 17,408 secrets in a single 20-byte public key, one FORS instance organizes them into **17 independent Merkle trees**, each with **1,024 leaves** (height 10), where every leaf is the hash of a 20-byte secret value. Unlike the 20-byte hashes stored inside the signature, such as Merkle nodes and chain values, the message digest is a full 32-byte (256-bit) Keccak-256 output. Its first 170 bits supply 17 numbers of 10 bits each, picking one leaf inside each of the 17 trees, while 30 of the next bits supply `idx`, the 30-bit hypertree address that picks *which* of the $2^{30}$ FORS instances signs this message. The signer reveals those 17 secrets alongside each leaf’s 10 Merkle siblings, together called an **opening**.',
    },
    {
      kind: 'prose',
      text: 'To verify, the verifier hashes each revealed secret into its leaf, climbs all 17 Merkle trees to their roots, and hashes those 17 roots together into a single 20-byte **FORS public key**. That FORS public key is the fixed value signed by the bottom one-time key from Level 3.',
    },
    { kind: 'widget', widget: 'forsAnatomy' },
    { kind: 'heading', text: 'Cover attack' },
    {
      kind: 'prose',
      text: 'Every signature from a FORS instance exposes 17 of its 17,408 secrets. A forger who collects past signatures into a table of revealed leaves can sign a new message whenever a digest lands on an instance whose 17 picked leaves are *all* already in that table. Hunting for such a digest is the **cover attack**.',
    },
    {
      kind: 'prose',
      text: 'After one signature on an instance, only 1 of 1,024 leaves is exposed per tree. Conditional on landing on that instance, a random digest hits only revealed leaves with probability $(1 / 1{,}024)^{17} = 2^{-170}$. Each additional signature on the same instance can expose more leaves and raise that chance. Try it on the miniature FORS instance below:',
    },
    { kind: 'widget', widget: 'forsCover' },
    {
      kind: 'table',
      headers: [
        'Signatures from one instance',
        'Chance a random digest hits only revealed leaves',
      ],
      rows: [1, 2, 4, 8, 16, 32].map((r) => [
        String(r),
        `1 in ${pow2(Math.round(instanceBits(r)))}`,
      ]),
      numericFrom: 1,
    },
    {
      kind: 'prose',
      text: 'To block precomputed hash collisions and let standard keys steer digests into their pruned subtree, the signer hashes the message with a secret-derived 20-byte **randomizer** `R` and includes `R` in the signature. Because the verifier accepts any `R`, a forger can fix one target message and loop over `R` offline at **one** Keccak-256 call per try, landing on a random FORS instance out of all $2^{30}$ with 17 fresh leaf picks each time. Even without `R`, tweaking message fields like calldata or gas limit allows the same offline grinding.',
    },
    {
      kind: 'prose',
      text: 'For standard keys, **hypertree pruning** turns that into an extra defense. A standard key only signs inside its $2^{20}$ kept instances, so **1,023 out of 1,024** random guesses miss the kept slice altogether and land on an untouched instance. That miss factor adds **10 bits** of security, which is why keeping 1/1,024th of the top tree still preserves 1/260th of the automated budget (130,687 vs 33,981,680) rather than 1/1,024th.',
    },
    { kind: 'heading', text: 'Signature limits' },
    {
      kind: 'prose',
      text: `We measure security in **bits**, the power of 2 representing how many tries a forger needs while accounting for the unlucky instances that signed more messages than average. Under a Poisson average over random signatures, cover-attack resistance is estimated at **${coverBits(PROVED_LIMITS.standard, 'standard').toFixed(1)} bits** at ${formatNumberWithCommas(PROVED_LIMITS.standard)} standard signatures and **${coverBits(PROVED_LIMITS.automated, 'automated').toFixed(1)} bits** at ${formatNumberWithCommas(PROVED_LIMITS.automated)} automated signatures. In the [Lean 4 security theorems](${STATEMENTS_SECURITY.href}), combining the cover attack with every other path in the random-permutation model proves **159 bits** of single-user strong unforgeability up to those two caps.`,
    },
    { kind: 'widget', widget: 'lifetime' },
    {
      kind: 'prose',
      text: 'Nothing snaps off abruptly at the limit, and neither leanSPHINCS nor Ethereum counts signatures onchain. Past the limit, security erodes quickly as more FORS leaves accumulate in heavily hit instances. In the Lean 4 security theorems, every signing request counts toward the cap, including repeats and failed attempts, even though deterministic re-signing of the exact same message outputs identical bytes. Signers must track requests across devices and rotate keys in time.',
    },
    {
      kind: 'table',
      headers: [
        'Signing rate',
        'Standard key (130,687)',
        'Automated key (33,981,680)',
      ],
      rows: RATES.map((r) => [
        r.label,
        formatDuration(PROVED_LIMITS.standard / r.perSecond),
        formatDuration(PROVED_LIMITS.automated / r.perSecond),
      ]),
      numericFrom: 1,
    },
    {
      kind: 'prose',
      text: `For an individual user signing 10 transactions a day, a standard key lasts over 35 years. High-throughput signers such as paymasters, solvers, or relayers can generate an automated key once, in about ${laptopTime(AUTOMATED_KEYGEN_PERMUTATIONS)} of hashing on one laptop core, for 34.0 million signatures and rotate before reaching the cap.`,
    },
    { kind: 'heading', text: 'Seventeen FORS trees' },
    {
      kind: 'prose',
      text: `Every FORS tree adds 220 bytes to the signature, from one 20-byte secret plus ten 20-byte siblings, and 11 permutations to verification. Seventeen is the fewest height-10 trees that keep both profiles above 159 bits at their signature limits: dropping to 16 trees would cut the automated cover-attack lifetime from ${formatLarge(coverLifetime('automated', 17))} down to ${formatLarge(coverLifetime('automated', 16))} signatures, and standard from ${formatLarge(coverLifetime('standard', 17))} down to ${formatLarge(coverLifetime('standard', 16))}.`,
    },
    {
      kind: 'sources',
      sources: [
        SPEC_FILE,
        STATEMENTS_SECURITY,
        COST_MODEL,
        HYPERTREE_PRUNING,
        eip8141('leanSPHINCS signature limit', 'leansphincs-signature-limit'),
        pr(12932),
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
          text: 'Finding a digest whose 17 chosen leaves were all revealed by earlier signatures',
          correct: true,
          why: 'Each additional signature can expose more leaves, making it progressively easier for a random digest to land entirely on already-public openings.',
        },
        {
          text: 'Inverting leaf hashes to recover unrevealed FORS secrets',
          why: 'Inverting a 20-byte hash costs ~$2^{160}$ work regardless of how many signatures have been made, so the signature limit does not govern it.',
        },
      ],
    },
    {
      prompt:
        'A standard key only uses 1/1,024th of the hypertree’s FORS instances. Why does its signature limit drop by only 260× instead of 1,024×?',
      options: [
        {
          text: 'Because 1,023 out of 1,024 random forgery attempts miss the kept subtree completely',
          correct: true,
          why: 'Those misses land on unused surrogate subtrees where zero leaves were ever revealed, adding 10 bits of defense that partially offset the smaller kept slice.',
        },
        {
          text: 'Because standard keys use 24 FORS trees instead of 17',
          why: 'Both profiles use the exact same 17×10 FORS parameters and identical verifier.',
        },
        {
          text: 'Because the verifier rejects any signature with a top leaf above 1,023',
          why: 'The verifier does not know which profile generated the key and accepts any top leaf up to $2^{20} - 1$.',
        },
      ],
    },
    {
      prompt:
        'A busy paymaster keeps signing distinct messages with the same automated key past 33,981,680 signatures. What happens?',
      options: [
        {
          text: 'Its signatures keep verifying normally, while its security steadily degrades',
          correct: true,
          why: 'Nothing stops signing onchain, and past the proved cap the Lean unforgeability bound no longer applies as revealed FORS leaves accumulate, even though seed-recovery resistance still holds.',
        },
        {
          text: 'Ethereum rejects signatures past the cap automatically',
          why: 'Neither leanSPHINCS nor Ethereum tracks signature counts, so the signer must count and rotate keys itself.',
        },
        {
          text: 'Nothing changes, because each FORS instance is only used once',
          why: 'Random hashing creates collisions across the $2^{30}$ instances, and once instances sign multiple messages the cover attack steadily gains ground.',
        },
      ],
    },
  ],
}
