import type {
  Milestone,
  PostQuantumActionKind,
  PostQuantumPrimitive,
} from '@l2beat/config'
import { UnixTime } from '@l2beat/shared-pure'
import { BN254_ADVISORY } from '~/pages/privacy/bn254-flows/bn254Advisory'
import type {
  PostQuantumEvidence,
  PostQuantumStatus,
} from '~/server/features/post-quantum/getPostQuantumProgress'
import type { ChartRangePredefinedOption } from '~/utils/range/range'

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
    'Justin Drake announced an accelerated Ethereum Foundation push on post-quantum protocols, ahead of the December 6 BN254 security advisory.',
}

/** The period both charts show, side by side. */
export const POST_QUANTUM_CHART_RANGE =
  '1y' satisfies ChartRangePredefinedOption

/** Both charts' height, shorter than the default so the cards beside each
 *  other stay level with their headers. */
export const POST_QUANTUM_CHART_CLASS_NAME =
  'h-[172px] min-h-[172px] md:h-[196px] md:min-h-[196px] 2xl:h-[210px] 2xl:min-h-[210px]'

/** The charts' anchor: the guide's precompile figure links to it, and on
 *  phones it switches the tabs to the activity chart. */
export const POST_QUANTUM_ACTIVITY_CHART_ID = 'precompile-activity'

/** In the Progress feed's tooltip, and over the list on the markdown page. */
export const POST_QUANTUM_PROGRESS_DESCRIPTION =
  'Steps projects have taken off cryptography a quantum computer could break. A step does not make a project quantum-safe, so each is shown with where its project stands today.'

/** Where a project stands today, whatever its steps were. */
export const POST_QUANTUM_STATUS_LABELS: Record<PostQuantumStatus, string> = {
  vulnerable: 'Still quantum-vulnerable',
  migrated: 'Migrated',
  unconfirmed: 'Migration unconfirmed',
}

export const POST_QUANTUM_EVIDENCE_LABELS: Record<
  PostQuantumEvidence['type'],
  string
> = {
  update: 'Onchain update',
  source: 'Source',
}

/** E.g. "8 steps by 6 projects". */
export function formatProgressCount(progress: { slug: string }[]) {
  const steps = progress.length
  const projects = new Set(progress.map((step) => step.slug)).size
  return `${steps} ${steps === 1 ? 'step' : 'steps'} by ${projects} ${projects === 1 ? 'project' : 'projects'}`
}

export const POST_QUANTUM_ACTIVITY_TITLE =
  'Transactions using selected cryptographic precompiles'

/** Under the activity chart, and with its table on the markdown page. */
export const POST_QUANTUM_ACTIVITY_NOTE =
  'A transaction counts once if a contract calls a selected elliptic-curve or RSA-related precompile and the call succeeds. An invalid signature or a later revert can still count. The share uses all transactions from complete days.'

export const POST_QUANTUM_DESCRIPTION =
  'Smart contracts and permissioned signers relying on cryptography a quantum computer could break, the value their projects secure, and what action migration requires.'

/** The migration paths, highest friction first. The page lists them in this
 *  order, and where kinds compete (a project's path, a contract two projects
 *  classify differently, the table's sort) the earlier one wins. */
export const POST_QUANTUM_ACTION_ORDER: readonly PostQuantumActionKind[] = [
  'userMigration',
  'unknown',
  'protocolUpgrade',
  'signerMigration',
] as const

/** Action-oriented buckets derived from discovery mutability. */
export const POST_QUANTUM_KIND_LABELS: Record<PostQuantumActionKind, string> = {
  userMigration: 'User migration',
  unknown: 'Unreviewed',
  protocolUpgrade: 'Protocol upgrade',
  signerMigration: 'Signers',
}

/** Project-level highest-friction remaining migration path labels. */
export const POST_QUANTUM_TIER_LABELS: Record<PostQuantumActionKind, string> = {
  userMigration: 'User migration',
  unknown: 'Unreviewed',
  protocolUpgrade: 'Protocol upgrade',
  signerMigration: 'Only signers identified',
}

/** Neutral categorical ETHBEAT chart tokens, distinguishable with red-green
 *  colour blindness and without implying upgradeable is "good" or immutable "bad". */
export const POST_QUANTUM_KIND_COLORS: Record<PostQuantumActionKind, string> = {
  userMigration: 'var(--chart-stacked-purple)',
  unknown: 'var(--secondary)',
  protocolUpgrade: 'var(--chart-cyan)',
  signerMigration: 'var(--chart-ethereum)',
}

export const POST_QUANTUM_KIND_TOOLTIPS: Record<PostQuantumActionKind, string> =
  {
    userMigration:
      'Proven immutable against a contract holding user funds or state. Moving off this cryptography requires deploying new contracts and users migrating.',
    unknown:
      'Insufficient dependency or authority coverage in discovery to prove whether replacement needs user migration or only a protocol upgrade.',
    protocolUpgrade:
      'Proven upgradeable in place or replaceable through an upstream contract swap by an active authority, without requiring users to move funds.',
    signerMigration:
      'Gnosis Safes and recognized Safe-fork multisigs with project permissions, plus externally owned accounts (EOAs) that hold permissions directly. Their signers need to migrate to new keys.',
  }

export const POST_QUANTUM_TIER_TOOLTIPS: Record<PostQuantumActionKind, string> =
  {
    userMigration:
      'At least one affected contract is proven immutable behind user funds or state, so users must migrate to a new deployment.',
    unknown:
      'At least one affected contract lacks complete dependency or authority proof in discovery, so its migration path is not yet settled.',
    protocolUpgrade:
      'Every affected non-signer contract is proven upgradeable in place or replaceable through an upstream contract swap, with no user fund migration required.',
    signerMigration:
      'The review identified only permissioned Safes, recognized Safe-fork multisigs, and direct EOA signers. An incomplete scan may have missed affected contracts.',
  }

export const POST_QUANTUM_INCOMPLETE_SCAN_NOTE =
  'The precompile scan was incomplete for at least one contract, so additional curve calls may exist.'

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
