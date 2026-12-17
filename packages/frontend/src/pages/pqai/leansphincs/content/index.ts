/**
 * The leanSPHINCS explainer, shared by the page and its markdown version.
 * Follows `formal/Scheme/Spec.lean` in `ethereum/lean-sphincs` at the commit
 * pinned in `sources.ts`. Prose is Markdown. Each level ends with a quiz that
 * unlocks the next on the page, while the markdown version has every level and
 * the answers.
 */

import { LEVEL_1 } from './level1'
import { LEVEL_2 } from './level2'
import { LEVEL_3 } from './level3'
import { LEVEL_4 } from './level4'
import { LEVEL_5 } from './level5'
import { LEVEL_6 } from './level6'
import { LEVEL_7 } from './level7'
import type { Level } from './types'

export type { Block, Level, Option, Question, Stat, WidgetId } from './types'

export const GUIDE_TITLE = 'How leanSPHINCS works, level by level'

/** The page's description, also its metadata's. */
export const GUIDE_DESCRIPTION =
  'A seven-level interactive guide to leanSPHINCS, the formally verified hash-based signature scheme proposed for native verification in EIP-8141, from core intuition down to every hash in its Lean spec.'

export const INTRO =
  'leanSPHINCS is a stateless hash-based signature scheme designed for post-quantum Ethereum accounts. Specified in Lean 4 inside [ethereum/lean-sphincs](https://github.com/ethereum/lean-sphincs) alongside machine-checked classical and quantum security, correctness, and cost proofs, it is the scheme [EIP-8141](/pqai/frame-transactions) proposes for native verification in every Ethereum client. This guide walks through the 160-bit, 6,772-byte parameter set scheduled for [hegota-devnet-1](/pqai/frame-transactions#timeline) ([PR #90](https://github.com/ethereum/lean-sphincs/pull/90), proposed for EIP-8141 in open [PR #12932](https://github.com/ethereum/EIPs/pull/12932)) in seven progressive levels, starting from the core intuition and building down to every hash call.'

export const HOW_IT_WORKS =
  'Levels 1 through 6 each end with a short check-in quiz that unlocks the next layer, letting you go as deep as you want once the layer above clicks. Every answer explains why it is right or wrong, you can retry freely, or you can unlock all seven levels right away.'

export const LEVELS: Level[] = [
  LEVEL_1,
  LEVEL_2,
  LEVEL_3,
  LEVEL_4,
  LEVEL_5,
  LEVEL_6,
  LEVEL_7,
]
