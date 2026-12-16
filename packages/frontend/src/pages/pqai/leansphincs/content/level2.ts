import { FIPS_205, SPEC_FILE, WOTS_C } from './sources'
import type { Level } from './types'

export const LEVEL_2: Level = {
  id: 'level-2',
  title: 'Signing once with hashes',
  summary:
    'How revealing hash preimages signs a single message: Lamport keys, Winternitz chains, and WOTS+C.',
  blocks: [
    { kind: 'architecture', focus: 'wots' },
    { kind: 'heading', text: 'Starting simple: Lamport signatures' },
    {
      kind: 'prose',
      text: 'The simplest hash-based signature dates back to Leslie Lamport in 1979. For every single bit of a message, the signer generates two random secrets (one for `0` and one for `1`) and publishes both of their hashes as the public key. To sign, the signer reveals one secret per bit, choosing the first if the bit is `0` or the second if it is `1`. The verifier hashes each revealed secret and checks that it matches the corresponding hash in the public key.',
    },
    { kind: 'widget', widget: 'lamport' },
    {
      kind: 'prose',
      text: 'To forge a different message, an attacker would need the unrevealed secret for at least one bit where the two messages differ. The catch is size and lifetime: Lamport keys need two hashes per bit (288 hashes for a 144-bit value), and each key can safely sign only **once**. Signing a second message exposes both secrets on every bit where the two messages disagree, letting a forger mix and match secrets to sign new messages.',
    },
    { kind: 'heading', text: 'Compressing with hash chains' },
    {
      kind: 'prose',
      text: 'Winternitz’s improvement shrinks signatures by signing multiple bits per chain. Instead of hashing a secret once, each chain in leanSPHINCS hashes a secret value **15 times in a row**, creating **16 positions**: `0` (the raw secret), `1` through `14`, and `15` (the public end of the chain). Only position `15` goes into the public key.',
    },
    {
      kind: 'prose',
      text: 'Now one chain signs a 4-bit digit `d` from `0` to `15`. To sign `d = 9`, the signer reveals position `9`, and the verifier hashes it `15 − 9 = 6` more times to check whether it lands on position `15`. Each one-time key in leanSPHINCS signs an 18-byte internal hash (144 bits), such as a tree root or FORS public key, by splitting it into **36 digits** of 4 bits each across **36 chains**. Revealing one 18-byte hash per chain gives `36 × 18 = 648` bytes of chain values.',
    },
    { kind: 'widget', widget: 'singleChain' },
    {
      kind: 'prose',
      text: `There is a subtle trap, though. Once the signer reveals position \`9\` on a chain, anyone can hash it forward to compute positions \`10\` through \`15\`, forging a valid signature for any *larger* digit on that chain. Standard WOTS+ (used in [FIPS 205](${FIPS_205.href})) plugs this hole by appending extra checksum chains whose digits shrink whenever message digits grow. leanSPHINCS uses a more compact trick called [**WOTS+C**](${WOTS_C.href}): it only ever signs 36-digit strings whose digits add up to exactly **340**, called **codewords**.`,
    },
    {
      kind: 'prose',
      text: 'Think of the sum rule like a fixed budget. Because every valid codeword must add up to 340, raising any digit by hashing forward forces you to lower another digit to keep the total at 340, and lowering a digit means walking a hash chain *backward*, which requires inverting Keccak. Try breaking the rule yourself in the miniature 8-chain toy key below:',
    },
    { kind: 'widget', widget: 'chainForge' },
    {
      kind: 'prose',
      text: 'No two distinct codewords can ever be reached from one another by hashing forward alone: wherever one codeword is higher, it must be lower somewhere else. As a result, an attacker holding one valid signature can only reproduce that exact same signature.',
    },
    { kind: 'heading', text: 'Finding a codeword with a counter' },
    {
      kind: 'prose',
      text: 'Of course, an arbitrary 18-byte value’s digits almost never happen to sum to 340. So the signer does not place the raw value on the chains directly. Instead, it hashes the value together with a 4-byte counter `c` (`c = 0, 1, 2, ...`) and checks the 36 base-16 digits of the first 18 bytes of that hash. Random 4-bit digits average `7.5`, so 36 of them average a sum of **270**, and only about **1 in 1,719** hashes sums to exactly **340**. The signer keeps incrementing `c` until it hits a sum of 340, signs those 36 digits, and includes the winning 4-byte counter `c` in the signature, bringing each one-time signature to `648 + 4 = 652` bytes. Across all $2^{32}$ values of a 4-byte counter, roughly 2.5 million hit 340 on average, so running out of counters has probability about $2^{-3{,}605{,}284}$, like picking the same atom in the observable universe 13,500 times in a row.',
    },
    {
      kind: 'prose',
      text: 'Notice how asymmetric the work is: the signer runs roughly 1,719 hashes to find the counter, while every verifier simply plugs in the provided `c` and checks it with a single hash. Run a live counter search on real Keccak-256 in your browser below:',
    },
    { kind: 'widget', widget: 'counterSearch' },
    {
      kind: 'prose',
      text: 'Why choose a target sum of **340** instead of the much more common average of **270**? Because a higher sum shifts hashing work from verifiers onto the signer. On a chain with digit `x`, the verifier walks the remaining `15 − x` steps to reach position `15`, which totals `36 × 15 − (digit sum) = 540 − (digit sum)` steps across all 36 chains. At a sum of 340, every verifier walks **exactly 200 chain steps** instead of 270 on average. The signer pays the counter search once, and every Ethereum node verifying the block saves 70 hashes per layer.',
    },
    { kind: 'heading', text: 'Still strictly one-time' },
    {
      kind: 'prose',
      text: 'Even with the sum rule, a WOTS+C key must never sign two different values. If it does, a forger sees two positions on every chain and can always start from the *lower* of the two. Those lower positions add up to less than 340, giving the forger free headroom to hash chains forward into brand-new valid codewords. You can test this with the “Key signs a second value” toggle in the toy key above. Level 3 shows how leanSPHINCS combines millions of these one-time keys under a single public key.',
    },
    {
      kind: 'sources',
      sources: [WOTS_C, SPEC_FILE],
    },
  ],
  quiz: [
    {
      prompt:
        'A signature reveals position 9 of a 16-position hash chain (0 through 15). Which positions on that chain can anyone now compute?',
      options: [
        {
          text: 'Positions 9 through 15',
          correct: true,
          why: 'Each step forward is a public Keccak call anyone can run. Reaching positions 0 through 8 would require inverting Keccak.',
        },
        {
          text: 'Only position 9',
          why: 'Hashing is public: anyone can hash position 9 forward step by step all the way to position 15.',
        },
        {
          text: 'All 16 positions, 0 through 15',
          why: 'Positions below 9 are secret preimages that produced position 9, so recovering them means inverting Keccak.',
        },
      ],
    },
    {
      prompt:
        'Why does WOTS+C restrict signatures to digit strings that add up to one fixed total?',
      options: [
        {
          text: 'So every signature takes up the exact same number of bytes',
          why: 'A signature carries one 18-byte hash per chain regardless of the digits, so its byte size never varies.',
        },
        {
          text: 'So the verifier can skip checking some of the chains',
          why: 'The verifier still walks every chain to its end. The fixed sum locks in the total number of steps, not which chains run.',
        },
        {
          text: 'So raising any digit forces another digit down',
          correct: true,
          why: 'Lowering a digit means walking a hash chain backward. Because every distinct codeword has at least one digit lower than the signed codeword, no forgery can be reached by hashing forward.',
        },
      ],
    },
    {
      prompt:
        'leanSPHINCS sets the target sum to 340, well above the average sum of 270. What does that trade-off accomplish?',
      options: [
        {
          text: 'It makes forging harder because fewer digit strings are valid',
          why: 'Any fixed sum blocks forward-hashing forgeries equally well. Raising the target shifts hashing effort between the signer and the verifier.',
        },
        {
          text: 'Verifiers do less hashing while signers do more',
          correct: true,
          why: 'The verifier walks 15 − x steps per chain, totaling 540 minus the digit sum: 200 steps at a sum of 340 versus 270 at the average. In exchange, the signer tries ~1,719 counters to hit 340.',
        },
        {
          text: 'Signatures shrink because chains end closer to the public key',
          why: 'Each signature still stores one 18-byte value per chain plus the 4-byte counter, no matter what the digits are.',
        },
      ],
    },
    {
      prompt: 'What happens if the same WOTS+C key signs two different values?',
      options: [
        {
          text: 'A forger can start from the lower revealed position on each chain and forge new codewords',
          correct: true,
          why: 'The lower positions across the 36 chains sum to less than 340, giving the attacker room to hash forward to many new digit strings that sum to 340.',
        },
        {
          text: 'Nothing, because the fixed sum rule still prevents any forgery',
          why: 'The sum rule only holds when the attacker starts from a single signature whose positions already sum to 340. Two signatures lower the starting floor below 340.',
        },
        {
          text: 'The secret starting value of every chain is immediately exposed',
          why: 'Only chains where one of the two signatures had digit 0 expose their starting secret. Every other start stays behind at least one hash.',
        },
      ],
    },
  ],
}
