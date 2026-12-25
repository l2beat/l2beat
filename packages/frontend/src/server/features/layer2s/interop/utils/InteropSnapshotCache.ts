import type { Logger } from '@l2beat/backend-tools'
import { UnixTime } from '@l2beat/shared-pure'
import type { AggregatedInteropTransferWithTokens } from '../types'

/**
 * The version check misses rows edited by hand, so they show up after this
 * long, like in the caches built on top of the snapshot.
 */
const MAX_AGE = 10 * UnixTime.MINUTE

/** Past this a load may never finish, so new requests stop waiting for it. */
const MAX_LOAD_TIME = 30

type SnapshotRecords = readonly AggregatedInteropTransferWithTokens[]

interface Snapshot {
  timestamp: UnixTime
  version: string
}

interface InteropSnapshotCacheDeps {
  /** Must change whenever the snapshot's rows are written again. */
  getVersion: (timestamp: UnixTime) => Promise<string | undefined>
  read: (timestamp: UnixTime) => Promise<SnapshotRecords>
  logger: Logger
}

/**
 * Keeps the newest interop snapshot in memory, as it changes hourly but many
 * pages are built from it. Asks the database for the snapshot's version every
 * time, because a snapshot can be replaced under the same timestamp.
 *
 * Holds one snapshot and loads one at a time, so that requests for old
 * snapshots can't fill the memory.
 */
export class InteropSnapshotCache {
  private cached:
    | (Snapshot & { records: SnapshotRecords; loadedAt: UnixTime })
    | undefined
  private loading:
    | (Snapshot & {
        records: Promise<SnapshotRecords | undefined>
        startedAt: UnixTime
      })
    | undefined

  constructor(private readonly $: InteropSnapshotCacheDeps) {}

  /** Undefined when in doubt; the caller then has to query the database. */
  async get(timestamp: UnixTime): Promise<SnapshotRecords | undefined> {
    if (this.hasNewerThan(timestamp)) return undefined

    try {
      const version = await this.$.getVersion(timestamp)
      if (version === undefined) return undefined

      return await this.getVersioned({ timestamp, version })
    } catch (error) {
      this.$.logger.warn('Failed to load the interop snapshot', {
        timestamp,
        error,
      })
      return undefined
    }
  }

  private getVersioned(
    snapshot: Snapshot,
  ): SnapshotRecords | Promise<SnapshotRecords | undefined> | undefined {
    const cached = this.getFresh()
    if (cached && isSame(cached, snapshot)) return cached.records
    if (
      this.loading &&
      UnixTime.now() < this.loading.startedAt + MAX_LOAD_TIME
    ) {
      return isSame(this.loading, snapshot) ? this.loading.records : undefined
    }
    if (this.hasNewerThan(snapshot.timestamp)) return undefined

    const loading = {
      ...snapshot,
      startedAt: UnixTime.now(),
      records: this.load(snapshot).finally(() => {
        if (this.loading === loading) this.loading = undefined
      }),
    }
    this.loading = loading
    return loading.records
  }

  private async load(snapshot: Snapshot): Promise<SnapshotRecords | undefined> {
    const loadedAt = UnixTime.now()
    const records = await this.$.read(snapshot.timestamp)
    // Lanes and tokens are separate queries, so a write in between mixes two
    // versions of the snapshot.
    const version = await this.$.getVersion(snapshot.timestamp)
    if (version !== snapshot.version) return undefined

    // A slow load can end after a newer snapshot is already in memory
    if (!this.hasNewerThan(snapshot.timestamp)) {
      this.cached = { ...snapshot, records, loadedAt }
    }
    return records
  }

  private hasNewerThan(timestamp: UnixTime): boolean {
    const cached = this.getFresh()
    return cached !== undefined && cached.timestamp > timestamp
  }

  private getFresh() {
    return this.cached && UnixTime.now() < this.cached.loadedAt + MAX_AGE
      ? this.cached
      : undefined
  }
}

function isSame(a: Snapshot, b: Snapshot): boolean {
  return a.timestamp === b.timestamp && a.version === b.version
}
