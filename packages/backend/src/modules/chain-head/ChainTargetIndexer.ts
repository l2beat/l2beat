import { randomUUID } from 'node:crypto'
import type { Logger } from '@l2beat/backend-tools'
import type { Database, LiveChainHeadRecord } from '@l2beat/database'
import type { IRpcClient } from '@l2beat/shared'
import { assert } from '@l2beat/shared-pure'
import { withCoreFeatureRpcMetricsContext } from '../../tools/coreFeatureRpcMetrics'
import { RootIndexer } from '../../tools/uif/indexers/RootIndexer'
import { Retries } from '../../tools/uif/Retries'
import { ChainHead, type Header } from './ChainHead'

export interface LiveBuffer {
  checkpoint(): Promise<Header | undefined>
  // Contiguous histories support bisection. A range reader can only offer
  // the last completed checkpoint at or before a given height.
  stored?(number: number): Promise<Header | undefined>
  checkpointAtOrBefore?(height: number): Promise<Header | undefined>
  // Runs inside the short branch switch transaction. No RPC here.
  rewind(height: number): Promise<void>
}

export function liveRetry() {
  return Retries.exponentialBackOff({
    initialTimeoutMs: 2000,
    maxTimeoutMs: 60_000,
    maxAttempts: Number.POSITIVE_INFINITY,
  })
}

export class ChainTargetIndexer extends RootIndexer {
  private readonly buffers: LiveBuffer[] = []
  private head?: ChainHead
  private idle = 0
  private readonly recent = new Map<number, string>()

  constructor(
    readonly rpc: IRpcClient,
    private readonly db: Database,
    logger: Logger,
  ) {
    super(logger.tag({ chain: rpc.chain }), { tickRetryStrategy: liveRetry() })
  }

  register(buffer: LiveBuffer) {
    this.buffers.push(buffer)
  }

  override initialize() {
    // Bootstrap in a retriable tick. An unavailable RPC must not block startup.
    this.requestTick()
    return Promise.resolve(undefined)
  }

  async tick() {
    const height = await withCoreFeatureRpcMetricsContext(
      'chainHead',
      { chain: this.rpc.chain, mode: 'head' },
      () => this.poll(),
    )
    // Report the ancestor first, then recheck the new branch immediately.
    const delay =
      height < (this.head?.tip.number ?? 0)
        ? 0
        : 10_000 * Math.max(1, this.idle)
    setTimeout(() => this.requestTick(), delay).unref()
    return height
  }

  current(): ChainHead {
    assert(this.head, 'Chain head unavailable')
    return this.head
  }

  /** Serialize publication with branch switches, including across deployments.
   * Advancing the same branch leaves an in-flight batch valid. */
  async commit<T>(head: ChainHead, write: () => Promise<T>): Promise<T> {
    return await this.db.transaction(async () => {
      const current = await this.db.liveChainHead.find(this.rpc.chain, true)
      assert(current?.revision === head.revision, 'Chain revision changed')
      return await write()
    })
  }

  async poll(): Promise<number> {
    const { rpc, db } = this
    const chain = rpc.chain
    const previous = await db.liveChainHead.find(chain)
    // The proxy can serve 'latest' before its log index covers that block.
    const number = await rpc.getLatestBlockNumber()
    const tip = await rpc.getBlock(number, false)
    assert(tip.number === number, 'Invalid block number in response')
    const observed = new ChainHead(tip, rpc, previous?.revision ?? randomUUID())

    const anchors = await this.getAnchors(previous)
    let rewind: number | undefined
    let behind = false
    for (const { anchor, buffers } of anchors) {
      let compare = anchor
      if (anchor.number > number) {
        const at = await this.stored(buffers, number)
        // With only log consumers there may be no contiguous block store.
        // A shorter branch still has to contradict an observed hash.
        const known =
          at?.hash ??
          (anchor.number === number + 1
            ? anchor.parentHash
            : this.recent.get(anchor.number) === anchor.hash
              ? this.recent.get(number)
              : undefined)
        if (!known || known === tip.hash) {
          // A lagging node for one project can still prove a different
          // project's checkpoint is on an abandoned branch.
          behind = true
          continue
        }
        if (!at) {
          const ancestor = await this.sparseAncestor(observed, buffers, number)
          rewind = Math.min(rewind ?? number, ancestor)
          continue
        }
        compare = at
      }
      if (await observed.contains(compare)) continue
      const fork = await observed.findFork(compare, (n) =>
        this.stored(buffers, n),
      )
      assert(fork, 'Inconsistent fork observation')
      const ancestor =
        fork.ancestor?.number ??
        (await this.sparseAncestor(observed, buffers, fork.replaced.number))
      rewind = Math.min(rewind ?? number, ancestor)
    }

    if (behind && rewind === undefined) {
      assert(this.head, 'RPC behind stored checkpoint')
      return this.head.tip.number
    }

    const switched = this.head && previous?.revision !== this.head.revision
    if (rewind !== undefined) {
      assert(
        (await observed.hashAt(number)) === tip.hash,
        'Unstable chain head',
      )
    }
    const revision = rewind === undefined ? observed.revision : randomUUID()
    if (previous?.hash !== tip.hash || rewind !== undefined) {
      const record: LiveChainHeadRecord = {
        chain,
        revision,
        number,
        hash: tip.hash,
        parentHash: tip.parentHash,
        timestamp: tip.timestamp,
      }
      await db.transaction(async () => {
        const locked = await db.liveChainHead.find(chain, true)
        assert(
          locked?.revision === previous?.revision &&
            locked?.hash === previous?.hash,
          'Concurrent chain head change',
        )
        if (previous) await db.liveChainHead.update(record)
        else await db.liveChainHead.insert(record)
        if (rewind !== undefined) {
          for (const buffer of this.buffers) await buffer.rewind(rewind)
        }
      })
    }
    this.idle =
      this.head?.tip.hash === tip.hash ? Math.min(this.idle + 1, 6) : 0
    if (switched || rewind !== undefined) this.recent.clear()
    this.recent.set(number - 1, tip.parentHash)
    this.recent.set(number, tip.hash)
    for (const height of this.recent.keys()) {
      if (height < number - 64) this.recent.delete(height)
    }
    this.head = new ChainHead(tip, rpc, revision)
    // A different writer repaired the buffers while this process was asleep.
    // Reset local scheduling only. The next update resumes from durable rows.
    return switched ? 0 : (rewind ?? number)
  }

  /** The persisted head and sparse readers can share a contiguous history
   * only with a reader that committed the same block. A re-enabled project
   * may have followed a different branch while it was last running. */
  private async getAnchors(previous: Header | undefined) {
    const anchors = new Map<string, { anchor: Header; buffers: LiveBuffer[] }>()
    if (previous) anchors.set(previous.hash, { anchor: previous, buffers: [] })
    const checkpoints = await Promise.all(
      this.buffers.map(async (buffer) => ({
        buffer,
        anchor: await buffer.checkpoint(),
      })),
    )
    for (const { buffer, anchor } of checkpoints) {
      if (!anchor) continue
      const group = anchors.get(anchor.hash) ?? { anchor, buffers: [] }
      group.buffers.push(buffer)
      anchors.set(anchor.hash, group)
    }
    return anchors.values()
  }

  private async sparseAncestor(
    head: ChainHead,
    buffers: LiveBuffer[],
    before: number,
  ) {
    // The persisted root can be ahead of its only reader. In that case
    // the reader's verified checkpoint bounds every row we can retain.
    if (buffers.length === 0 && this.buffers.length === 1) {
      buffers = this.buffers
    }
    // Follow the observed branch through gaps between complete ranges.
    // These reads happen before acquiring the revision lock.
    while (before > 0) {
      let latest: Header | undefined
      for (const buffer of buffers) {
        const checkpoint = await buffer.checkpointAtOrBefore?.(before - 1)
        if (checkpoint && (!latest || checkpoint.number > latest.number)) {
          latest = checkpoint
        }
      }
      if (!latest) return 0
      assert(latest.number < before, 'Invalid checkpoint height')
      head = await head.at(latest.number)
      if (head.tip.hash === latest.hash) return latest.number
      before = latest.number
    }
    return 0
  }

  private async stored(buffers: LiveBuffer[], number: number) {
    for (const buffer of buffers) {
      const block = await buffer.stored?.(number)
      if (block) return block
    }
  }
}
