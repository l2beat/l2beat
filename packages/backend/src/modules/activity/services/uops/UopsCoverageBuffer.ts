import {
  type CountedUopsRecord,
  LIVE_BUFFER_SECONDS,
  type UnreadUopsRecord,
} from '@l2beat/database'
import { type Block, type Transaction, UnixTime } from '@l2beat/shared-pure'
import { UOPS_COVERAGE_DAYS } from '../../trpc/uopsCoverage'
import type { UnreadCall, UopsObserver } from './RpcUopsAnalyzer'

/**
 * The indexer can re-fetch a block the head follower analysed for as long as
 * the live store keeps it, so blocks are remembered that long and an hour
 * more, and at most this many per chain, which only the fastest chains reach
 */
const SEEN_SECONDS = LIVE_BUFFER_SECONDS + UnixTime.HOUR
const MAX_SEEN_BLOCKS = 100_000

/** Longer example calldata is not kept, as a row only needs one to read */
export const MAX_EXAMPLE_CALLDATA_LENGTH = 65_536

/** What the buffer holds for the writer to save */
export interface UopsCoverageRecords {
  unread: UnreadUopsRecord[]
  counted: CountedUopsRecord[]
}

/**
 * Collects, per chain and day, what the UOPS counter counted and what it
 * could not read, until the activity module saves them
 */
export class UopsCoverageBuffer {
  private readonly unread = new Map<string, UnreadUopsRecord>()
  private readonly counted = new Map<string, CountedUopsRecord>()

  private readonly adjustments = new Map<
    string,
    (count: number, blockNumber: number) => number
  >()

  /**
   * Recent block numbers per chain, with their timestamps, so a block
   * analysed twice counts once
   */
  private readonly seen = new Map<string, Map<number, UnixTime>>()

  constructor(private readonly now = UnixTime.now) {}

  /**
   * The chain's count adjustment, as activity applies it, so system
   * transactions do not count towards the shares
   */
  setAdjustment(
    chain: string,
    adjust: (count: number, blockNumber: number) => number,
  ): void {
    if (!this.adjustments.has(chain)) this.adjustments.set(chain, adjust)
  }

  observer(chain: string): UopsObserver {
    return {
      onAnalyzed: (block, uops, unread) => {
        if (!this.isRecent(block) || !this.markSeen(chain, block)) return
        for (const { tx, call } of unread) {
          const record = toUnread(chain, block, tx, call)
          if (record) this.mergeUnread(record)
        }
        this.addCounted(chain, block, uops)
      },
    }
  }

  /** Empties the buffer */
  take(): UopsCoverageRecords {
    const taken = {
      unread: [...this.unread.values()],
      counted: [...this.counted.values()],
    }
    this.unread.clear()
    this.counted.clear()
    return taken
  }

  /** Puts back what could not be saved */
  putBack(records: UopsCoverageRecords): void {
    for (const record of records.unread) this.mergeUnread(record)
    for (const record of records.counted) this.mergeCounted(record)
  }

  /**
   * The head follower and the indexer can both analyse a block. Counting
   * only the first keeps a replayed stretch from tipping a share, as its gap
   * rate need not be the week's
   */
  private markSeen(chain: string, block: Block): boolean {
    const seen = this.seen.get(chain) ?? new Map<number, UnixTime>()
    this.seen.set(chain, seen)
    if (seen.has(block.number)) return false
    seen.set(block.number, block.timestamp)
    // Maps keep insertion order, about the order blocks are analysed in
    const oldest = this.now() - SEEN_SECONDS
    for (const [number, timestamp] of seen) {
      if (timestamp >= oldest && seen.size <= MAX_SEEN_BLOCKS) break
      seen.delete(number)
    }
    return true
  }

  /**
   * Only the last days are ever read, so a backfill from genesis does not
   * fill the tables with years nobody looks at
   */
  private isRecent(block: Block): boolean {
    return (
      block.timestamp >= this.now() - (UOPS_COVERAGE_DAYS + 1) * UnixTime.DAY
    )
  }

  private addCounted(chain: string, block: Block, uops: number): void {
    const adjust = this.adjustments.get(chain)
    const count = adjust ? Math.max(0, adjust(uops, block.number)) : uops
    this.mergeCounted({ chain, timestamp: day(block), count })
  }

  private mergeUnread(record: UnreadUopsRecord): void {
    const key = `${record.chain}:${record.timestamp}:${record.kind}:${record.contract}:${record.selector}`
    const stored = this.unread.get(key)
    if (!stored) {
      this.unread.set(key, { ...record })
      return
    }
    stored.count += record.count
    stored.entries += record.entries
    if (stored.exampleCalldata === null && record.exampleCalldata !== null) {
      stored.exampleTxHash = record.exampleTxHash
      stored.exampleBlockNumber = record.exampleBlockNumber
      stored.exampleAccount = record.exampleAccount
      stored.exampleCalldata = record.exampleCalldata
    }
  }

  private mergeCounted(record: CountedUopsRecord): void {
    const key = `${record.chain}:${record.timestamp}`
    const stored = this.counted.get(key)
    if (stored) {
      stored.count += record.count
    } else {
      this.counted.set(key, { ...record })
    }
  }
}

function day(block: Block): UnixTime {
  return UnixTime.toStartOf(UnixTime(block.timestamp), 'day')
}

function toUnread(
  chain: string,
  block: Block,
  tx: Transaction,
  call: UnreadCall,
): UnreadUopsRecord | undefined {
  if (!tx.hash) return undefined
  const calldata =
    call.calldata.length <= MAX_EXAMPLE_CALLDATA_LENGTH ? call.calldata : null
  return {
    chain,
    timestamp: day(block),
    kind: call.kind,
    contract: call.kind === 'contract' ? (call.to ?? '') : '',
    selector: call.selector,
    count: 1,
    entries: call.entries ?? 0,
    exampleTxHash: tx.hash,
    exampleBlockNumber: block.number,
    exampleAccount: call.kind === 'account' ? (call.to ?? null) : null,
    exampleCalldata: calldata,
  }
}
