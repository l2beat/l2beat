import {
  setImmediate as afterPendingTimers,
  setTimeout as wait,
} from 'node:timers/promises'
import type { Database } from '@l2beat/database'

/**
 * Hundreds of syncers check for a resync or wipe request at the same moment,
 * and there is almost never one. All checks made in one turn of the event loop
 * share a single query.
 *
 * The query starts after every check that uses it, so no check gets an answer
 * older than its own query would give. Only a "no" is meant to be relied on.
 * After a "maybe" the syncer has to read its own row, so a failed or slow
 * shared query costs time but changes nothing. The timeout is there because the
 * database client has none, and one lost reply would stop every syncer.
 */
export class SharedResyncCheck {
  private upcoming?: Promise<Set<string> | undefined>

  constructor(
    private readonly db: Database,
    private readonly timeoutMs = 1_000,
  ) {}

  async mayBeRequested(pluginName: string, chain: string): Promise<boolean> {
    this.upcoming ??= this.findRequested()
    const requested = await this.upcoming
    return requested === undefined || requested.has(keyOf(pluginName, chain))
  }

  /** Undefined when the database failed or did not answer in time. */
  private async findRequested(): Promise<Set<string> | undefined> {
    await afterPendingTimers()
    // From here on a new check could miss a request, so it needs its own query.
    this.upcoming = undefined

    const timeout = new AbortController()
    try {
      const states = await Promise.race([
        this.db.interopPluginSyncState.getAll(),
        wait(this.timeoutMs, undefined, { signal: timeout.signal }),
      ])
      return (
        states &&
        new Set(
          states
            .filter((s) => s.wipeRequired || s.resyncRequestedFrom !== null)
            .map((s) => keyOf(s.pluginName, s.chain)),
        )
      )
    } catch {
      return undefined
    } finally {
      timeout.abort()
    }
  }
}

function keyOf(pluginName: string, chain: string): string {
  return `${pluginName}:${chain}`
}
