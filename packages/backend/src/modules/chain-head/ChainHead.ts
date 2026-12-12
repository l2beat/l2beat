import type {
  EVMBlock,
  EVMBlockWithTransactions,
  IRpcClient,
} from '@l2beat/shared'
import { assert } from '@l2beat/shared-pure'
import range from 'lodash/range'

export type Header = Pick<
  EVMBlock,
  'number' | 'hash' | 'parentHash' | 'timestamp'
>

// A numbered observation bound to the revision that accepted it.
export class ChainHead {
  // Keep only hashes for the verified path. Fork probes and successive
  // activity batches can reuse the same proof until the target changes.
  private readonly ancestors = new Map<number, string>()
  private oldest: EVMBlock

  constructor(
    readonly tip: EVMBlock,
    readonly rpc: IRpcClient,
    readonly revision: string,
  ) {
    this.oldest = tip
    this.ancestors.set(tip.number, tip.hash)
    this.ancestors.set(tip.number - 1, tip.parentHash)
  }

  /** Inherit only the part still needed by lagging readers, and only
   * after the new tip has proven the link to the previous observation. */
  async inheritAncestry(previous: ChainHead, from: number) {
    if (
      previous.revision !== this.revision ||
      previous.tip.number <= from ||
      previous.tip.number > this.tip.number ||
      !(await this.contains(previous.tip))
    )
      return
    for (let n = previous.tip.number - 1; n >= from; n--) {
      const hash = previous.ancestors.get(n)
      if (hash === undefined) break
      this.ancestors.set(n, hash)
    }
  }

  async getBlock(number: number): Promise<EVMBlockWithTransactions> {
    assert(number <= this.tip.number, 'Block above chain head')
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
    assert(
      block.number >= 0 && block.number <= this.tip.number,
      'Invalid ancestor height',
    )
    if (!this.ancestors.has(block.number)) {
      // A load balancer can serve the same stale hash for both a full
      // block and a numbered header. Only parent links bind it to the tip.
      const last = await this.walkBack(
        block.number + 1,
        (header) => {
          this.ancestors.set(header.number - 1, header.parentHash)
        },
        this.oldest,
      )
      if (last.number < this.oldest.number) this.oldest = last
    }
    return this.ancestors.get(block.number) === block.hash
  }

  private async walkBack(
    oldest: number,
    visit?: (header: Header) => void,
    startBlock = this.tip,
  ) {
    assert(oldest >= 0 && oldest <= this.tip.number, 'Invalid ancestry range')
    let child = startBlock
    visit?.(child)
    // Fetch headers in bounded batches and verify them from newest to oldest.
    while (child.number > oldest) {
      const start = Math.max(oldest, child.number - 128)
      const numbers = range(start, child.number)
      const headers = await this.rpc.getBlockHeaders(numbers)
      assert(headers.length === numbers.length, 'Missing block header')
      for (let i = headers.length - 1; i >= 0; i--) {
        const parent = headers[i]
        assert(
          parent.number === child.number - 1 &&
            child.parentHash === parent.hash,
          'Broken chain ancestry',
        )
        visit?.(parent)
        child = parent
      }
    }
    return child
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
    assert(
      await this.contains(blocks[blocks.length - 1]),
      'Batch ends on a different fork',
    )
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
