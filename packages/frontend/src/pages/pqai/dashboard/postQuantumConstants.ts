import type { Milestone, PostQuantumPrimitive } from '@l2beat/config'
import { UnixTime } from '@l2beat/shared-pure'
import { BN254_ADVISORY } from '~/pages/privacy/bn254-flows/bn254Advisory'

/**
 * The moment the dashboard counts from. The time is that of the X post,
 * decoded from its id (X ids carry their creation time in milliseconds).
 */
export const POST_QUANTUM_COUNTDOWN = {
  url: 'https://x.com/drakefjustin/status/2128545577956782355',
  // 2026-12-03 17:43:06 UTC
  timestamp: UnixTime(1796319786),
}

export const POST_QUANTUM_MILESTONE: Milestone = {
  type: 'disclosure',
  title: 'Post-quantum countdown',
  date: new Date(POST_QUANTUM_COUNTDOWN.timestamp * 1000).toISOString(),
  url: POST_QUANTUM_COUNTDOWN.url,
  linkLabel: 'Read the post',
  description:
    'Following security advisory for non post-quantum secure cryptography, the Ethereum Foundation urges to accelerate the research and development of post-quantum protocols',
}

/** Half a year, about what the scan behind the activity chart beside it covers. */
export const POST_QUANTUM_TVS_CHART_RANGE_ARGS = ['180d'] as const

/** Anchors the article below the dashboard links up to. */
export const POST_QUANTUM_DASHBOARD_ID = 'dashboard'
export const POST_QUANTUM_ACTIVITY_ID = 'activity'

export const POST_QUANTUM_ACTIVITY_TITLE =
  'Daily share of transactions verifying elliptic curves or RSA in the EVM'

/** Under the activity chart, and with its table on the markdown page. */
export const POST_QUANTUM_ACTIVITY_NOTE =
  'Counts transactions in which a contract calls an elliptic-curve or RSA precompile. Every transaction is also signed with secp256k1, which this does not count.'

export const POST_QUANTUM_DESCRIPTION =
  'Smart contracts whose security relies on cryptography that a quantum computer could break, the value their projects secure, and how many contracts a fix would have to redeploy.'

/** Named by what a fix takes, not by upgradeability: an upgradeable contract
 *  is not better as such. */
export const POST_QUANTUM_KIND_LABELS = {
  notUpgradeable: '≥1-redeploys fix',
  upgradeable: '0-redeploys fix',
  safe: 'Safes',
} as const

/** Red against green, chosen so that readers with red-green colour blindness
 *  can tell them apart too: the red is dark, the green leans to teal, and
 *  Safes, which are upgradeable as well, take a light mint. A plain red and
 *  green of similar lightness look the same to them. Set by the class below. */
export const POST_QUANTUM_KIND_COLORS = {
  notUpgradeable: 'var(--post-quantum-redeploy)',
  upgradeable: 'var(--post-quantum-no-redeploy)',
  safe: 'var(--post-quantum-safe)',
} as const

/** The colour of a figure written on the fill above. */
export const POST_QUANTUM_KIND_TEXT_COLORS = {
  notUpgradeable: 'var(--post-quantum-redeploy-text)',
  upgradeable: '#000',
  safe: '#000',
} as const

/** Goes on an ancestor of whatever uses the colours above. */
export const POST_QUANTUM_KIND_COLORS_CLASS = [
  '[--post-quantum-redeploy:#d70000] dark:[--post-quantum-redeploy:var(--negative)]',
  '[--post-quantum-redeploy-text:#fff] dark:[--post-quantum-redeploy-text:#000]',
  '[--post-quantum-no-redeploy:#00a087] dark:[--post-quantum-no-redeploy:#00b89c]',
  '[--post-quantum-safe:#8ff0c8] dark:[--post-quantum-safe:#a5f5d5]',
].join(' ')

export const POST_QUANTUM_KIND_TOOLTIPS = {
  notUpgradeable:
    'Quantum vulnerability could be fixed with redeploying ≥1 contracts',
  upgradeable:
    'Quantum vulnerability could be fixed with redeploying 0 contracts',
  safe: 'Safe owners can change its signature scheme',
} as const

export const POST_QUANTUM_TVS_DISCLAIMER =
  'Not all of the TVS on this chart is under quantum risk. More precise estimate pending'

/** On every value in the table's TVS column, and on the markdown page. */
export const POST_QUANTUM_PROJECT_TVS_DISCLAIMER =
  'TVS by a project is not necessarily fully exploitable by a quantum attacker'

/** What kind of project it is: decides its page and its Type in the table. */
export const POST_QUANTUM_CATEGORIES = [
  'layer2s',
  'interop',
  'privacy',
  'defi',
] as const
export type PostQuantumCategory = (typeof POST_QUANTUM_CATEGORIES)[number]

export const POST_QUANTUM_CATEGORY_LABELS: Record<PostQuantumCategory, string> =
  {
    layer2s: 'Layer 2',
    interop: 'Interop',
    privacy: 'Privacy',
    defi: 'DeFi',
  }

/** Value secured, in USD, from which a project of any category is Major. */
export const POST_QUANTUM_MAJOR_TVS_USD = 100_000_000

export const POST_QUANTUM_TABS = ['major', 'privacyDefi', 'others'] as const
export type PostQuantumTab = (typeof POST_QUANTUM_TABS)[number]

export const POST_QUANTUM_TAB_LABELS: Record<PostQuantumTab, string> = {
  major: 'Major',
  privacyDefi: 'Privacy & DeFi',
  others: 'Others',
}

/** The rule that puts a project on the tab, stated on the markdown page. */
export const POST_QUANTUM_TAB_NOTES: Record<PostQuantumTab, string> = {
  major: 'Projects of any type that secure over $100M.',
  privacyDefi: 'Every privacy and DeFi project, those on Major included.',
  others:
    'Layer 2s and interop protocols that secure $100M or less, or whose value is not tracked.',
}

/** The tabs a project is on, the first being the one the markdown page lists
 *  it under. A privacy or DeFi project above the cap is on two: without it,
 *  the largest of them would be missing from their own tab. */
export function getPostQuantumTabs(
  category: PostQuantumCategory,
  tvsUsd: number | undefined,
): PostQuantumTab[] {
  const isMajor = tvsUsd !== undefined && tvsUsd > POST_QUANTUM_MAJOR_TVS_USD
  const isPrivacyOrDefi = category === 'privacy' || category === 'defi'
  return [
    ...(isMajor ? (['major'] as const) : []),
    ...(isPrivacyOrDefi ? (['privacyDefi'] as const) : []),
    ...(!isMajor && !isPrivacyOrDefi ? (['others'] as const) : []),
  ]
}

/** What each cryptography tag stands for, in one line. */
export const POST_QUANTUM_PRIMITIVE_NOTES: Record<
  PostQuantumPrimitive,
  string
> = {
  ECDSA:
    'ECDSA signatures on the secp256k1 curve, the kind Ethereum accounts make.',
  BN254:
    'Pairing-friendly elliptic curve (alt_bn128), used to verify SNARK proofs.',
  'BLS12-381':
    'Pairing-friendly elliptic curve, used for BLS signatures and SNARK proofs.',
  KZG: 'KZG polynomial commitments on the BLS12-381 curve, used to check blob data (EIP-4844).',
  'P-256': 'ECDSA signatures on the NIST P-256 curve (secp256r1).',
  'P-384': 'ECDSA signatures on the NIST P-384 curve (secp384r1).',
  'STARK curve': 'Elliptic curve native to Starknet, used for its signatures.',
  Ed25519: 'EdDSA signatures on the Curve25519 elliptic curve.',
}

/** BN254 is marked apart from the other primitives: the Ethereum Foundation
 *  advises against it for attackers without a quantum computer too. */
export const POST_QUANTUM_BN254_ADVISORY = {
  url: BN254_ADVISORY.url,
  timestamp: BN254_ADVISORY.timestamp,
  text: 'The Ethereum Foundation advises treating BN254 as insecure already, against classical (non-quantum) attackers.',
}
