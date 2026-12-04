import type { Block } from '@l2beat/shared-pure'
import type { CountedBlock } from '../types'

export interface Counter {
  countForBlock(block: Block): CountedBlock
}
