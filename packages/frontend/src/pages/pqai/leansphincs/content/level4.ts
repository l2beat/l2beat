import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { eip8141 } from '../../article/content/sources'
import { coverBits, coverLifetime, instanceBits, PROVED_LIMITS } from '../cover'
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
    'The few-time signature beneath every bottom leaf, why pruning gives standard keys 8 free defense bits, and the 340K / 32.6M limits.',
  blocks: [
    { kind: 'architecture', focus: 'fors' },
    { kind: 'heading', text: 'Forest of random subsets' },
    {
      kind: 'prose',
      text: 'Directly beneath each of the $2^{28}$ bottom leaves sits a **FORS** instance (“Forest of Random Subsets”), a few-time signature scheme designed to survive signing multiple distinct messages safely.',
    },
    {
      kind: 'prose',
      text: 'How can a hash-based key survive signing more than once when Level 2’s one-time keys break immediately? The trick is **dilution**. A Lamport or WOTS+C key holds only a small number of secrets, so two signatures expose enough pieces for a forger to mix and match right away. A few-time key instead generates a **huge pool of secrets** (16,384 in leanSPHINCS) and reveals only a tiny random subset on each signature (16 secrets, less than 0.1% of the pool). Signing two, four, or even eight distinct messages still leaves almost the entire pool hidden, so security erodes gradually rather than snapping on the second signature.',
    },
    {
      kind: 'prose',
      text: 'To commit to all 16,384 secrets in a single 18-byte public key, one FORS instance organizes them into **16 independent Merkle trees**, each with **1,024 leaves** (height 10), where every leaf is the hash of an 18-byte secret value. Unlike the 18-byte hashes stored inside the signature, such as Merkle nodes and chain values, the message digest is a full 32-byte (256-bit) Keccak-256 output. Its first 160 bits supply 16 numbers of 10 bits each, picking one leaf inside each of the 16 trees, while 28 of the next bits supply `idx`, the 28-bit hypertree address that picks *which* of the $2^{28}$ FORS instances signs this message. The signer reveals those 16 secrets alongside each leaf’s 10 Merkle siblings, together called an **opening**.',
    },
    {
      kind: 'prose',
      text: 'To verify, the verifier hashes each revealed secret into its leaf, climbs all 16 Merkle trees to their roots, and hashes those 16 roots together into a single 18-byte **FORS public key**. That FORS public key is the fixed value signed by the bottom one-time key from Level 3.',
    },
    { kind: 'widget', widget: 'forsAnatomy' },
    { kind: 'heading', text: 'Cover attack' },
    {
      kind: 'prose',
      text: 'Every signature from a FORS instance exposes 16 of its 16,384 secrets. A forger who collects past signatures into a table of revealed leaves can sign a new message whenever a digest lands on an instance whose 16 picked leaves are *all* already in that table. Hunting for such a digest is the **cover attack**.',
    },
    {
      kind: 'prose',
      text: 'After one signature on an instance, only 1 of 1,024 leaves is exposed per tree. Conditional on landing on that instance, a random digest hits only revealed leaves with probability $(1 / 1{,}024)^{16} = 2^{-160}$. Each extra signature on the same instance exposes more leaves and raises that chance. Try it on the miniature FORS instance below:',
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
      text: 'To block precomputed hash collisions and let standard keys steer digests into their pruned subtree, the signer hashes the message with a secret-derived 18-byte **randomizer** `R` and includes `R` in the signature. Because the verifier accepts any `R`, a forger can fix one target message and loop over `R` offline at **one** Keccak-256 call per try, landing on a random FORS instance out of all $2^{28}$ with 16 fresh leaf picks each time. Even without `R`, tweaking message fields like calldata or gas limit allows the same offline grinding.',
    },
    {
      kind: 'prose',
      text: 'For standard keys, **hypertree pruning** turns that into an extra defense. A standard key only signs inside its $2^{20}$ kept instances, so **255 out of 256** random guesses miss the kept slice altogether and land on an untouched instance. That miss factor adds **8 bits** of security, which is why keeping 1/256th of the top tree still preserves 1/96th of the automated budget (340,000 vs 32,610,000) rather than 1/256th.',
    },
    { kind: 'heading', text: 'Signature limits' },
    {
      kind: 'prose',
      text: `We measure security in **bits**, the power of 2 representing how many tries a forger needs while accounting for the unlucky instances that signed more messages than average. Under a Poisson average over random signatures, cover-attack resistance is estimated at **${coverBits(PROVED_LIMITS.standard, 'standard').toFixed(1)} bits** at ${formatNumberWithCommas(PROVED_LIMITS.standard)} standard signatures and **${coverBits(PROVED_LIMITS.automated, 'automated').toFixed(1)} bits** at ${formatNumberWithCommas(PROVED_LIMITS.automated)} automated signatures. In the [Lean 4 security theorems](${STATEMENTS_SECURITY.href}), combining the cover attack with every other path in the random-permutation model proves **143 bits** of single-user strong unforgeability up to those two caps.`,
    },
    { kind: 'widget', widget: 'lifetime' },
    {
      kind: 'prose',
      text: 'Nothing snaps off abruptly at the limit, and neither leanSPHINCS nor Ethereum counts signatures onchain. Past the limit, security erodes quickly as more FORS leaves accumulate in heavily hit instances. Re-signing the exact same message produces the exact same signature and does not consume any of the budget, while distinct messages must be tracked by high-volume signers so they rotate keys in time.',
    },
    {
      kind: 'table',
      headers: [
        'Signing rate',
        'Standard key (340,000)',
        'Automated key (32,610,000)',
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
      text: 'For an individual user signing 10 transactions a day, a standard key lasts over 93 years. High-throughput signers such as paymasters, solvers, or relayers can generate an automated key once in a few seconds on a modern server for 32.6 million signatures and rotate before reaching the cap.',
    },
    { kind: 'heading', text: 'Sixteen FORS trees' },
    {
      kind: 'prose',
      text: `Every FORS tree adds 198 bytes to the signature, from one 18-byte secret plus ten 18-byte siblings, and 11 permutations to verification. Sixteen is the fewest height-10 trees that keep both profiles above 143 bits at their signature limits: dropping to 15 trees would cut the automated cover-attack lifetime from ${formatLarge(coverLifetime('automated', 16))} down to ${formatLarge(coverLifetime('automated', 15))} signatures, and standard from ${formatLarge(coverLifetime('standard', 16))} down to ${formatLarge(coverLifetime('standard', 15))}.`,
    },
    {
      kind: 'sources',
      sources: [
        SPEC_FILE,
        STATEMENTS_SECURITY,
        COST_MODEL,
        HYPERTREE_PRUNING,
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
          text: 'Finding a digest whose 16 chosen leaves were all revealed by earlier signatures',
          correct: true,
          why: 'Each signature exposes more leaves, making it progressively easier for a random digest to land entirely on already-public openings.',
        },
        {
          text: 'Inverting leaf hashes to recover unrevealed FORS secrets',
          why: 'Inverting an 18-byte hash costs ~$2^{144}$ work regardless of how many signatures have been made, so the signature limit does not govern it.',
        },
      ],
    },
    {
      prompt:
        'A standard key only uses 1/256th of the hypertree’s FORS instances. Why does its signature limit drop by only 96× instead of 256×?',
      options: [
        {
          text: 'Because 255 out of 256 random forgery attempts miss the kept subtree completely',
          correct: true,
          why: 'Those misses land on unused surrogate subtrees where zero leaves were ever revealed, adding 8 bits of defense that partially offset the smaller kept slice.',
        },
        {
          text: 'Because standard keys use 24 FORS trees instead of 16',
          why: 'Both profiles use the exact same 16×10 FORS parameters and identical verifier.',
        },
        {
          text: 'Because the verifier rejects any signature with a top leaf above 1,023',
          why: 'The verifier does not know which profile generated the key and accepts any top leaf up to $2^{18} - 1$.',
        },
      ],
    },
    {
      prompt:
        'A busy paymaster keeps signing distinct messages with the same automated key past 32,610,000 signatures. What happens?',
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
          why: 'Random hashing creates collisions across the $2^{28}$ instances, and once instances sign multiple messages the cover attack steadily gains ground.',
        },
      ],
    },
  ],
}
