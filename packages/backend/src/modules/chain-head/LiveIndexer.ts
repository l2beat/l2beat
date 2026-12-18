import type { Logger } from '@l2beat/backend-tools'
import { assert, type UnixTime } from '@l2beat/shared-pure'
import { withCoreFeatureRpcMetricsContext } from '../../tools/coreFeatureRpcMetrics'
import { ChildIndexer } from '../../tools/uif/indexers/ChildIndexer'
import type { ChainHead, Header } from './ChainHead'
import {
  type ChainTargetIndexer,
  type LiveBuffer,
  liveRetry,
} from './ChainTargetIndexer'

/** UIF schedules a bounded window. The rows themselves are the durable cursor.
 * Reconcile them even on restart at the exact same height. */
export abstract class LiveIndexer extends ChildIndexer implements LiveBuffer {
  constructor(
    protected readonly target: ChainTargetIndexer,
    private readonly feature: string,
    logger: Logger,
  ) {
    super(logger.tag({ chain: target.rpc.chain }), [target], {
      updateRetryStrategy: liveRetry(),
      invalidateRetryStrategy: liveRetry(),
    })
    target.register(this)
  }

  get name(): string {
    return this.feature
  }

  override initialize() {
    return Promise.resolve({ safeHeight: 0 })
  }

  override async setInitialState() {}
  override async setSafeHeight() {}

  override invalidate(height: number) {
    // The target has already removed orphaned rows in the revision transaction.
    // Repeating the deletion could undo a concurrent writer's repaired data.
    return Promise.resolve(height)
  }

  override async update(_from: number, to: number) {
    const head = this.target.current()
    assert(to <= head.tip.number, 'Target moved during live update')
    return await withCoreFeatureRpcMetricsContext(
      this.feature,
      { chain: head.rpc.chain, mode: 'head' },
      () => this.sync(head, to),
    )
  }

  abstract retainedFrom(): UnixTime
  abstract checkpoint(): Promise<Header | undefined>
  abstract rewind(height: number): Promise<void>
  protected abstract sync(head: ChainHead, to: number): Promise<number>
}
