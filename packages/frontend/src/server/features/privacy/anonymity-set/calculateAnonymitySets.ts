import type { PrivacyAnonymitySetSenderDayRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import type { PrivacyAnonymitySetSeries } from './getPrivacyAnonymitySetSeries'

/** Length of the rolling distinct-depositor window, in UTC days. */
export const ANONYMITY_SET_WINDOW_DAYS = 30

export type PrivacyAnonymitySetHistoryPoint = [
  timestamp: number,
  ...values: number[],
]

export type PrivacyAnonymitySetHoldingDurationPoint = [
  days: number,
  ...values: number[],
]

export function calculateAnonymitySetHistory(
  rows: PrivacyAnonymitySetSenderDayRecord[],
  series: PrivacyAnonymitySetSeries[],
  endpoints: number[],
  passRate?: number,
): PrivacyAnonymitySetHistoryPoint[] {
  const valuesBySeries = series.map((item) =>
    calculateSeriesHistory(rows, item, endpoints, passRate),
  )

  return endpoints.map((timestamp, index) => [
    timestamp,
    ...valuesBySeries.map((values) => values[index] ?? 0),
  ])
}

export function calculateAnonymitySetHoldingDuration(
  rows: PrivacyAnonymitySetSenderDayRecord[],
  series: PrivacyAnonymitySetSeries[],
  endpoint: number,
  durations: number[],
  passRate?: number,
): PrivacyAnonymitySetHoldingDurationPoint[] {
  if (durations.length === 0) return []

  const maximumDays = Math.max(...durations)
  const valuesBySeries = series.map((item) => {
    const threshold = BigInt(item.minimumAmount)
    if (passRate !== undefined) {
      return calculateSeriesHoldingDurationAfterBreak(
        rows,
        item,
        threshold,
        endpoint,
        maximumDays,
        passRate,
      )
    }

    const latestBySender = new Map<string, number>()

    for (const row of rows) {
      if (
        row.projectId !== item.projectId ||
        row.bucketId !== item.bucketId ||
        row.maximumAmount < threshold ||
        row.timestamp >= endpoint
      ) {
        continue
      }

      const current = latestBySender.get(row.sender)
      if (current === undefined || row.timestamp > current) {
        latestBySender.set(row.sender, row.timestamp)
      }
    }

    const additions = new Array<number>(maximumDays + 1).fill(0)
    for (const timestamp of latestBySender.values()) {
      const age = endpoint - timestamp
      const firstQualifyingDay = Math.ceil(age / UnixTime.DAY)
      if (firstQualifyingDay <= maximumDays) {
        const index = Math.max(1, firstQualifyingDay)
        additions[index] = (additions[index] ?? 0) + 1
      }
    }

    const result = new Array<number>(maximumDays + 1).fill(0)
    for (let day = 1; day <= maximumDays; day++) {
      result[day] = (result[day - 1] ?? 0) + (additions[day] ?? 0)
    }
    return result
  })

  return durations.map((days) => [
    days,
    ...valuesBySeries.map((values) => values[days] ?? 0),
  ])
}

function calculateSeriesHoldingDurationAfterBreak(
  rows: PrivacyAnonymitySetSenderDayRecord[],
  series: PrivacyAnonymitySetSeries,
  threshold: bigint,
  endpoint: number,
  maximumDays: number,
  passRate: number,
): number[] {
  const qualifyingRows = rows
    .filter(
      (row) =>
        row.projectId === series.projectId &&
        row.bucketId === series.bucketId &&
        row.maximumAmount >= threshold &&
        row.timestamp < endpoint,
    )
    .sort((a, b) => b.timestamp - a.timestamp)

  const failRate = 1 - passRate
  const depositsBySender = new Map<string, number>()
  const survivalAdditions = new Array<number>(maximumDays + 1).fill(0)
  const withdrawerAdditions = new Array<number>(maximumDays + 1).fill(0)
  const depositAdditions = new Array<number>(maximumDays + 1).fill(0)

  for (const row of qualifyingRows) {
    const age = endpoint - row.timestamp
    const firstQualifyingDay = Math.ceil(age / UnixTime.DAY)
    if (firstQualifyingDay > maximumDays) break

    const index = Math.max(1, firstQualifyingDay)
    const previous = depositsBySender.get(row.sender) ?? 0
    const next = previous + row.depositCount
    depositsBySender.set(row.sender, next)
    // A depositor with k unrelated deposits stays a candidate with probability
    // 1 - q^k, and is the true withdrawer (who always passes, adding +q^k) with
    // probability k / D. Telescoping both sums gives exact values for every day.
    const previousFail = failRate ** previous
    const nextFail = failRate ** next
    survivalAdditions[index] =
      (survivalAdditions[index] ?? 0) + (previousFail - nextFail)
    withdrawerAdditions[index] =
      (withdrawerAdditions[index] ?? 0) +
      (next * nextFail - previous * previousFail)
    depositAdditions[index] = (depositAdditions[index] ?? 0) + row.depositCount
  }

  const result = new Array<number>(maximumDays + 1).fill(0)
  let runningSurvival = 0
  let runningWithdrawer = 0
  let runningDeposits = 0
  for (let day = 1; day <= maximumDays; day++) {
    runningSurvival += survivalAdditions[day] ?? 0
    runningWithdrawer += withdrawerAdditions[day] ?? 0
    runningDeposits += depositAdditions[day] ?? 0
    result[day] =
      runningDeposits === 0
        ? 0
        : Math.round(runningSurvival + runningWithdrawer / runningDeposits)
  }
  return result
}

function calculateSeriesHistory(
  rows: PrivacyAnonymitySetSenderDayRecord[],
  series: PrivacyAnonymitySetSeries,
  endpoints: number[],
  passRate?: number,
): number[] {
  const threshold = BigInt(series.minimumAmount)
  const qualifyingRows = rows
    .filter(
      (row) =>
        row.projectId === series.projectId &&
        row.bucketId === series.bucketId &&
        row.maximumAmount >= threshold,
    )
    .sort((a, b) => a.timestamp - b.timestamp)

  const depositsBySender = new Map<string, number>()
  const result: number[] = []
  let totalDeposits = 0
  let addIndex = 0
  let removeIndex = 0

  for (const endpoint of endpoints) {
    while (addIndex < qualifyingRows.length) {
      const row = qualifyingRows[addIndex]
      if (row === undefined || row.timestamp >= endpoint) break

      depositsBySender.set(
        row.sender,
        (depositsBySender.get(row.sender) ?? 0) + row.depositCount,
      )
      totalDeposits += row.depositCount
      addIndex++
    }

    const windowStart = endpoint - ANONYMITY_SET_WINDOW_DAYS * UnixTime.DAY
    while (removeIndex < addIndex) {
      const row = qualifyingRows[removeIndex]
      if (row === undefined || row.timestamp >= windowStart) break

      const remaining =
        (depositsBySender.get(row.sender) ?? 0) - row.depositCount
      totalDeposits -= row.depositCount
      if (remaining <= 0) {
        depositsBySender.delete(row.sender)
      } else {
        depositsBySender.set(row.sender, remaining)
      }
      removeIndex++
    }

    if (passRate === undefined) {
      result.push(depositsBySender.size)
    } else if (totalDeposits === 0) {
      result.push(0)
    } else {
      const failRate = 1 - passRate
      let expectedUnrelated = 0
      let withdrawerBonus = 0
      for (const depositCount of depositsBySender.values()) {
        const failProb = failRate ** depositCount
        expectedUnrelated += 1 - failProb
        withdrawerBonus += depositCount * failProb
      }
      result.push(
        Math.round(expectedUnrelated + withdrawerBonus / totalDeposits),
      )
    }
  }

  return result
}
