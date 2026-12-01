import type { UndecodedUopsRecord } from '@l2beat/database'
import { type Block, UnixTime } from '@l2beat/shared-pure'
import type { UndecodedCall } from './RpcUopsAnalyzer'

/** Longer example calldata is not kept, as a row only needs one to decode */
const MAX_EXAMPLE_CALLDATA_LENGTH = 65_536

/**
 * Collects the user operations the counter could not decode while activity
 * counts blocks, per chain, day and selector, until the activity module
 * saves them
 */
export class UndecodedUopsBuffer {
  private readonly records = new Map<string, UndecodedUopsRecord>()

  add(chain: string, block: Block, txHash: string, call: UndecodedCall): void {
    this.merge({
      chain,
      timestamp: UnixTime.toStartOf(UnixTime(block.timestamp), 'day'),
      selector: call.selector,
      count: 1,
      exampleTxHash: txHash,
      exampleBlockNumber: block.number,
      exampleAccount: call.account ?? null,
      exampleCalldata:
        call.calldata.length <= MAX_EXAMPLE_CALLDATA_LENGTH
          ? call.calldata
          : null,
    })
  }

  /** Empties the buffer */
  take(): UndecodedUopsRecord[] {
    const records = [...this.records.values()]
    this.records.clear()
    return records
  }

  /** Puts back records that could not be saved */
  putBack(records: UndecodedUopsRecord[]): void {
    for (const record of records) {
      this.merge(record)
    }
  }

  private merge(record: UndecodedUopsRecord): void {
    const key = `${record.chain}:${record.timestamp}:${record.selector}`
    const stored = this.records.get(key)
    if (stored) {
      stored.count += record.count
    } else {
      this.records.set(key, { ...record })
    }
  }
}
