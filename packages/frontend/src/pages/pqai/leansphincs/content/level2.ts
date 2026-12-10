import { specFile, WOTS_C } from './sources'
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
      text: 'The simplest hash-based signature dates back to Leslie Lamport in 1979. For every single bit of a message, the signer generates two random secrets (one representing `0` and one representing `1`) and publishes both of their hashes as the public key. To sign, the signer reveals one secret per bit (the first if the bit is `0`, the second if it is `1`). The verifier hashes each revealed secret and checks that it matches the corresponding hash in the public key.',
    },
    { kind: 'widget', widget: 'lamport' },
    {
      kind: 'prose',
      text: 'To forge a different message, an attacker would need the unrevealed secret for at least one bit where the two messages differ. The catch is size and lifetime: Lamport keys need two hashes per bit (256 hashes for a 128-bit value), and each key can safely sign only **once**. Signing a second message exposes both secrets on every bit where the two messages disagree, letting a forger mix and match secrets to sign new messages.',
    },
    { kind: 'heading', text: 'Compressing with hash chains' },
    {
      kind: 'prose',
      text: 'Winternitz’s improvement shrinks signatures by signing multiple bits per chain. Instead of hashing a secret once, each chain hashes a secret value **three times in a row**, creating four positions: `0` (the raw secret), `1`, `2`, and `3` (the public end of the chain). Only position `3` goes into the public key.',
    },
    {
      kind: 'prose',
      text: 'Now one chain can sign a 2-bit digit `d` (0, 1, 2, or 3). To sign `d = 1`, the signer reveals position `1`, and the verifier hashes it `3 − 1 = 2` more times to check whether it lands on position `3`. leanSPHINCS signs 16-byte (128-bit) values by splitting them into **64 digits** of 2 bits each, using 64 chains.',
    },
    { kind: 'widget', widget: 'singleChain' },
    {
      kind: 'prose',
      text: 'There is a subtle trap, though. Once the signer reveals position `1` on a chain, anyone can hash it forward to compute positions `2` and `3`, forging a valid signature for any *larger* digit on that chain. Standard WOTS+ (used in FIPS 205) plugs this hole by appending extra checksum chains whose digits shrink whenever message digits grow. leanSPHINCS uses a more compact trick called **WOTS+C**: it only ever signs 64-digit strings whose digits add up to exactly **128**, called **codewords**.',
    },
    {
      kind: 'prose',
      text: 'Think of the sum rule like a fixed budget. Because every valid codeword must add up to 128, raising any digit by hashing forward forces you to lower another digit to keep the total at 128, and lowering a digit means walking a hash chain *backward*, which requires inverting Keccak. Try breaking the rule yourself in the toy key below:',
    },
    { kind: 'widget', widget: 'chainForge' },
    {
      kind: 'prose',
      text: 'No two distinct codewords can ever be reached from one another by hashing forward alone: wherever one codeword is higher, it must be lower somewhere else. As a result, an attacker holding one valid signature can only reproduce that exact same signature.',
    },
    { kind: 'heading', text: 'Finding a codeword with a counter' },
    {
      kind: 'prose',
      text: 'Of course, an arbitrary 16-byte value’s digits almost never happen to sum to 128. So the signer does not place the raw value on the chains directly. Instead, it hashes the value together with a 4-byte counter `c` (`c = 0, 1, 2, ...`) and checks the 64 digits of that hash. Random 2-bit digits average `1.5`, so 64 of them average a sum of **96**, and only about **1 in 14,670** hashes sums to exactly **128**. The signer keeps incrementing `c` until it hits a sum of 128, signs those 64 digits, and includes the winning 4-byte counter `c` in the signature.',
    },
    {
      kind: 'prose',
      text: 'Notice how asymmetric the work is: the signer runs roughly 14,670 hashes to find the counter, while every verifier simply plugs in the provided `c` and checks it with a single hash. Run a live counter search on real Keccak in your browser below:',
    },
    { kind: 'widget', widget: 'counterSearch' },
    {
      kind: 'prose',
      text: 'Why choose a target sum of **128** instead of the much more common average of **96**? Because a higher sum shifts hashing work from verifiers onto the signer. On a chain with digit `x`, the verifier walks the remaining `3 − x` steps to reach position `3`, which totals `192 − (digit sum)` steps across all 64 chains. At a sum of 128, every verifier walks **exactly 64 chain steps** instead of 96 on average. The signer pays the counter search once, and every Ethereum node verifying the block saves work.',
    },
    { kind: 'heading', text: 'Still strictly one-time' },
    {
      kind: 'prose',
      text: 'Even with the sum rule, a WOTS+C key must never sign two different values. If it does, a forger sees two positions on every chain and can always start from the *lower* of the two. Those lower positions add up to less than 128, giving the forger free headroom to hash chains forward into brand-new valid codewords (you can test this with the “Key signs a second value” button above). Level 3 shows how leanSPHINCS combines millions of these one-time keys under a single public key.',
    },
    {
      kind: 'sources',
      sources: [WOTS_C, specFile('wots.rs'), specFile('lib.rs')],
    },
  ],
  quiz: [
    {
      prompt:
        'A signature reveals position 1 of a hash chain. Which positions on that chain can anyone now compute?',
      options: [
        {
          text: 'Positions 1, 2, and 3',
          correct: true,
          why: 'Each step forward is a public Keccak call anyone can run. Reaching position 0 would require inverting Keccak.',
        },
        {
          text: 'Only position 1',
          why: 'Hashing is public: anyone can hash position 1 to compute position 2, and hash again to reach position 3.',
        },
        {
          text: 'All four positions, 0 through 3',
          why: 'Position 0 is the secret input whose hash produced position 1, so recovering it means inverting Keccak.',
        },
      ],
    },
    {
      prompt:
        'Why does WOTS+C restrict signatures to digit strings that add up to one fixed total?',
      options: [
        {
          text: 'So every signature takes up the exact same number of bytes',
          why: 'A signature carries one 16-byte hash per chain regardless of the digits, so its byte size never varies.',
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
        'leanSPHINCS sets the target sum to 128, well above the average sum of 96. What does that trade-off accomplish?',
      options: [
        {
          text: 'It makes forging harder because fewer digit strings are valid',
          why: 'Any fixed sum blocks forward-hashing forgeries equally well. Raising the target shifts hashing effort between the signer and the verifier.',
        },
        {
          text: 'Verifiers do less hashing while signers do more',
          correct: true,
          why: 'The verifier walks 3 − x steps per chain, totaling 192 minus the digit sum: 64 steps at a sum of 128 versus 96 at the average. In exchange, the signer tries ~14,670 counters to hit 128.',
        },
        {
          text: 'Signatures shrink because chains end closer to the public key',
          why: 'Each signature still stores one 16-byte value per chain plus the 4-byte counter, no matter what the digits are.',
        },
      ],
    },
    {
      prompt: 'What happens if the same WOTS+C key signs two different values?',
      options: [
        {
          text: 'A forger can start from the lower revealed position on each chain and forge new codewords',
          correct: true,
          why: 'The lower positions across the 64 chains sum to less than 128, giving the attacker room to hash forward to many new digit strings that sum to 128.',
        },
        {
          text: 'Nothing, because the fixed sum rule still prevents any forgery',
          why: 'The sum rule only holds when the attacker starts from a single signature whose positions already sum to 128. Two signatures lower the starting floor below 128.',
        },
        {
          text: 'The secret starting value of every chain is immediately exposed',
          why: 'Only chains where one of the two signatures had digit 0 expose their starting secret. Every other start stays behind at least one hash.',
        },
      ],
    },
  ],
}
