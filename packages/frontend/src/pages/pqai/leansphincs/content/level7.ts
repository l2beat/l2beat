import {
  FORMAL_LIMITATIONS,
  FORMAL_README,
  NOTE,
  proofFile,
  SPEC_README,
} from './sources'
import type { Level } from './types'

export const LEVEL_7: Level = {
  id: 'level-7',
  title: 'What is proved, and what isn’t',
  summary:
    'What leanVM’s machine-checked Lean 4 proofs establish, what they assume, and which gaps remain open.',
  blocks: [
    { kind: 'heading', text: 'Rust spec crate and Lean 4 proofs side by side' },
    {
      kind: 'prose',
      text: 'In `leanEthereum/leanVM`, the normative specification that EIP-8141 pins is the `crates/lean_sphincs` Rust crate, while the security proofs live alongside it in `formal/lean_sphincs` and `formal/Statement/LeanSphincs.lean`. The Lean suite models the exact key-generation, signing, and verification calls in the **random-permutation model**, replacing `Keccak-f[1600]` with an ideal random permutation $\\pi$ and its inverse $\\pi^{-1}$ rather than treating Keccak as an unstructured random oracle.',
    },
    { kind: 'heading', text: 'What is proved' },
    {
      kind: 'table',
      headers: ['Claim', 'Source'],
      rows: [
        [
          'Strong unforgeability in the random-permutation model: an adversary making at most $q$ calls of $\\pi$ and $\\pi^{-1}$ itself and up to 1,182,000,000 signing requests forges with probability at most $(q + 2^{19}) \\cdot 2^{-127}$.',
          '`Sphincs.leanSphincsStronglyUnforgeable`',
        ],
        [
          'Random-oracle unforgeability at the deployed $h = 26$ layered configuration: $(q + 265{,}072) / 2^{127}$ for an adversary’s own query budget $q$, lifted to the random-permutation model via sponge indifferentiability.',
          '`FORS.Lifetimes.h26_layered_adversary`',
        ],
        [
          'Formal transport from the abstract FORS and hypertree model to the concrete Lean specification of leanSPHINCS keys, signatures, and hash calls.',
          '`Sphincs.Model.stronglyUnforgeableAdv_of_model`',
        ],
        [
          'Compile-time crate assertions locking in the 32-byte public key, 7,740-byte signature, and exact 515 Keccak permutations per valid verification.',
          '`crates/lean_sphincs/src/lib.rs`',
        ],
      ],
      minWidth: 'min-w-[640px]',
    },
    { kind: 'heading', text: 'Reading the unforgeability bound carefully' },
    {
      kind: 'prose',
      text: '**Strong unforgeability** means the attacker cannot produce *any* new valid `(message, signature)` pair, not even a second, different signature for a message the key already signed. In `Sphincs.leanSphincsStronglyUnforgeable`, the budget $q$ counts only the **adversary’s own** calls to $\\pi$ and $\\pi^{-1}$. Unlike earlier random-oracle bounds that charged the signer’s WOTS+C counter searches to $q$, key generation and signing work are not billed against the adversary’s budget, leaving only a fixed additive slack of $2^{19}$ (covering key generation’s 264,193 hash calls, verification, and indifferentiability).',
    },
    {
      kind: 'prose',
      text: 'Against a realistic adversary spending $2^{80}$ permutation calls, the winning probability is at most $(2^{80} + 2^{19}) / 2^{127} \\approx 2^{-47}$. The theorem covers up to 1,182,000,000 signing requests, safely above the $2^{30}$ (1,073,741,824) operational ceiling documented in `crates/lean_sphincs`.',
    },
    { kind: 'heading', text: 'What is assumed, or not proved' },
    {
      kind: 'table',
      headers: ['Gap', 'What it means'],
      rows: [
        [
          'The random-permutation model',
          'The security proofs treat `Keccak-f[1600]` as an ideal random permutation. Real Keccak is a concrete permutation, so the proofs say nothing about structural cryptanalysis of Keccak itself.',
        ],
        [
          'Quantum attackers',
          'Classical adversaries only. No theorem yet covers an attacker who queries the permutation in quantum superposition. The design note estimates ~64 bits of quantum security and leaves a quantum proof as future work.',
        ],
        [
          'Multiple keys',
          'The proved bound covers a single key (`Statement/SufCma.lean`). Ethereum will have millions of keys, and no multi-key security bound is proved yet.',
        ],
        [
          'More than 1,182,000,000 signatures',
          'The proof stops at 1,182,000,000 signing requests (and the crate sets a $2^{30}$ cap). Beyond that cap no proof applies, and Level 4 shows how quickly the cover attack gains ground.',
        ],
        [
          'Honest-signature correctness',
          'As `formal/LIMITATIONS.md` notes, no end statement in leanVM proves that an honest signature always verifies (a theorem that existed in the earlier EthLib suite).',
        ],
        [
          'Implementation equivalence and side channels',
          'At the commit EIP-8141 pins (`f26be5b12a`), the Rust crate is cross-checked against the Lean model via known-answer test vectors rather than proved equal (though a December 9 follow-up, leanVM PR #946, added machine-code proofs for the verifier’s x86-64 and AArch64 Linux bindings). Constant-time signing to prevent timing leaks is also outside the model, while verification touches only public data.',
        ],
        [
          'Auditing the theorem statements',
          'Lean’s kernel verifies that each proof follows logically from its statement, not that the statement captures real-world security. Read `formal/Statement/LeanSphincs.lean` directly: if the security game is misstated, the proof proves the wrong thing.',
        ],
      ],
      minWidth: 'min-w-[640px]',
    },
    {
      kind: 'prose',
      text: 'One final note on provenance: earlier drafts of the parameter design note described themselves as mostly AI-written. Wherever a claim is not backed by a checked Lean theorem, such as the quantum security estimate, that note is currently the only source.',
    },
    { kind: 'heading', text: 'Verify it yourself' },
    {
      kind: 'prose',
      text: 'You can check out `leanEthereum/leanVM` at the exact commit EIP-8141 pins and run `./check-all.sh lean` and `./check-all.sh vectors` in `formal/` to kernel-check every Lean proof and compare against the Rust crate. This page’s TypeScript implementation reproduces the known-answer key and signature byte for byte.',
    },
    {
      kind: 'sources',
      sources: [
        SPEC_README,
        FORMAL_README,
        FORMAL_LIMITATIONS,
        proofFile(
          'Statement/LeanSphincs.lean',
          'End statement, LeanSphincs.lean',
        ),
        proofFile(
          'lean_sphincs/Sphincs/Security.lean',
          'Security proof, Security.lean',
        ),
        NOTE,
        {
          label: 'This page’s implementation',
          href: 'https://github.com/l2beat/l2beat/tree/main/packages/frontend/src/pages/pqai/leansphincs/crypto',
        },
      ],
    },
  ],
}
