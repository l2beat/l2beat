import type { BlockUnreadUops } from '@l2beat/database'
import type { Block } from '@l2beat/shared-pure'

export interface UopsAnalyzer {
  calculateUops(block: Block): number
  /**
   * calculateUops, with the calls it counted as one only because it does not
   * read them. Only an analyzer that looks for such calls has it
   */
  analyze?(block: Block): { uops: number; unreadUops: BlockUnreadUops[] }
}
