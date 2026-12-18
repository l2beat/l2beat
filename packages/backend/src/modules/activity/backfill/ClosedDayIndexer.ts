import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { type ProjectId, UnixTime } from '@l2beat/shared-pure'
import type { Clock } from '../../../tools/Clock'
import { createIndexerId } from '../../../tools/uif/indexerIdentity'
import { RootIndexer } from '../../../tools/uif/indexers/RootIndexer'

/**
 * Reports the days the live activity indexer has finished, so a recount is
 * asked for a day only once its counts are final. DayTargetIndexer goes by
 * the clock: at midnight it would offer a day the live indexer is still
 * a few blocks short of.
 */
export class ClosedDayIndexer extends RootIndexer {
  constructor(
    logger: Logger,
    private readonly clock: Clock,
    private readonly db: Database,
    private readonly projectId: ProjectId,
  ) {
    super(logger.tag({ tag: projectId, project: projectId }))
  }

  override async initialize() {
    this.clock.onNewHour(() => this.requestTick())
    return { safeHeight: await this.tick() }
  }

  async tick(): Promise<number> {
    return await getClosedHeight(this.db, this.projectId)
  }
}

/**
 * The height of the last closed day. As in DayTargetIndexer, a height is the
 * UTC day number at the end of the day. A day is closed once the live indexer
 * is safely past its last block, and so is every day before it, with or
 * without an activity row.
 */
export async function getClosedHeight(db: Database, projectId: ProjectId) {
  const live = await db.indexerState.findByIndexerId(
    createIndexerId('activity_block_indexer', projectId),
  )
  if (!live) return 0
  const day = await db.activity.getLastDayEndingBefore(
    projectId,
    live.safeHeight,
  )
  return day === undefined ? 0 : UnixTime.toDays(day) + 1
}
