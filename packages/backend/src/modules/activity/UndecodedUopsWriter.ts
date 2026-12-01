import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import type { UndecodedUopsBuffer } from './services/uops/UndecodedUopsBuffer'

const SAVE_INTERVAL_MS = 60_000

/** Saves what the UOPS analyzers could not decode, once a minute */
export class UndecodedUopsWriter {
  constructor(
    private readonly buffer: UndecodedUopsBuffer,
    private readonly db: Database,
    private readonly logger: Logger,
  ) {
    this.logger = logger.for(this)
  }

  start(): void {
    setInterval(() => void this.save(), SAVE_INTERVAL_MS)
  }

  async save(): Promise<void> {
    const records = this.buffer.take()
    if (records.length === 0) {
      return
    }
    try {
      await this.db.undecodedUops.addMany(records)
    } catch (error) {
      this.buffer.putBack(records)
      this.logger.error('Could not save undecoded user operations', { error })
    }
  }
}
