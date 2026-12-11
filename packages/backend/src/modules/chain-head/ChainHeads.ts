import type { Logger } from '@l2beat/backend-tools'
import { type IRpcClient, NotFoundOnRpcError } from '@l2beat/shared'
import { assert } from '@l2beat/shared-pure'
import { withCoreFeatureRpcMetricsContext } from '../../tools/coreFeatureRpcMetrics'
import { TimeLoop } from '../../tools/TimeLoop'
import { ChainHead, type Header, type HeadReader } from './ChainHead'

export class ChainHeads {
  private readonly loops = new Map<string, ChainHeadLoop>()

  constructor(private readonly logger: Logger) {}

  subscribe(rpc: IRpcClient, reader: HeadReader) {
    let loop = this.loops.get(rpc.chain)
    if (!loop) {
      loop = new ChainHeadLoop(rpc, this.logger)
      this.loops.set(rpc.chain, loop)
    }
    loop.subscribe(reader)
  }

  start() {
    for (const loop of this.loops.values()) loop.start()
  }
}

export class ChainHeadLoop extends TimeLoop {
  private readonly readers: HeadReader[] = []
  private readonly busy = new Set<HeadReader>()
  private last: Pick<Header, 'number' | 'hash'> | undefined
  private idle = 0
  private skips = 0

  constructor(
    private readonly rpc: IRpcClient,
    protected logger: Logger,
  ) {
    super({ intervalMs: 10_000 })
    this.logger = logger.for(this).tag({ chain: rpc.chain })
  }

  subscribe(reader: HeadReader) {
    this.readers.push(reader)
  }

  async run() {
    if (this.skips > 0) {
      this.skips--
      return
    }

    try {
      const tip = await withCoreFeatureRpcMetricsContext(
        'chainHead',
        { chain: this.rpc.chain, mode: 'head' },
        async () => {
          // On the proxy blockNumber follows the index. 'latest' can be ahead of getLogs.
          const number = await this.rpc.getLatestBlockNumber()
          const full =
            number !== this.last?.number &&
            this.readers.some((r) => r.transactions && !this.busy.has(r))
          const block = await this.fetchTip(number, full)
          assert(block.number === number, 'Invalid block number in response')
          return block
        },
      )
      // A same-height replacement must reach readers even on a quiet chain.
      this.idle = this.last?.hash === tip.hash ? this.idle + 1 : 0
      this.last = {
        number: tip.number,
        hash: tip.hash,
      }
      const head = new ChainHead(tip, this.rpc)
      for (const reader of this.readers) {
        if (this.busy.has(reader)) continue
        this.busy.add(reader)
        void this.deliver(reader, head)
      }
    } catch (error) {
      this.idle++
      if (!(error instanceof NotFoundOnRpcError)) throw error
      this.logger.info('Latest block not served yet')
    } finally {
      // A poll can fall between slots on Ethereum. Slow down only after
      // consecutive idle polls, and never wait more than a minute.
      this.skips = Math.min(5, Math.max(0, this.idle - 1))
    }
  }

  private async fetchTip(number: number, full: boolean) {
    if (full) {
      try {
        return await this.rpc.getBlockWithTransactions(number)
      } catch (error) {
        // A provider can serve logs and headers even when it cannot
        // return a full block. Keep those readers moving independently.
        if (!this.readers.some((r) => !r.transactions && !this.busy.has(r))) {
          throw error
        }
        this.logger.warn('Retrying chain head without transactions', {
          number,
          error,
        })
      }
    }
    return this.rpc.getBlock(number, false)
  }

  private async deliver(reader: HeadReader, head: ChainHead) {
    try {
      await withCoreFeatureRpcMetricsContext(
        reader.feature,
        { chain: this.rpc.chain, mode: 'head' },
        () => reader.read(head),
      )
    } catch (error) {
      this.logger.error('Live reader failed', {
        feature: reader.feature,
        number: head.tip.number,
        error,
      })
    } finally {
      this.busy.delete(reader)
    }
  }
}
