import type { Logger } from '@l2beat/backend-tools'
import { UnixTime } from '@l2beat/shared-pure'
import type { Clock } from '../../../tools/Clock'
import { RootIndexer } from '../../../tools/uif/indexers/RootIndexer'

export class DayTargetIndexer extends RootIndexer {
  constructor(
    logger: Logger,
    private readonly clock: Clock,
    private readonly options?: {
      onTick?: (targetTimestamp: number) => Promise<void>
    },
  ) {
    super(logger)
  }

  override async initialize() {
    this.clock.onNewHour(() => this.requestTick())
    return { safeHeight: await this.tick() }
  }

  async tick(): Promise<number> {
    // Today isn't fully processed by the sources yet, so sync up to its start
    const target = UnixTime.toStartOf(this.clock.getLastHour(), 'day')
    const day = UnixTime.toDays(target)

    await this.options?.onTick?.(target)

    return Promise.resolve(day)
  }
}
