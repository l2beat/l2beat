import type { PrivacyApprovedListUpdateSummaryRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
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
  /** Size of the latest verified list. */
  entries: number
  /** Deposits made before that list was posted. */
  deposits: number
  /** Entries taken off the list, over all updates. */
  removed: number
  /** Updates that took entries off the list. */
  removalUpdates: number
  /** Removed entries that have not come back. */
  stillOff: number
  /** The longest an entry was off the list before it came back. */
  longestOffSeconds: number | undefined
  /**
   * The least share of the list that stands for no deposit: every deposit is
   * assumed to be on it.
   */
  paddingShare: number | undefined
  /** Share of updates posted after exactly one deposit. */
  singleDepositShare: number
  medianUpdateGapSeconds: number | undefined
  lastUpdate: number
  /** Lists no gateway served. */
  unavailable: number
  /** Lists that do not rebuild the root posted with them. */
  mismatch: number
}

export interface PrivacyApprovedListRemoval {
  timestamp: number
  txHash: string
  removed: number
  /** The removed entries that came back, by the update that listed them again. */
  returned: { count: number; afterSeconds: number }[]
  stillOff: number
}

/**
 * One period: the size of the list and the deposits made by its end, and the
 * entries removed during it. The size is null before the first verified list.
 */
export type PrivacyApprovedListChartPoint = [
  timestamp: number,
  entries: number | null,
  deposits: number,
  removed: number,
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
      const afterSeconds = update.timestamp - removal.timestamp
      const group = removal.returned.find(
        (returned) => returned.afterSeconds === afterSeconds,
      )
      if (group) {
        group.count++
      } else {
        removal.returned.push({ count: 1, afterSeconds })
      }
    }

    if (update.removed.length === 0) continue
    const removal: PrivacyApprovedListRemoval = {
      timestamp: update.timestamp,
      txHash: update.txHash,
      removed: update.removed.length,
      returned: [],
      stillOff: update.removed.length,
    }
    removals.push(removal)
    for (const leaf of update.removed) {
      offSince.set(leaf, removal)
    }
  }

  return removals
}

/** Undefined until a list is verified. Updates and deposits are oldest first. */
export function getApprovedListStats(
  updates: ApprovedListUpdate[],
  deposits: ApprovedListDeposits[],
  removals = getApprovedListRemovals(updates),
): PrivacyApprovedListStats | undefined {
  const latest = updates.findLast(
    (update) => update.status === 'verified' && update.entries !== null,
  )
  const lastUpdate = updates.at(-1)
  if (!latest || latest.entries === null || !lastUpdate) return undefined

  const depositsBefore = sumDeposits(deposits, latest.timestamp)
  const offTimes = removals.flatMap((removal) =>
    removal.returned.map((returned) => returned.afterSeconds),
  )
  const gaps = updates
    .slice(1)
    .map((update, i) => update.timestamp - (updates[i]?.timestamp ?? 0))
    .sort((a, b) => a - b)

  return {
    updates: updates.length,
    entries: latest.entries,
    deposits: depositsBefore,
    removed: sum(removals.map((removal) => removal.removed)),
    removalUpdates: removals.length,
    stillOff: sum(removals.map((removal) => removal.stillOff)),
    longestOffSeconds: offTimes.length > 0 ? Math.max(...offTimes) : undefined,
    paddingShare:
      latest.entries > 0
        ? Math.max(0, 1 - depositsBefore / latest.entries)
        : undefined,
    singleDepositShare:
      countDepositsPerUpdate(updates, deposits).filter((count) => count === 1)
        .length / updates.length,
    medianUpdateGapSeconds: gaps[Math.floor(gaps.length / 2)],
    lastUpdate: lastUpdate.timestamp,
    unavailable: updates.filter((update) => update.status === 'unavailable')
      .length,
    mismatch: updates.filter((update) => update.status === 'mismatch').length,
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
  let entries: number | null = null
  let depositsMade = 0
  for (let timestamp = start; timestamp <= end; timestamp += step) {
    const periodEnd = timestamp + step
    let removed = 0
    for (; nextUpdate < updates.length; nextUpdate++) {
      const update = updates[nextUpdate]
      if (!update || update.timestamp >= periodEnd) break
      if (update.status === 'verified') entries = update.entries
      if (update.timestamp >= timestamp) removed += update.removed.length
    }
    for (; nextDeposit < deposits.length; nextDeposit++) {
      const deposit = deposits[nextDeposit]
      if (!deposit || deposit.timestamp >= periodEnd) break
      depositsMade += deposit.count
    }
    chart.push([timestamp, entries, depositsMade, removed])
  }
  return chart
}

function sumDeposits(deposits: ApprovedListDeposits[], before: number) {
  return sum(
    deposits
      .filter((deposit) => deposit.timestamp < before)
      .map((deposit) => deposit.count),
  )
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0)
}
