import type { SyncMetadataRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getActivitySyncState } from './syncState'

const at = (iso: string) => UnixTime.fromDate(new Date(iso))

describe(getActivitySyncState.name, () => {
  // Charts and tables ask for the last full day, the 2nd
  const lastFullDay = at('2026-12-02T00:00:00Z')
  const target = at('2026-12-03T07:00:00Z')
  // Synced days end where the asked-for day does
  const endOfLastFullDay = at('2026-12-03T00:00:00Z')

  it('reads a chain synced to its latest block as synced', () => {
    const state = getActivitySyncState(
      chain({ target, syncedUntil: target }),
      lastFullDay,
    )

    expect(state).toEqual({
      isSynced: true,
      syncedUntil: endOfLastFullDay,
      target,
    })
  })

  it('reads a chain with no blocks for a few hours as synced', () => {
    // Its latest block is from 19:xx yesterday, before today started
    const state = getActivitySyncState(
      chain({ target, syncedUntil: at('2026-12-02T20:00:00Z') }),
      lastFullDay,
    )

    expect(state).toEqual({
      isSynced: true,
      syncedUntil: endOfLastFullDay,
      target,
    })
  })

  it('reads a chain with no blocks for over a day as stopped at its last one', () => {
    // Polygon zkEVM: its RPC still answers with a head from July
    const lastBlockHour = at('2026-07-03T16:00:00Z')
    const state = getActivitySyncState(
      chain({ target, syncedUntil: lastBlockHour }),
      lastFullDay,
    )

    expect(state).toEqual({
      isSynced: false,
      syncedUntil: lastBlockHour,
      target,
    })
  })

  it('reads a chain still catching up as synced to its latest block', () => {
    const latestBlockHour = at('2026-12-01T05:00:00Z')
    const state = getActivitySyncState(
      chain({
        target,
        syncedUntil: latestBlockHour,
        blockSyncedUntil: 900,
      }),
      lastFullDay,
    )

    expect(state).toEqual({
      isSynced: false,
      syncedUntil: latestBlockHour,
      target,
    })
  })
})

function chain(
  record: Pick<SyncMetadataRecord, 'target' | 'syncedUntil'> &
    Partial<SyncMetadataRecord>,
): SyncMetadataRecord {
  return {
    feature: 'activity',
    id: 'chain',
    blockTarget: 1000,
    blockSyncedUntil: 1000,
    ...record,
  }
}
