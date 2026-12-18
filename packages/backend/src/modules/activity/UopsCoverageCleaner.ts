import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { TimeLoop } from '../../tools/TimeLoop'

const INTERVAL_MS = UnixTime.DAY * 1000
/** Long enough for first seen to tell a new gap from an old one */
const KEEP_DAYS = 90

/** Deletes the days of UOPS coverage too old to matter, and the gaps not seen since */
export class UopsCoverageCleaner extends TimeLoop {
  constructor(
    private readonly db: Database,
    protected logger: Logger,
  ) {
    super({ intervalMs: INTERVAL_MS })
    this.logger = logger.for(this)
  }

  async run(): Promise<void> {
    const before =
      UnixTime.toStartOf(UnixTime.now(), 'day') - KEEP_DAYS * UnixTime.DAY
    await this.db.unreadUops.deleteBefore(before)
    await this.db.countedUops.deleteBefore(before)
    const gaps = await this.db.uopsGaps.deleteUnseen(before)
    this.logger.info('Deleted old UOPS coverage', { gaps })
  }
}
