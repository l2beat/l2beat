import {
  AUDIT_SCOPE,
  EVM_VERIFIER,
  FORMAL_README,
  LEAN_SPHINCS_COMMIT,
  PYTHON_SIGNER,
  repoFile,
  SECURITY_MODEL,
  SPEC_FILE,
  STATEMENTS_CORRECTNESS,
  STATEMENTS_COSTS,
  STATEMENTS_QUANTUM_SECURITY,
  STATEMENTS_SECURITY,
  STATEMENTS_SEED_RECOVERY,
  TEST_VECTORS,
} from './sources'
import type { Level } from './types'

const PINNED_TREE = `https://github.com/ethereum/lean-sphincs/tree/${LEAN_SPHINCS_COMMIT}`
const AXIOMS_CHECK = repoFile('formal/AxiomsCheck.lean').href
const STATEMENTS_CHECK = repoFile('formal/StatementsCheck.lean').href
const SUF_CMA_MODEL = repoFile('formal/Model/SufCma.lean').href
const QUANTUM_SUF_CMA_MODEL = repoFile('formal/Model/Quantum/SufCma.lean').href
const CHECK_SCRIPT = repoFile('scripts/check.py').href
const REPO_README = repoFile('README.md').href
const PR_90 = 'https://github.com/ethereum/lean-sphincs/pull/90'
const PR_113 = 'https://github.com/ethereum/lean-sphincs/pull/113'
const PR_120 = 'https://github.com/ethereum/lean-sphincs/pull/120'
const PR_12932 = 'https://github.com/ethereum/EIPs/pull/12932'

export const LEVEL_7: Level = {
  id: 'level-7',
  title: 'What is proved, and what isn’t',
  summary:
    'What ethereum/lean-sphincs’s machine-checked Lean 4 proofs establish, what they assume, and which gaps remain open.',
  blocks: [
    { kind: 'heading', text: 'Lean 4 specification' },
    {
      kind: 'prose',
      text: `In [ethereum/lean-sphincs](https://github.com/ethereum/lean-sphincs), [\`formal/Scheme/Spec.lean\`](${SPEC_FILE.href}) is the normative specification itself, rather than a secondary model written alongside another language. The Python reference signer ([\`evm/sphincs.py\`](${PYTHON_SIGNER.href})) and the standalone Geas EVM assembly verifier ([\`evm/asm/main.eas\`](${EVM_VERIFIER.href}), 10,490 bytes of runtime bytecode, ~80.9k warm gas on Prague, 80,827 to 80,905 measured) follow it definition by definition and are cross-checked against it via known-answer tests in [\`formal/Tests/Spec.lean\`](${TEST_VECTORS.href}) and [\`scripts/check.py\`](${CHECK_SCRIPT}). All theorem names and bounds below match 160-bit commit [\`d06a1ad1e1\`](${PINNED_TREE}), which carries the exact same \`Spec.lean\` as commit \`27c690a4\` in open EIP-8141 [PR #12932](${PR_12932}) alongside the 160-bit parameter bump ([PR #90](${PR_90})), the standalone Geas assembly verifier ([PR #120](${PR_120})), and quantum random permutation model (QRPM) proofs ([PR #113](${PR_113})).`,
    },
    {
      kind: 'prose',
      text: `The formal proofs live in the **random-permutation model** (RPM) and its quantum counterpart (QRPM), replacing \`Keccak-f[1600]\` with an ideal random permutation $\\pi$ and its inverse $\\pi^{-1}$ rather than treating Keccak-256 and SHAKE256 as black-box random oracles. Every theorem is kernel-checked using only Lean’s three standard axioms (\`propext\`, \`Classical.choice\`, and \`Quot.sound\`), enforced automatically by [\`AxiomsCheck.lean\`](${AXIOMS_CHECK}) and [\`StatementsCheck.lean\`](${STATEMENTS_CHECK}).`,
    },
    { kind: 'heading', text: 'Proved theorems' },
    {
      kind: 'prose',
      text: 'In the classical theorems below, $q$ counts permutation calls to $\\pi$ and $\\pi^{-1}$ (plus signing requests when `sign` is in the counting mode). Each theorem names a counting mode set listing which calls count toward $q$: `direct` for the adversary’s own queries, plus `sign`, `signer`, or `verifier` when signing requests or honest protocol calls are included. In the QRPM theorems, each quantum round makes $P$ parallel superposition queries to $\\pi$ or $\\pi^{-1}$, and signing requests are classical. For a single user, $q$ counts only those rounds. For many users, it also counts every signing request.',
    },
    {
      kind: 'table',
      headers: ['Claim', 'Theorem'],
      rows: [
        [
          'Single-user classical strong unforgeability (SUF-CMA) in the RPM: up to 130,687 signing requests (standard) or 33,981,680 (automated), an adversary with work $q \\ge 1$ in `{direct, verifier}` forges with probability at most $q \\cdot 2^{-159}$ (or $(q + 920) \\cdot 2^{-159}$ in `{direct}` mode).',
          '`unforgeabilityStandardUsers`, `unforgeabilityAutomatedUsers`',
        ],
        [
          'Multi-user classical strong unforgeability in `{direct, sign, verifier}` mode: 154, 148, 144, and 140 bits (standard) or 155, 151, 147, and 144 bits (automated) for up to $2^{10}$, $2^{20}$, $2^{30}$, and $2^{40}$ users, counting all signing requests toward $q$ and capping only the forged user’s signings.',
          '`multiUserUnforgeabilityStandardSignMode`, `multiUserUnforgeabilityAutomatedSignMode`',
        ],
        [
          'Single-user quantum strong unforgeability in the QRPM (`{direct}` mode): up to 130,687 (standard) or 33,981,680 (automated) classical signing requests, gives a general $(P, q)$ upper bound and a concrete $\\le 1/2$ guarantee at depth $q \\le 2^{40}$ with $P \\cdot q \\le 2^{108}$ (standard) or $2^{107}$ (automated).',
          '`qrpmUnforgeabilityStandard`, `qrpmUnforgeabilityAutomated`',
        ],
        [
          'Multi-user quantum strong unforgeability in the QRPM (`{direct, sign}` mode): up to $2^{40}$ users and at most 130,687 (standard) or 33,981,680 (automated) signing requests for the forged user, gives a general bound for every $q$ and $P \\ge 1$ and a concrete $\\le 1/2$ guarantee at $q \\le 2^{40}$ with $P \\cdot q \\le 2^{91}$ (standard) or $2^{94}$ (automated), where $q$ counts both quantum rounds and all signing requests.',
          '`multiUserQrpmUnforgeabilityStandard`, `multiUserQrpmUnforgeabilityAutomated`',
        ],
        [
          'Honest-signature correctness: even for a seed and 40-byte message chosen by an adversary after $q \\ge 1$ permutation calls, honest signing returns a verifying signature except with probability at most $q^2 / 2^{436}$, the chance a search hits $2^{32}$ attempts.',
          '`correctness`',
        ],
        [
          'Seed-recovery resistance under chosen-message attacks: in `{direct, signer, verifier}` mode with no separate signing cap, recovering any 32-byte seed that re-derives `pk` with work $q \\ge 1$ succeeds with probability at most $q \\cdot 2^{-236}$.',
          '`seedRecoveryStandardUsers`, `seedRecoveryAutomatedUsers`',
        ],
        [
          'Worst-case key generation and verification costs: at most 628,748 (standard) or 643,825,664 (automated) permutation calls for keygen, and at most 920 calls for verification.',
          '`fixedCostsStandardUsers`, `fixedCostsAutomatedUsers`',
        ],
        [
          'Adversarial signing cost: for a message chosen after at most $q$ calls and at most 130,687 (standard) or 33,981,680 (automated) prior signing requests, signing finishes within 355,857 (standard) or 365,904 (automated) permutation calls except with probability $(q + 1) \\cdot 2^{-160}$.',
          '`signingCostStandardUsers`, `signingCostAutomatedUsers`',
        ],
        [
          'Model equivalence: the lazy random-permutation oracle used across the classical proofs is mathematically equivalent to sampling a uniformly random bijection of `KeccakState` up front.',
          '`randomPermutationModelEquiv`',
        ],
      ],
      minWidth: 'min-w-[640px]',
    },
    { kind: 'heading', text: 'Unforgeability bounds' },
    {
      kind: 'prose',
      text: '**Strong unforgeability** means the attacker cannot produce *any* new valid `(message, signature)` pair, not even a second, different signature for a message the key already signed. In the single-user classical theorems, the counting mode `{direct, verifier}` charges $q$ for the adversary’s own calls to $\\pi$ and $\\pi^{-1}$ plus the 920 calls of the final verification, without charging key generation or honest signing work to $q$. Against a classical adversary spending $2^{80}$ permutation calls, the winning probability is at most $(2^{80} + 920) / 2^{159} \\approx 2^{-79}$.',
    },
    {
      kind: 'prose',
      text: `The multi-user classical theorems are proved directly for many users, which avoids the $k$-bit loss of applying the single-user bound to each of $2^k$ users. Their counting mode \`{direct, sign, verifier}\` charges signing requests for all users to $q$, because an adversary could otherwise request unlimited signatures from users it does not target and weaken the bound for free. Even across $2^{40}$ users (over a trillion keys), the standard profile retains 140 proved classical bits and the automated profile retains 144 proved classical bits. In the QRPM theorems ([\`Statements/QuantumSecurity.lean\`](${STATEMENTS_QUANTUM_SECURITY.href})), $P \\cdot q$ bounds parallel superposition query slots rather than quantum gates, and signing requests remain classical.`,
    },
    { kind: 'heading', text: 'Assumptions and gaps' },
    {
      kind: 'table',
      headers: ['Gap', 'What it means'],
      rows: [
        [
          'Active audit in progress',
          `The [\`ethereum/lean-sphincs\` README](${REPO_README}) explicitly warns that the scheme is under audit and may still change for security reasons. Do not use in production yet.`,
        ],
        [
          'The random-permutation model',
          'Both the classical RPM and quantum QRPM proofs replace `Keccak-f[1600]` with an ideal random permutation. Structural cryptanalysis of concrete Keccak is outside what the Lean proofs can rule out.',
        ],
        [
          'Mixed-profile multi-user composition',
          `Each multi-user theorem assumes every user shares one profile (all standard or all automated). [\`SECURITYMODEL.md\`](${SECURITY_MODEL.href}) sketches how a mix of standard and automated users stays within 1 bit of the weaker profile, provided the query budget also covers generating keys and signing for the other profile’s users. If it does not, more security is lost. That composition lemma is not formalized yet.`,
        ],
        [
          'BUFF properties (message binding)',
          `[\`SECURITYMODEL.md\`](${SECURITY_MODEL.href}) notes that the proofs cover strong unforgeability only, not BUFF properties. In particular, message-bound signatures (MBS) fail well below $2^{100}$ work, so accounts must verify both the expected public key and the full 40-byte message rather than using a signature as a unique identifier.`,
        ],
        [
          'More than 130,687 / 33,981,680 signing requests',
          'Both the classical and quantum security theorems stop at 130,687 (standard) and 33,981,680 (automated) signing requests for the forged key, counting repeats and failed attempts. Nothing onchain enforces those limits.',
        ],
        [
          'Implementation equivalence and side channels',
          `The standalone Geas EVM verifier ([\`evm/asm/main.eas\`](${EVM_VERIFIER.href})), Python signer ([\`evm/sphincs.py\`](${PYTHON_SIGNER.href})), and Ethereum client implementations are linked to [\`Spec.lean\`](${SPEC_FILE.href}) via generated tests and known-answer vectors rather than formal code-equivalence proofs. Constant-time signing against timing leaks is also outside the model, while verification touches only public data.`,
        ],
        [
          'Auditing the theorem statements',
          `Lean’s kernel verifies that each proof follows logically from its statement, not that the game matches real-world expectations. Read [\`formal/Model/SufCma.lean\`](${SUF_CMA_MODEL}), [\`formal/Model/Quantum/SufCma.lean\`](${QUANTUM_SUF_CMA_MODEL}), [\`formal/Statements/Security.lean\`](${STATEMENTS_SECURITY.href}), and [\`formal/Statements/QuantumSecurity.lean\`](${STATEMENTS_QUANTUM_SECURITY.href}) directly.`,
        ],
      ],
      minWidth: 'min-w-[640px]',
    },
    { kind: 'heading', text: 'Independent verification' },
    {
      kind: 'prose',
      text: `You can check out [ethereum/lean-sphincs](https://github.com/ethereum/lean-sphincs) at commit [\`d06a1ad1e1\`](${PINNED_TREE}) and run \`cd formal && lake exe cache get && lake build\` to kernel-check every proof, axiom check, statement check, and known-answer test, \`cd evm && make test\` to check the Geas bytecode, test the EVM verifier and measure gas, and \`python3 scripts/check.py\` to confirm all generated files stay consistent. This page’s TypeScript implementation reproduces the [\`formal/Tests/Spec.lean\`](${TEST_VECTORS.href}) key and 6,772-byte signature byte for byte.`,
    },
    {
      kind: 'sources',
      sources: [
        SPEC_FILE,
        FORMAL_README,
        SECURITY_MODEL,
        AUDIT_SCOPE,
        STATEMENTS_SECURITY,
        STATEMENTS_QUANTUM_SECURITY,
        STATEMENTS_SEED_RECOVERY,
        STATEMENTS_CORRECTNESS,
        STATEMENTS_COSTS,
        EVM_VERIFIER,
        PYTHON_SIGNER,
        {
          label: 'This page’s implementation',
          href: 'https://github.com/l2beat/l2beat/tree/main/packages/frontend/src/pages/pqai/leansphincs/crypto',
        },
      ],
    },
  ],
}
