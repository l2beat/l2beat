/**
 * The Post-Quantum PeerDAS explainer, shared by /pqai/peerdas and its markdown
 * alternate /pqai/peerdas.md. Follows EIP-8479 (ethereum/EIPs#12604) and
 * ETHBEAT's L2 DA discovery dataset.
 */

import type { Source } from '../../content/sources'
import { LEVELS } from './levels'

export type { Block, Level, Option, Question, Stat, WidgetId } from './types'

export const INTRO =
  'PeerDAS lets Ethereum scale blob capacity without forcing every node to download every byte: each blob is erasure-coded so any half of its pieces can recover the whole, and nodes sample random pieces to check availability. Today, that design relies on KZG — an elliptic-curve scheme that a large quantum computer would break. Simply replacing KZG with Merkle trees leaves a fatal gap: a Merkle tree proves a piece exists, not that the pieces can actually reconstruct the blob.'

export const HOW_IT_WORKS =
  'EIP-8479 (Post-Quantum PeerDAS) keeps PeerDAS’s 128-column sampling layout, replaces KZG with Keccak-256 Merkle trees, and closes the reconstruction gap with a hash-based STARK proof called LeanDA. This guide builds the whole design from scratch in six progressive levels — starting from why polynomials are used in the first place and ending with how real Ethereum rollups are affected today. Each level ends with a short check-in quiz that opens the next layer, or you can unlock all six levels right away.'

export const SPEC_LINK: Source = {
  label: 'Draft specification: EIP-8479 (ethereum/EIPs#12604)',
  href: 'https://github.com/ethereum/EIPs/pull/12604',
}

export { LEVELS }
