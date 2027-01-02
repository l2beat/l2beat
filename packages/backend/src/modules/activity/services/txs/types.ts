import type { BlockUnreadUops } from '@l2beat/database'
import type { UnixTime } from '@l2beat/shared-pure'

export interface ActivityBlock {
  number: number
  timestamp: UnixTime
  txsCount: number
  uopsCount: number | null
  /**
   * The calls the UOPS counter counted as one only because it does not read
   * them, one entry per gap. Undefined when the block was not searched
   */
  unreadUops?: BlockUnreadUops[]
  hash?: string
  /** Only from EVM chains */
  parentHash?: string
}

export interface ActivityBlockProvider {
  chain: string
  /** Returns blocks in ascending block-number order. */
  getBlocks(from: number, to: number): Promise<ActivityBlock[]>
}
