import type {
  EVMBlock,
  EVMBlockWithTransactions,
  IRpcClient,
} from '@l2beat/shared'
import { assert, type Log, type UnixTime } from '@l2beat/shared-pure'
import range from 'lodash/range'

export type Header = Pick<
  EVMBlock,
  'number' | 'hash' | 'parentHash' | 'timestamp'
>

export interface HeadReader {
  feature: string
  transactions: boolean
  read(head: ChainHead): Promise<void>
}

/** One numbered tip per poll. A reader can miss polls, so it always resumes
 * from the last block it committed, even after a failure or a restart. */
export class ChainHead {
  constructor(
    readonly tip: EVMBlock | EVMBlockWithTransactions,
    readonly rpc: IRpcClient,
  ) {}

  async getBlock(number: number): Promise<EVMBlockWithTransactions> {
    assert(number <= this.tip.number, 'Block above chain head')
    if (number === this.tip.number && 'transactions' in this.tip) {
      return this.tip
    }
    const block = await this.rpc.getBlockWithTransactions(number)
    assert(block.number === number, 'Invalid block number in response')
    if (number === this.tip.number) {
      assert(block.hash === this.tip.hash, 'Chain head changed during read')
    }
    return block
  }

  /** Re-read by number to detect a fork during a range query. */
  async hashAt(number: number): Promise<string> {
    assert(number <= this.tip.number, 'Block above chain head')
    const block = await this.rpc.getBlock(number, false)
    assert(block.number === number, 'Invalid block number in response')
    return block.hash
  }

  async contains(block: Pick<Header, 'number' | 'hash'>): Promise<boolean> {
    if (block.number === this.tip.number) return block.hash === this.tip.hash
    if (block.number === this.tip.number - 1) {
      return block.hash === this.tip.parentHash
    }
    return block.hash === (await this.hashAt(block.number))
  }

  /** Verify every log-bearing height, including older blocks in a rebuild.
   * Take the timestamp from the very header whose hash we verified. */
  async getLogTimestamps(logs: Log[], from: number) {
    const hashes = new Map<number, string>()
    for (const { blockNumber, blockHash } of logs) {
      assert(
        blockNumber >= from && blockNumber <= this.tip.number && blockHash,
        'Invalid live log range or hash',
      )
      const hash = hashes.get(blockNumber)
      assert(!hash || hash === blockHash, 'Conflicting log block hashes')
      hashes.set(blockNumber, blockHash)
    }

    const numbers = [...hashes.keys()].filter((n) => n !== this.tip.number)
    const headers = numbers.length
      ? await this.rpc.getBlockHeaders(numbers)
      : []
    const timestamps = new Map<number, UnixTime>()
    for (const header of [...headers, this.tip]) {
      if (!hashes.has(header.number)) continue
      assert(
        header.hash === hashes.get(header.number) &&
          (header.number !== this.tip.number - 1 ||
            header.hash === this.tip.parentHash),
        'Log from a different fork',
      )
      assert(
        header.timestamp <= this.tip.timestamp,
        'Log timestamp after chain head',
      )
      timestamps.set(header.number, header.timestamp)
    }
    assert(timestamps.size === hashes.size, 'Missing log block header')
    return timestamps
  }

  async getBlocks(from: number, to: number) {
    const blocks = await Promise.all(
      range(from, to + 1).map((n) => this.getBlock(n)),
    )
    for (let i = 1; i < blocks.length; i++) {
      assert(
        blocks[i].parentHash === blocks[i - 1].hash,
        'Blocks from different forks',
      )
    }
    return blocks
  }

  /** Given a suspected fork, find the last shared block in a contiguous
   * retained window. Probe exponentially backwards, then bisect. An RPC
   * node may disagree with the previous one, so confirm the boundary. */
  async findFork(
    fork: Header,
    stored: (number: number) => Promise<Header | undefined>,
  ) {
    if ((await this.hashAt(fork.number)) === fork.hash) return

    let replaced = fork
    let ancestor: Header | undefined
    let low = -1
    for (let distance = 1; distance <= fork.number; distance *= 2) {
      const block = await stored(fork.number - distance)
      if (!block) {
        low = fork.number - distance
        break
      }
      if (await this.contains(block)) {
        ancestor = block
        low = block.number
        break
      }
      replaced = block
    }
    // A missing probe may have jumped past the oldest retained block.
    while (low + 1 < replaced.number) {
      const middle = Math.floor((low + replaced.number) / 2)
      const block = await stored(middle)
      if (!block || (await this.contains(block))) {
        low = middle
        if (block) ancestor = block
      } else {
        replaced = block
      }
    }

    // Different nodes may have answered during the search. Check both
    // sides again before deleting anything.
    if (ancestor) {
      assert(
        (await this.hashAt(ancestor.number)) === ancestor.hash,
        'Unstable fork ancestor',
      )
    }
    assert(
      (await this.hashAt(replaced.number)) !== replaced.hash,
      'Unstable fork boundary',
    )
    return { ancestor, replaced }
  }
}
