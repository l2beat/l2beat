/**
 * The Ethereum Foundation's advisory on the BN254 curve, published
 * 2026-12-06. Project warnings and the BN254 tag in the ZK catalog cite it,
 * so it lives in one place and reads the same everywhere.
 */
export const BN254_ADVISORY_URL =
  'https://blog.ethereum.org/2026/12/06/bn254-security-warning'

export const BN254_ADVISORY_SOURCE = {
  title: 'Advisory of the Ethereum Foundation',
  url: BN254_ADVISORY_URL,
  checked: '2026-12-25',
}

/** Opens every warning about BN254. Markdown, for banners and tooltips. */
export const BN254_ADVISORY = `The Ethereum Foundation [advises](${BN254_ADVISORY_URL}) treating the BN254 curve as insecure, including against non-quantum attackers. The advisory does not say whether anyone can break it today.`
