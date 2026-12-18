import { setTimeout as delay } from 'node:timers/promises'
import type { Database } from '@l2beat/database'
import type { IRpcClient } from '@l2beat/shared'
import { assert, type ProjectId } from '@l2beat/shared-pure'

const RATE_SHARE = 0.25
const PAUSE_AFTER_RATE_CUT_MS = 5 * 60_000
const POLL_MS = 1000

interface Dependencies {
  db: Database
  projectId: ProjectId
  rpc: Pick<IRpcClient, 'getRateLimit'>
  now?: () => number
  sleep?: (ms: number) => Promise<unknown>
}

/**
 * Paces historical reads at a quarter of the RPC rate, and only while live
 * indexing is caught up and has nothing queued.
 */
export class RpcShare {
  private nextRequest = 0
  private previousRate = 0
  private readonly now: () => number
  private readonly sleep: (ms: number) => Promise<unknown>

  constructor(private readonly $: Dependencies) {
    this.now = $.now ?? Date.now
    this.sleep = $.sleep ?? delay
  }

  /** Resolves when one more RPC request may be sent. */
  async take() {
    while (true) {
      if (this.nextRequest > this.now()) {
        await this.sleep(this.nextRequest - this.now())
      }
      const sync = await this.$.db.syncMetadata.getByFeatureAndId(
        'activity',
        this.$.projectId,
      )
      // Read after the query: the queue and the rate can change during it.
      const limit = this.$.rpc.getRateLimit()
      assert(
        limit && limit.effectiveCallsPerMinute > 0,
        'RPC rate limit unavailable',
      )
      const rate = limit.effectiveCallsPerMinute
      if (rate < this.previousRate) {
        // The provider has just refused calls. Leave it to live indexing.
        this.previousRate = rate
        await this.sleep(PAUSE_AFTER_RATE_CUT_MS)
        continue
      }
      if (
        limit.queueLength > 0 ||
        sync?.blockTarget == null ||
        sync.blockSyncedUntil === null ||
        sync.blockSyncedUntil < sync.blockTarget
      ) {
        await this.sleep(POLL_MS)
        continue
      }
      this.previousRate = rate
      this.nextRequest = this.now() + Math.ceil(60_000 / (rate * RATE_SHARE))
      return
    }
  }
}
