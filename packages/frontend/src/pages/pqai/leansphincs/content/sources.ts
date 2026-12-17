import type { Source } from '../../article/content/sources'

/**
 * The normative leanSPHINCS specification is `formal/Scheme/Spec.lean` in
 * `ethereum/lean-sphincs` at the commit EIP-8141 pins. When EIP-8141 moves the
 * pin, re-read the spec and formal statements, update this explainer and
 * `crypto/`, and move this constant.
 */
export const LEAN_SPHINCS_COMMIT = 'e03316dff00781c6e11a9ddaba15d3f6b63a87d5'
const REPO = `https://github.com/ethereum/lean-sphincs/blob/${LEAN_SPHINCS_COMMIT}`

/** A file inside `ethereum/lean-sphincs` at the pinned commit. */
export function repoFile(path: string, label = path): Source {
  return { label, href: `${REPO}/${path}` }
}

export const SPEC_FILE = repoFile(
  'formal/Scheme/Spec.lean',
  'Spec: formal/Scheme/Spec.lean',
)

export const PYTHON_SIGNER = repoFile(
  'evm/sphincs.py',
  'Python reference signer (evm/sphincs.py)',
)

export const EVM_VERIFIER = repoFile(
  'evm/src/LeanSphincs.sol',
  'EVM verifier (evm/src/LeanSphincs.sol)',
)

export const COST_MODEL = repoFile(
  'scripts/scheme.py',
  'Cost model (scripts/scheme.py)',
)

export const FORMAL_README = repoFile(
  'formal/README.md',
  'Formal proofs README',
)

export const SECURITY_MODEL = repoFile(
  'formal/SECURITYMODEL.md',
  'Security model (SECURITYMODEL.md)',
)

export const AUDIT_SCOPE = repoFile(
  'audit/audit-scope.md',
  'Audit scope (audit/audit-scope.md)',
)

export const TEST_VECTORS = repoFile(
  'formal/Tests/Spec.lean',
  'Known-answer test vectors (formal/Tests/Spec.lean)',
)

export const STATEMENTS_SECURITY = repoFile(
  'formal/Statements/Security.lean',
  'Security theorems (Statements/Security.lean)',
)

export const STATEMENTS_COSTS = repoFile(
  'formal/Statements/Costs.lean',
  'Cost theorems (Statements/Costs.lean)',
)

export const STATEMENTS_CORRECTNESS = repoFile(
  'formal/Statements/Correctness.lean',
  'Correctness theorem (Statements/Correctness.lean)',
)

export const STATEMENTS_SEED_RECOVERY = repoFile(
  'formal/Statements/SeedRecovery.lean',
  'Seed-recovery theorems (Statements/SeedRecovery.lean)',
)

export const FIPS_205: Source = {
  label: 'FIPS 205 (SLH-DSA)',
  href: 'https://doi.org/10.6028/NIST.FIPS.205',
}

export const WOTS_C: Source = {
  label: 'WOTS+C paper',
  href: 'https://eprint.iacr.org/2022/778',
}

export const HYPERTREE_PRUNING: Source = {
  label: 'Hypertree pruning (Conduition)',
  href: 'https://github.com/conduition/hypertree-pruning-paper',
}

/**
 * The same post as `BN254_ADVISORY` in `privacy/bn254-flows/bn254Advisory.ts`.
 * Importing that module from here gives it one more page and splits a chunk
 * every project page loads (see e2e/nav-perf).
 */
export const BN254_ADVISORY_POST: Source = {
  label: 'Ethereum Foundation BN254 advisory',
  href: 'https://blog.ethereum.org/2026/12/06/bn254-security-warning',
}
