import type { PrivacyApprovedListUpdateSummaryRecord } from '@l2beat/database'
import { median, UnixTime } from '@l2beat/shared-pure'
import type { ChartResolution } from '~/utils/range/range'

/** An update of the list, as the calculations read it. */
export type ApprovedListUpdate = Pick<
  PrivacyApprovedListUpdateSummaryRecord,
  'timestamp' | 'txHash' | 'status' | 'entries' | 'removed' | 'returned'
>

/** Deposits made at one timestamp. */
export interface ApprovedListDeposits {
  timestamp: number
  count: number
}

export interface PrivacyApprovedListStats {
  /** Lists posted, of any status. */
  updates: number
  /** Entries taken off the list, over all updates. */
  removed: number
  /** Updates that took entries off the list. */
  removalUpdates: number
  /** Removed entries that have not come back. */
  stillOff: number
  lastUpdate: number
  /** Lists that could not be read from IPFS. */
  unavailable: number
  /** Lists that do not rebuild the root posted with them. */
  mismatch: number
  /**
   * What is measured against the deposits, over the updates the deposits are
   * indexed up to. Undefined before a verified list among them.
   */
  compared:
    | {
        /** Size of the latest verified list. */
        entries: number
        /** Deposits made before that list was posted. */
        deposits: number
        /**
         * The least share of the list that are decoys, entries that stand for
         * no deposit: every deposit is assumed to be on it.
         */
        decoyShare: number | undefined
        /**
         * Deposits that no list approved so far: those made, less the entries
         * on the list and the removed ones still off it. Every entry is
         * assumed to stand for a deposit, so a list with decoys hides them.
         */
        notApproved: number
        /** Share of updates posted after exactly one deposit. */
        singleDepositShare: number
        /**
         * The median time from a deposit to the next update. Short when the
         * provider posts a list for each deposit instead of on a schedule.
         */
        medianDepositToUpdateSeconds: number | undefined
      }
    | undefined
}

export interface PrivacyApprovedListRemoval {
  timestamp: number
  txHash: string
  removed: number
  /** The removed entries that no later update has listed again. */
  stillOff: number
}

/**
 * One period: the size of the list and the deposits made by its end, the
 * entries removed during it and the lists posted in it that could not be
 * read. Such a list counts as empty: no entry on it can be checked. A period
 * with a removal or such a list has the size of the smallest list posted from
 * then on instead, as a list emptied and filled again before the period ends
 * would not show otherwise.
 */
export type PrivacyApprovedListChartPoint = [
  timestamp: number,
  entries: number,
  deposits: number,
  removed: number,
  unreadable: number,
]

/**
 * Each update that removed entries, oldest first, with what became of them.
 * An entry can be removed again after it came back, which is a new removal.
 */
export function getApprovedListRemovals(
  updates: ApprovedListUpdate[],
): PrivacyApprovedListRemoval[] {
  const removals: PrivacyApprovedListRemoval[] = []
  const offSince = new Map<string, PrivacyApprovedListRemoval>()

  for (const update of updates) {
    for (const leaf of update.returned) {
      const removal = offSince.get(leaf)
      if (!removal) continue
      offSince.delete(leaf)
      removal.stillOff--
    }

    if (update.removed.length === 0) continue
    const removal: PrivacyApprovedListRemoval = {
      timestamp: update.timestamp,
      txHash: update.txHash,
      removed: update.removed.length,
      stillOff: update.removed.length,
    }
    removals.push(removal)
    for (const leaf of update.removed) {
      offSince.set(leaf, removal)
    }
  }

  return removals
}

/**
 * Undefined until a list is posted. Updates and deposits are oldest first,
 * and the deposits are complete up to `depositsUntil`.
 */
export function getApprovedListStats(
  updates: ApprovedListUpdate[],
  deposits: ApprovedListDeposits[],
  depositsUntil: number | undefined,
  removals = getApprovedListRemovals(updates),
): PrivacyApprovedListStats | undefined {
  const lastUpdate = updates.at(-1)
  if (!lastUpdate) return undefined

  return {
    updates: updates.length,
    removed: sum(removals.map((removal) => removal.removed)),
    removalUpdates: removals.length,
    stillOff: sum(removals.map((removal) => removal.stillOff)),
    lastUpdate: lastUpdate.timestamp,
    unavailable: updates.filter((update) => update.status === 'unavailable')
      .length,
    mismatch: updates.filter((update) => update.status === 'mismatch').length,
    compared: compareWithDeposits(updates, deposits, depositsUntil),
  }
}

function compareWithDeposits(
  updates: ApprovedListUpdate[],
  deposits: ApprovedListDeposits[],
  depositsUntil: number | undefined,
): PrivacyApprovedListStats['compared'] {
  if (depositsUntil === undefined) return undefined
  // An update past the deposits would seem to follow none.
  const compared = updates.filter((update) => update.timestamp <= depositsUntil)
  const latest = compared.findLast((update) => update.status === 'verified')
  if (!latest || latest.entries === null) return undefined

  const depositsBefore = sum(
    deposits
      .filter((deposit) => deposit.timestamp < latest.timestamp)
      .map((deposit) => deposit.count),
  )
  const stillOff = sum(
    getApprovedListRemovals(compared).map((removal) => removal.stillOff),
  )
  return {
    entries: latest.entries,
    deposits: depositsBefore,
    decoyShare:
      latest.entries > 0
        ? Math.max(0, 1 - depositsBefore / latest.entries)
        : undefined,
    notApproved: Math.max(0, depositsBefore - latest.entries - stillOff),
    singleDepositShare:
      countDepositsPerUpdate(compared, deposits).filter((count) => count === 1)
        .length / compared.length,
    medianDepositToUpdateSeconds: median(
      getDepositToUpdateSeconds(compared, deposits),
    ),
  }
}

/**
 * For each update the deposits made since the update before it. A deposit in
 * the block of an update came too late for its list and counts for the next.
 */
export function countDepositsPerUpdate(
  updates: Pick<ApprovedListUpdate, 'timestamp'>[],
  deposits: ApprovedListDeposits[],
): number[] {
  let next = 0
  return updates.map((update) => {
    let count = 0
    for (; next < deposits.length; next++) {
      const deposit = deposits[next]
      if (!deposit || deposit.timestamp >= update.timestamp) break
      count += deposit.count
    }
    return count
  })
}

/**
 * For each deposit the time to the next update. That update need not list
 * the deposit: public data does not show which one does. Deposits after the
 * last update wait still and are left out.
 */
export function getDepositToUpdateSeconds(
  updates: Pick<ApprovedListUpdate, 'timestamp'>[],
  deposits: ApprovedListDeposits[],
): number[] {
  const waits: number[] = []
  let next = 0
  for (const deposit of deposits) {
    // As in `countDepositsPerUpdate`, an update in the deposit's block is not its next.
    while (
      next < updates.length &&
      (updates[next]?.timestamp ?? 0) <= deposit.timestamp
    ) {
      next++
    }
    const update = updates[next]
    if (!update) break
    for (let i = 0; i < deposit.count; i++) {
      waits.push(update.timestamp - deposit.timestamp)
    }
  }
  return waits
}

/**
 * The periods from the first update to `to`, both included, or from `from`
 * when that is later. Updates and deposits are oldest first.
 */
export function getApprovedListChart(
  updates: ApprovedListUpdate[],
  deposits: ApprovedListDeposits[],
  range: { from: number | null; to: number },
  resolution: ChartResolution,
): PrivacyApprovedListChartPoint[] {
  const first = updates[0]
  if (!first) return []

  const step = UnixTime.periodToSeconds(resolution)
  const start = UnixTime.toStartOf(
    Math.max(first.timestamp, range.from ?? 0),
    resolution,
  )
  const end = UnixTime.toStartOf(range.to, resolution)

  const chart: PrivacyApprovedListChartPoint[] = []
  let nextUpdate = 0
  let nextDeposit = 0
  let entries = 0
  let depositsMade = 0
  for (let timestamp = start; timestamp <= end; timestamp += step) {
    const periodEnd = timestamp + step
    let removed = 0
    let unreadable = 0
    let smallest: number | undefined
    for (; nextUpdate < updates.length; nextUpdate++) {
      const update = updates[nextUpdate]
      if (!update || update.timestamp >= periodEnd) break
      entries = update.entries ?? 0
      // The first period also reads the updates before it, for the list it starts with.
      if (update.timestamp < timestamp) continue
      removed += update.removed.length
      if (update.status !== 'verified') unreadable++
      if (removed > 0 || unreadable > 0) {
        smallest = Math.min(smallest ?? entries, entries)
      }
    }
    for (; nextDeposit < deposits.length; nextDeposit++) {
      const deposit = deposits[nextDeposit]
      if (!deposit || deposit.timestamp >= periodEnd) break
      depositsMade += deposit.count
    }
    chart.push([
      timestamp,
      smallest ?? entries,
      depositsMade,
      removed,
      unreadable,
    ])
  }
  return chart
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0)
}
