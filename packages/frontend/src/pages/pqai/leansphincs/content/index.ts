/**
 * The leanSPHINCS explainer, shared by the page and its markdown version.
 * Follows the spec at the leanVM commit pinned in `sources.ts`. Prose is
 * Markdown. Each level ends with a quiz that unlocks the next on the page;
 * the markdown version has every level and the answers.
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

export const INTRO =
  'leanSPHINCS is a hash-based signature scheme designed for post-quantum Ethereum accounts. Defined by the lean_sphincs Rust crate in leanEthereum/leanVM alongside machine-checked Lean 4 security proofs, it is the scheme EIP-8141 proposes for native verification in every Ethereum client. This guide walks through how it works in seven progressive levels, starting from the core intuition and building down to every single hash call in the specification.'

export const HOW_IT_WORKS =
  'Each level ends with a short check-in quiz that unlocks the next layer, letting you go as deep as you want once the layer above clicks. Every answer explains why it is right or wrong, you can retry freely, or you can unlock all seven levels right away.'

export const LEVELS: Level[] = [
  LEVEL_1,
  LEVEL_2,
  LEVEL_3,
  LEVEL_4,
  LEVEL_5,
  LEVEL_6,
  LEVEL_7,
]

export { SPEC_LINK } from './sources'
