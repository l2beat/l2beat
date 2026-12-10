import type { Source } from '../../content/sources'

/**
 * The leanSPHINCS spec is the `lean_sphincs` crate (`crates/lean_sphincs`) of
 * leanEthereum/leanVM at the commit EIP-8141 pins. When EIP-8141 moves the pin,
 * re-read the crate and `formal/lean_sphincs`, update this explainer and
 * `crypto/`, and move this constant.
 */
export const LEANVM_COMMIT = 'f26be5b12a353776deca4bd44c5834c9bc773691'
const LEANVM = `https://github.com/leanEthereum/leanVM/blob/${LEANVM_COMMIT}`

/** A source file of the spec crate, `crates/lean_sphincs/src/<file>`. */
export function specFile(file: string): Source {
  return {
    label: `Spec: ${file}`,
    href: `${LEANVM}/crates/lean_sphincs/src/${file}`,
  }
}

/** A file of the formal Lean 4 suite, `formal/<file>`. */
export function proofFile(file: string, label = `Proofs: ${file}`): Source {
  return { label, href: `${LEANVM}/formal/${file}` }
}

export const SPEC_README: Source = {
  label: 'Spec: lib.rs',
  href: `${LEANVM}/crates/lean_sphincs/src/lib.rs`,
}

export const FORMAL_README: Source = {
  label: 'Formal proofs README',
  href: `${LEANVM}/formal/README.md`,
}

export const FORMAL_LIMITATIONS: Source = {
  label: 'Formal proofs LIMITATIONS.md',
  href: `${LEANVM}/formal/LIMITATIONS.md`,
}

export const TEST_VECTORS: Source = {
  label: 'Test vectors',
  href: `https://github.com/leanEthereum/leanVM/tree/${LEANVM_COMMIT}/crates/lean_sphincs/tests/lean_sphincs`,
}

/** The design note whose parameters the spec takes. */
export const NOTE: Source = {
  label: 'Design note',
  href: `${LEANVM}/doc/lean_sphincs/main.tex`,
}

export const FIPS_205: Source = {
  label: 'FIPS 205',
  href: 'https://doi.org/10.6028/NIST.FIPS.205',
}

export const WOTS_C: Source = {
  label: 'WOTS+C paper',
  href: 'https://eprint.iacr.org/2022/778',
}

export const RFC_8017: Source = {
  label: 'RFC 8017 (MGF1)',
  href: 'https://www.rfc-editor.org/rfc/rfc8017#appendix-B.2.1',
}

/** The spec crate at the pinned commit. */
export const SPEC_LINK: Source = {
  label: 'The spec, at the leanVM commit EIP-8141 pins',
  href: `https://github.com/leanEthereum/leanVM/tree/${LEANVM_COMMIT}/crates/lean_sphincs`,
}
