import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import type { UopsCoverageBuffer } from './services/uops/UopsCoverageBuffer'

const SAVE_INTERVAL_MS = 60_000
/** Long enough for first seen to tell a new gap from an old one */
const KEEP_DAYS = 90

/**
 * Saves what the UOPS counter counted and could not read, once a minute, and
 * deletes what is too old to matter, once a day
 */
export class UopsCoverageWriter {
  private prunedDay: UnixTime | undefined
  private running = false

  constructor(
    private readonly buffer: UopsCoverageBuffer,
    private readonly db: Database,
    private readonly logger: Logger,
  ) {
    this.logger = logger.for(this)
  }

  start(): void {
    setInterval(async () => {
      // A slow database must not start a second write over the same rows
      if (this.running) return
      this.running = true
      try {
        await this.save()
        await this.prune()
      } finally {
        this.running = false
      }
    }, SAVE_INTERVAL_MS)
  }

  async save(): Promise<void> {
    const records = this.buffer.take()
    if (records.unread.length === 0 && records.counted.length === 0) {
      return
    }
    try {
      await this.db.transaction(async () => {
        await this.db.unreadUops.addMany(records.unread)
        await this.db.countedUops.addMany(records.counted)
      })
    } catch (error) {
      this.buffer.putBack(records)
      this.logger.error('Could not save UOPS records', { error })
    }
  }

  async prune(now: UnixTime = UnixTime.now()): Promise<void> {
    const today = UnixTime.toStartOf(now, 'day')
    if (this.prunedDay === today) return
    const before = today - KEEP_DAYS * UnixTime.DAY
    try {
      await this.db.unreadUops.deleteBefore(before)
      await this.db.countedUops.deleteBefore(before)
      this.prunedDay = today
    } catch (error) {
      this.logger.error('Could not delete old UOPS coverage', { error })
    }
  }
}
