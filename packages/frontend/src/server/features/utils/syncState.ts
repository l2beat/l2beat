import type { SyncMetadataRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'

export interface SyncState {
  isSynced: boolean
  syncedUntil: UnixTime
  target: UnixTime
}

export function getSyncState(
  record: SyncMetadataRecord,
  timestamp: UnixTime,
): SyncState {
  const isSynced = isFeatureSynced(record, timestamp)
  const syncedUntil = isSynced
    ? record.target
    : (record.syncedUntil ?? UnixTime.now())
  return {
    isSynced,
    syncedUntil: Math.min(syncedUntil, timestamp),
    target: record.target,
  }
}

export function getActivitySyncState(
  record: SyncMetadataRecord,
  timestamp: UnixTime,
): SyncState {
  // Activity target in SyncMetadata is always the end of the day
  // Adjusted range is always the start of the day (fully synced timestamp), so we need to add 1 day to get the end of the day
  return getSyncState(record, timestamp + 1 * UnixTime.DAY)
}

function isFeatureSynced(
  record: SyncMetadataRecord,
  timestamp: UnixTime,
): boolean {
  return (
    (record.target >= timestamp &&
      record.syncedUntil &&
      record.syncedUntil >= timestamp) ||
    isCaughtUpWithChain(record)
  )
}

/** How long a chain may go without a block before we read it as stopped */
const MAX_HEAD_AGE = UnixTime.DAY

/**
 * Whether a project holds all its chain's activity up to its target. A block
 * chain synced to its block target does, even after a quiet spell. Its
 * syncedUntil then ends the hour of its latest block, so a target over a day
 * later means the chain stopped: what came after that block is unknown, not
 * zero. Projects counted per day or hour have no blocks and always pass
 */
export function isCaughtUpWithChain(record: SyncMetadataRecord): boolean {
  if (record.blockSyncedUntil !== record.blockTarget) return false
  if (record.blockTarget === null || record.syncedUntil === null) return true
  return record.target - record.syncedUntil <= MAX_HEAD_AGE
}
