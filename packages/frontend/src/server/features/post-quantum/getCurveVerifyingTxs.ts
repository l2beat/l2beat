import type { CurveVerifyingTxsDailyRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { POST_QUANTUM_CHART_RANGE } from '~/pages/pqai/dashboard/postQuantumConstants'
import { getDb } from '~/server/database'
import { seededNoise } from '~/server/features/utils/seededNoise'
import { optionToDays } from '~/utils/range/range'

/**
 * One UTC day: its transactions and those that verified elliptic-curve or RSA
 * cryptography, or nulls when the day has no complete count. Never zeros for
 * a day without data.
 */
export type CurveVerifyingTxsDay =
  | [timestamp: number, transactions: number, curveVerifying: number]
  | [timestamp: number, transactions: null, curveVerifying: null]

export interface CurveVerifyingTxs {
  /** Every UTC day of the window, oldest first. */
  days: CurveVerifyingTxsDay[]
  /** Summed over the complete days only; undefined while there is none. */
  total:
    | {
        transactions: number
        curveVerifyingTransactions: number
        completeDays: number
        /** Start of the newest complete day. */
        lastCompleteDay: number
      }
    | undefined
  /** Days of the window that have no complete count: missing on Dune, or
   *  not read yet. */
  daysWithoutData: number
}

interface DayWindow {
  /** Start of the oldest day shown. */
  from: UnixTime
  /** Start of the newest day shown: the last UTC day that has ended. */
  to: UnixTime
}

/**
 * The daily share of Ethereum transactions that verify elliptic-curve or RSA
 * cryptography in the EVM, over the same period as the value chart beside it.
 * A day the indexer marked missing, or has not read yet, is a day without
 * data, not a day without such transactions.
 */
export async function getCurveVerifyingTxs(
  now = UnixTime.now(),
): Promise<CurveVerifyingTxs> {
  const window = getCurveVerifyingTxsWindow(now)
  if (env.MOCK) {
    return buildCurveVerifyingTxs(getMockRecords(window), window)
  }
  const records = await getDb().curveVerifyingTxsDaily.getInRange(
    window.from,
    window.to,
  )
  return buildCurveVerifyingTxs(records, window)
}

export function getCurveVerifyingTxsWindow(now: UnixTime): DayWindow {
  const to = UnixTime(UnixTime.toStartOf(now, 'day') - UnixTime.DAY)
  const days = optionToDays(POST_QUANTUM_CHART_RANGE)
  return { from: UnixTime(to - (days - 1) * UnixTime.DAY), to }
}

export function buildCurveVerifyingTxs(
  records: CurveVerifyingTxsDailyRecord[],
  window: DayWindow,
): CurveVerifyingTxs {
  const complete = new Map<number, [number, number]>()
  for (const record of records) {
    if (record.status === 'complete') {
      complete.set(record.timestamp, [
        record.transactions,
        record.curveVerifyingTransactions,
      ])
    }
  }

  const days: CurveVerifyingTxsDay[] = []
  let transactions = 0
  let curveVerifyingTransactions = 0
  let completeDays = 0
  let lastCompleteDay: number | undefined
  for (let day = window.from; day <= window.to; day += UnixTime.DAY) {
    const counts = complete.get(day)
    if (counts === undefined) {
      days.push([day, null, null])
      continue
    }
    days.push([day, ...counts])
    transactions += counts[0]
    curveVerifyingTransactions += counts[1]
    completeDays++
    lastCompleteDay = day
  }

  return {
    days,
    total:
      lastCompleteDay === undefined
        ? undefined
        : {
            transactions,
            curveVerifyingTransactions,
            completeDays,
            lastCompleteDay,
          },
    daysWithoutData: days.length - completeDays,
  }
}

/** Two days missing on Dune, and the newest day not read yet, so both kinds
 *  of gap show. */
function getMockRecords(window: DayWindow): CurveVerifyingTxsDailyRecord[] {
  const records: CurveVerifyingTxsDailyRecord[] = []
  let block = 23_000_000
  for (let day = window.from; day < window.to; day += UnixTime.DAY) {
    const index = (day - window.from) / UnixTime.DAY
    if (index === 200 || index === 201) {
      records.push({ timestamp: day, status: 'missing' })
      continue
    }
    const transactions = Math.round(
      1_500_000 +
        seededNoise('curve-verifying-txs', day, 'transactions') * 300_000,
    )
    const share =
      0.025 +
      0.008 * Math.sin(index / 20) +
      seededNoise('curve-verifying-txs', day, 'share') * 0.002
    records.push({
      timestamp: day,
      status: 'complete',
      transactions,
      curveVerifyingTransactions: Math.round(transactions * share),
      firstBlock: block,
      lastBlock: block + 7_199,
    })
    block += 7_200
  }
  return records
}
