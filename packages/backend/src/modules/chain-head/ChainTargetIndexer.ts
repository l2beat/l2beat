import { randomUUID } from 'node:crypto'
import type { Logger } from '@l2beat/backend-tools'
import type { Database, LiveChainHeadRecord } from '@l2beat/database'
import type { IRpcClient } from '@l2beat/shared'
import { assert, type UnixTime } from '@l2beat/shared-pure'
import { withCoreFeatureRpcMetricsContext } from '../../tools/coreFeatureRpcMetrics'
import { RootIndexer } from '../../tools/uif/indexers/RootIndexer'
import { Retries } from '../../tools/uif/Retries'
import { ChainHead, type Header } from './ChainHead'

export interface LiveBuffer {
  readonly name?: string
  retainedFrom(): UnixTime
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
      if (current?.revision !== head.revision) {
        this.logger.warn('Chain revision conflict', {
          tip: head.tip.number,
          expected: head.revision,
          current: current?.revision,
        })
      }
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
    // If every reader would start fresh, fence old writes instead of
    // proving a path back through an arbitrarily long outage.
    const expired =
      previous &&
      previous.number < number &&
      this.buffers.every((buffer) => previous.timestamp < buffer.retainedFrom())
    const root = expired ? undefined : previous
    const observed = new ChainHead(tip, rpc, root?.revision ?? randomUUID())

    const anchors = await this.getAnchors(root)
    const retained = (block: Header, buffers: LiveBuffer[]) =>
      buffers.some((buffer) => block.timestamp >= buffer.retainedFrom())
    const oldest = Math.min(
      number,
      ...anchors.map(({ anchor, buffers }) =>
        retained(anchor, buffers) ? anchor.number : number,
      ),
    )
    // A peer may have advanced the stored root beyond our last observation.
    // Prove the link to the local tip before checking any stalled readers.
    if (this.head) await observed.inheritAncestry(this.head, oldest)
    const verified = new Map<LiveBuffer, number>()
    const forks = new Set<Header>()
    let behind = false
    // getAnchors puts the persisted root first. Once it proves RPC lag,
    // independent readers only need verification if they can still resume.
    let needEvidence = root && root.number > number
    for (const { anchor, buffers } of anchors) {
      // An unrelated reader cannot establish which branch the root is on.
      if (root && anchor !== root && needEvidence && !forks.has(root)) break
      let compare = anchor
      if (anchor.number > number) {
        const at = await this.stored(buffers, number, 'evidence')
        // With only log consumers there may be no contiguous block store.
        // A shorter branch still has to contradict an observed hash.
        const known =
          at?.hash ??
          (anchor.number === number + 1
            ? anchor.parentHash
            : this.recent.get(anchor.number) === anchor.hash
              ? this.recent.get(number)
              : undefined)
        behind = true
        if (known === tip.hash) {
          if (anchor === root) needEvidence = false
          for (const buffer of buffers) {
            if (tip.timestamp >= buffer.retainedFrom())
              verified.set(buffer, number)
          }
          continue
        }
        if (!at && known) {
          forks.add(anchor)
          const ancestor = await this.sparseAncestor(observed, buffers, number)
          for (const buffer of buffers) verified.set(buffer, ancestor)
          continue
        }
        // After restart the recent map is empty. Even a checkpoint below
        // the shorter tip can prove that the branch has changed.
        const evidence =
          at ?? (await this.latestCheckpoint(buffers, number, 'evidence'))
        if (!evidence) continue
        compare = evidence
      }
      // An active reader's only evidence below the tip may itself be expired.
      if (
        !needEvidence &&
        anchor !== root &&
        compare.number < number &&
        !retained(anchor, buffers)
      )
        continue
      if (await observed.contains(compare)) {
        if (anchor === root && compare.number === number) needEvidence = false
        for (const buffer of buffers) {
          if (compare.timestamp >= buffer.retainedFrom())
            verified.set(buffer, compare.number)
        }
        continue
      }
      const fork = await observed.findFork(compare, (n) =>
        this.stored(buffers, n, 'retain'),
      )
      assert(fork, 'Inconsistent fork observation')
      forks.add(anchor)
      const ancestor =
        fork.ancestor?.number ??
        (await this.sparseAncestor(observed, buffers, fork.replaced.number))
      for (const buffer of buffers) verified.set(buffer, ancestor)
    }

    const forked = forks.size > 0
    if (behind && !forked) {
      this.logger.warn('RPC behind stored chain head', {
        rpcNumber: number,
        storedNumber: previous?.number,
        localNumber: this.head?.tip.number,
      })
      assert(this.head, 'RPC behind stored checkpoint')
      return this.head.tip.number
    }

    const switched = this.head && previous?.revision !== this.head.revision
    if (forked) {
      assert(
        (await observed.hashAt(number)) === tip.hash,
        'Unstable chain head',
      )
    }
    // A lagging RPC can expose a re-enabled reader on another branch.
    // Fence its writes without moving the root or trimming healthy readers.
    const readerOnly = root && forked && !forks.has(root)
    const accepted = readerOnly && root.number > number ? root : tip
    const rewind = readerOnly
      ? anchors
          .filter(({ anchor }) => forks.has(anchor))
          .flatMap(({ buffers }) => buffers)
      : this.buffers
    const revision = forked ? randomUUID() : observed.revision
    if (previous?.hash !== tip.hash || forked) {
      const record: LiveChainHeadRecord = {
        chain,
        revision,
        number: accepted.number,
        hash: accepted.hash,
        parentHash: accepted.parentHash,
        timestamp: accepted.timestamp,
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
        if (forked) {
          // A fork can replace the root while all readers are still on
          // valid, different heights. Trim each to its own verified prefix.
          for (const buffer of rewind)
            await buffer.rewind(verified.get(buffer) ?? 0)
        }
      })
    }
    this.idle =
      this.head?.tip.hash === tip.hash ? Math.min(this.idle + 1, 6) : 0
    if (switched || forked || expired) this.recent.clear()
    this.recent.set(accepted.number - 1, accepted.parentHash)
    this.recent.set(accepted.number, accepted.hash)
    for (const height of this.recent.keys()) {
      if (height < accepted.number - 64) this.recent.delete(height)
    }
    this.head = forked ? new ChainHead(accepted, rpc, revision) : observed
    const rewindTo = forked
      ? Math.min(number, ...rewind.map((b) => verified.get(b) ?? 0))
      : number
    if (forked) {
      const highestForked = Math.max(...[...forks].map((f) => f.number))
      this.logger.warn('Chain fork detected', {
        tip: accepted.number,
        previous: previous?.number,
        depth: Math.max(0, highestForked - rewindTo),
        readerOnly: Boolean(readerOnly),
        rewound: rewind.map((b) => ({
          reader: b.name ?? 'unknown',
          to: verified.get(b) ?? 0,
        })),
      })
    }
    // A different writer repaired the buffers while this process was asleep.
    // Reset local scheduling only. The next update resumes from durable rows.
    if (switched) return 0
    return rewindTo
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
    return [...anchors.values()]
  }

  private async sparseAncestor(
    head: ChainHead,
    buffers: LiveBuffer[],
    before: number,
  ) {
    while (before > 0) {
      const latest = await this.latestCheckpoint(buffers, before - 1, 'retain')
      if (!latest) return 0
      if (await head.contains(latest)) return latest.number
      before = latest.number
    }
    return 0
  }

  private async latestCheckpoint(
    buffers: LiveBuffer[],
    height: number,
    use: 'evidence' | 'retain',
  ) {
    let latest: Header | undefined
    for (const buffer of buffers) {
      const checkpoint = await buffer.checkpointAtOrBefore?.(height)
      if (
        !checkpoint ||
        (use === 'retain' && checkpoint.timestamp < buffer.retainedFrom())
      )
        continue
      if (!latest || checkpoint.number > latest.number) {
        assert(checkpoint.number <= height, 'Invalid checkpoint height')
        latest = checkpoint
      }
    }
    return latest
  }

  private async stored(
    buffers: LiveBuffer[],
    number: number,
    use: 'evidence' | 'retain',
  ) {
    for (const buffer of buffers) {
      const block = await buffer.stored?.(number)
      if (
        block &&
        (use === 'evidence' || block.timestamp >= buffer.retainedFrom())
      )
        return block
    }
  }
}
