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
  STATEMENTS_SECURITY,
  STATEMENTS_SEED_RECOVERY,
  TEST_VECTORS,
} from './sources'
import type { Level } from './types'

const PINNED_TREE = `https://github.com/ethereum/lean-sphincs/tree/${LEAN_SPHINCS_COMMIT}`
const AXIOMS_CHECK = repoFile('formal/AxiomsCheck.lean').href
const STATEMENTS_CHECK = repoFile('formal/StatementsCheck.lean').href
const SUF_CMA_MODEL = repoFile('formal/Model/SufCma.lean').href
const CHECK_SCRIPT = repoFile('scripts/check.py').href
const REPO_README = repoFile('README.md').href
const PR_74 = 'https://github.com/ethereum/lean-sphincs/pull/74'
const PR_90 = 'https://github.com/ethereum/lean-sphincs/pull/90'
const PR_113 = 'https://github.com/ethereum/lean-sphincs/pull/113'
const PR_120 = 'https://github.com/ethereum/lean-sphincs/pull/120'

export const LEVEL_7: Level = {
  id: 'level-7',
  title: 'What is proved, and what isn’t',
  summary:
    'What ethereum/lean-sphincs’s machine-checked Lean 4 proofs establish, what they assume, and which gaps remain open.',
  blocks: [
    { kind: 'heading', text: 'Lean 4 specification' },
    {
      kind: 'prose',
      text: `In [ethereum/lean-sphincs](https://github.com/ethereum/lean-sphincs), [\`formal/Scheme/Spec.lean\`](${SPEC_FILE.href}) is the normative specification itself, rather than a secondary model written alongside another language. The Python reference signer ([\`evm/sphincs.py\`](${PYTHON_SIGNER.href})) and the pure EVM assembly verifier ([\`evm/src/LeanSphincs.sol\`](${EVM_VERIFIER.href})) follow it definition by definition and are cross-checked against it via known-answer tests in [\`formal/Tests/Spec.lean\`](${TEST_VECTORS.href}) and [\`scripts/check.py\`](${CHECK_SCRIPT}). All theorem names and bounds below match EIP-8141’s pinned 144-bit commit [\`e03316dff0\`](${PINNED_TREE}). Upstream \`main\` has since moved to a 160-bit parameter set in [PR #90](${PR_90}), replaced the Solidity verifier with standalone Geas assembly (~80.9k warm gas on Prague, 80,827 to 80,905 measured) in [PR #120](${PR_120}), and added quantum random permutation model (QRPM) proofs in [PR #113](${PR_113}) ahead of \`hegota-devnet-1\`.`,
    },
    {
      kind: 'prose',
      text: `The formal proofs live in the **random-permutation model**, replacing \`Keccak-f[1600]\` with an ideal random permutation $\\pi$ and its inverse $\\pi^{-1}$ rather than treating Keccak-256 and SHAKE256 as black-box random oracles. Every theorem is kernel-checked using only Lean’s three standard axioms (\`propext\`, \`Classical.choice\`, and \`Quot.sound\`), enforced automatically by [\`AxiomsCheck.lean\`](${AXIOMS_CHECK}) and [\`StatementsCheck.lean\`](${STATEMENTS_CHECK}).`,
    },
    { kind: 'heading', text: 'Proved theorems' },
    {
      kind: 'prose',
      text: 'In the table below, $q$ counts permutation calls to $\\pi$ and $\\pi^{-1}$. Each theorem names a counting mode set listing which calls count toward $q$: `direct` for the adversary’s own queries, plus `keygen`, `signer`, or `verifier` when honest protocol calls are included.',
    },
    {
      kind: 'table',
      headers: ['Claim', 'Theorem'],
      rows: [
        [
          'Single-user strong unforgeability (SUF-CMA) in the RPM: up to 340,000 signatures (standard) or 32,610,000 (automated), an adversary with work $q$ in `{direct, verifier}` forges with probability at most $q \\cdot 2^{-143}$ (or $(q + 829) \\cdot 2^{-143}$ in `{direct}` mode).',
          '`unforgeabilityStandardUsers`, `unforgeabilityAutomatedUsers`',
        ],
        [
          'Multi-user strong unforgeability for up to $2^k$ users: forgery probability at most $q \\cdot 2^{-(143 - k)}$ in `{direct, keygen, signer, verifier}` mode, capping only the forged target user’s signings.',
          '`multiUserUnforgeabilityStandardUsers`, `multiUserUnforgeabilityAutomatedUsers`',
        ],
        [
          'Honest-signature correctness: even for a seed and message chosen by an adversary after $q \\ge 1$ permutation calls, honest signing returns a verifying signature except with probability at most $q^2 / 2^{436}$, the chance a search hits $2^{32}$ attempts.',
          '`correctness`',
        ],
        [
          'Seed-recovery resistance under chosen-message attacks: in `{direct, signer, verifier}` mode with no separate signing cap, recovering any 32-byte seed that re-derives `pk` with work $q \\ge 1$ succeeds with probability at most $q \\cdot 2^{-236}$.',
          '`seedRecoveryStandardUsers`, `seedRecoveryAutomatedUsers`',
        ],
        [
          'Worst-case key generation and verification costs: at most 565,258 (standard) or 144,703,488 (automated) permutation calls for keygen, and at most 829 calls for verification.',
          '`fixedCostsStandardUsers`, `fixedCostsAutomatedUsers`',
        ],
        [
          'Adversarial signing cost: for a message chosen after at most $q$ calls and at most 340,000 (standard) or 32,610,000 (automated) prior signatures, signing finishes within 289,468 (standard) or 297,222 (automated) permutation calls except with probability $(q + 1) \\cdot 2^{-144}$.',
          '`signingCostStandardUsers`, `signingCostAutomatedUsers`',
        ],
        [
          'Model equivalence: the lazy random-permutation oracle used across the proofs is mathematically equivalent to sampling a uniformly random bijection of `KeccakState` up front.',
          '`randomPermutationModelEquiv`',
        ],
      ],
      minWidth: 'min-w-[640px]',
    },
    { kind: 'heading', text: 'Unforgeability bounds' },
    {
      kind: 'prose',
      text: '**Strong unforgeability** means the attacker cannot produce *any* new valid `(message, signature)` pair, not even a second, different signature for a message the key already signed. In the single-user theorems, the counting mode `{direct, verifier}` charges $q$ for the adversary’s own calls to $\\pi$ and $\\pi^{-1}$ plus the 829 calls of the final verification, without charging key generation or honest signing work to $q$. Against an adversary spending $2^{80}$ permutation calls, the winning probability is at most $(2^{80} + 829) / 2^{143} \\approx 2^{-63}$.',
    },
    {
      kind: 'prose',
      text: `At the EIP-8141 pinned commit [\`e03316dff0\`](${PINNED_TREE}), the multi-user theorems prove $143 - k$ bits for up to $2^k$ users in \`{direct, keygen, signer, verifier}\` mode. As [\`formal/SECURITYMODEL.md\`](${SECURITY_MODEL.href}) explains, that $k$-bit loss is a generic hybrid bound: for example, $2^{30}$ users leaves 113 proved bits. On December 11, follow-up commit [\`5790aba116\`](https://github.com/ethereum/lean-sphincs/commit/5790aba116) in [PR #74](${PR_74}) added tighter direct multi-user theorems on the same frozen 144-bit scheme without changing any parameter or signature byte.`,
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
          'The proofs replace `Keccak-f[1600]` with an ideal random permutation. Structural cryptanalysis of concrete Keccak is outside what the Lean proofs can rule out.',
        ],
        [
          'Quantum attackers (at the pinned commit)',
          `The pinned commit [\`e03316dff0\`](${PINNED_TREE}) proves classical adversaries only. On December 17, upstream \`main\` merged [PR #113](${PR_113}) adding single-user and multi-user SUF-CMA proofs in the quantum random permutation model (QRPM) for the 160-bit scheme, including concrete $\\le 1/2$ forgery bounds at quantum depth $q \\le 2^{40}$ with total parallel query slots $P \\cdot q \\le 2^{108}$ (standard) or $2^{107}$ (automated) for a single user, and $P \\cdot q \\le 2^{91}$ or $2^{94}$ for up to $2^{40}$ users (where multi-user $q$ also counts signing requests), assuming at most 130,687 standard or 33,981,680 automated signing requests per forged key.`,
        ],
        [
          'Multi-user pin lag and mixed-profile composition',
          `At the pinned commit [\`e03316dff0\`](${PINNED_TREE}), the multi-user theorem loses $k$ bits for $2^k$ users and assumes all users share one profile. Tighter direct multi-user theorems landed later in [PR #74](${PR_74}). [\`SECURITYMODEL.md\`](${SECURITY_MODEL.href}) sketches how mixed standard and automated users compose with 1 bit of loss, but that composition lemma is not formalized yet.`,
        ],
        [
          'More than 340K / 32.6M signatures (at the pinned 144-bit commit)',
          'At the pinned 144-bit commit, the security theorems stop at 340,000 (standard) and 32,610,000 (automated) signing requests per target key (130,687 and 33,981,680 in the upstream 160-bit scheme). Nothing onchain enforces those limits.',
        ],
        [
          'Implementation equivalence and side channels',
          `The EVM verifier ([\`LeanSphincs.sol\`](${EVM_VERIFIER.href})), Python signer ([\`evm/sphincs.py\`](${PYTHON_SIGNER.href})), and Ethereum client implementations are linked to [\`Spec.lean\`](${SPEC_FILE.href}) via generated tests and known-answer vectors rather than formal code-equivalence proofs. Constant-time signing against timing leaks is also outside the model, while verification touches only public data.`,
        ],
        [
          'Auditing the theorem statements',
          `Lean’s kernel verifies that each proof follows logically from its statement, not that the game matches real-world expectations. Read [\`formal/Model/SufCma.lean\`](${SUF_CMA_MODEL}) and [\`formal/Statements/Security.lean\`](${STATEMENTS_SECURITY.href}) directly.`,
        ],
      ],
      minWidth: 'min-w-[640px]',
    },
    { kind: 'heading', text: 'Independent verification' },
    {
      kind: 'prose',
      text: `You can check out [ethereum/lean-sphincs](https://github.com/ethereum/lean-sphincs) at the commit EIP-8141 pins ([\`e03316dff0\`](${PINNED_TREE})) and run \`cd formal && lake exe cache get && lake build\` to kernel-check every proof, axiom check, statement check, and known-answer test, \`cd evm && forge test\` to test the EVM verifier and measure gas, and \`python3 scripts/check.py\` to confirm all generated files stay consistent. This page’s TypeScript implementation reproduces the [\`formal/Tests/Spec.lean\`](${TEST_VECTORS.href}) key and 5,646-byte signature byte for byte.`,
    },
    {
      kind: 'sources',
      sources: [
        SPEC_FILE,
        FORMAL_README,
        SECURITY_MODEL,
        AUDIT_SCOPE,
        STATEMENTS_SECURITY,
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
