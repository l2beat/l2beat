import type { Milestone } from '@l2beat/config'
import { UnixTime } from '@l2beat/shared-pure'

export const POST_QUANTUM_PATH = '/post-quantum' as const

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
    'The post by Justin Drake that this dashboard counts the migration to post-quantum cryptography from.',
}

export const POST_QUANTUM_TVS_CHART_RANGE_ARGS = ['1y'] as const

export const POST_QUANTUM_DESCRIPTION =
  'Smart contracts whose security relies on cryptography that a quantum computer could break, the value their projects secure, and which of them can be upgraded in place.'

export const POST_QUANTUM_KIND_TOOLTIPS = {
  notUpgradeable: 'Not a proxy, so its code cannot be changed in place.',
  upgradeable: 'A proxy that some actor can upgrade in place.',
  safe: 'A Safe multisig. Its owners can change its signature scheme.',
} as const

export const POST_QUANTUM_TABS = [
  'layer2s',
  'interop',
  'privacy',
  'defi',
] as const
export type PostQuantumTab = (typeof POST_QUANTUM_TABS)[number]

export const POST_QUANTUM_TAB_LABELS: Record<PostQuantumTab, string> = {
  layer2s: 'Layer 2s',
  interop: 'Interop',
  privacy: 'Privacy',
  defi: 'DeFi',
}
