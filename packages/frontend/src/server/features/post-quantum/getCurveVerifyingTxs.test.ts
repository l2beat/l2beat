import type { CurveVerifyingTxsDailyRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  buildCurveVerifyingTxs,
  getCurveVerifyingTxsWindow,
} from './getCurveVerifyingTxs'

const DAY = UnixTime.DAY
const D0 = UnixTime(1_790_000_000 - (1_790_000_000 % DAY))
const day = (n: number) => UnixTime(D0 + n * DAY)
const window = { from: day(0), to: day(3) }

describe(buildCurveVerifyingTxs.name, () => {
  it('sums the share over complete days only', () => {
    const data = buildCurveVerifyingTxs(
      [
        complete(0, 1_000, 10),
        complete(1, 2_000, 60),
        { timestamp: day(2), status: 'missing' },
        complete(3, 1_000, 30),
      ],
      window,
    )

    expect(data.total).toEqual({
      transactions: 4_000,
      curveVerifyingTransactions: 100,
      completeDays: 3,
      lastCompleteDay: day(3),
    })
    expect(data.daysWithoutData).toEqual(1)
  })

  it('leaves a missing day and a day without a row as gaps, never zeros', () => {
    const data = buildCurveVerifyingTxs(
      [
        complete(0, 1_000, 10),
        { timestamp: day(1), status: 'missing' },
        complete(2, 1_000, 20),
      ],
      window,
    )

    expect(data.days).toEqual([
      [day(0), 1_000, 10],
      [day(1), null, null],
      [day(2), 1_000, 20],
      [day(3), null, null],
    ])
    expect(data.total?.lastCompleteDay).toEqual(day(2))
    expect(data.daysWithoutData).toEqual(2)
  })

  it('has no total before any day is complete', () => {
    const empty = buildCurveVerifyingTxs([], window)
    expect(empty.total).toEqual(undefined)
    expect(empty.daysWithoutData).toEqual(4)
    expect(
      empty.days.every(([, transactions]) => transactions === null),
    ).toEqual(true)

    const onlyMissing = buildCurveVerifyingTxs(
      [{ timestamp: day(0), status: 'missing' }],
      window,
    )
    expect(onlyMissing.total).toEqual(undefined)
  })

  it('ignores rows outside the window', () => {
    const data = buildCurveVerifyingTxs(
      [complete(-1, 1_000, 500), complete(4, 1_000, 500), complete(0, 100, 1)],
      window,
    )

    expect(data.total).toEqual({
      transactions: 100,
      curveVerifyingTransactions: 1,
      completeDays: 1,
      lastCompleteDay: day(0),
    })
  })
})

describe(getCurveVerifyingTxsWindow.name, () => {
  it('ends with the last UTC day that has ended and spans a year', () => {
    const window = getCurveVerifyingTxsWindow(UnixTime(D0 + 5 * UnixTime.HOUR))

    expect(window.to).toEqual(day(-1))
    expect(window.from).toEqual(day(-365))
  })
})

function complete(
  n: number,
  transactions: number,
  curveVerifyingTransactions: number,
): CurveVerifyingTxsDailyRecord {
  return {
    timestamp: day(n),
    status: 'complete',
    transactions,
    curveVerifyingTransactions,
    firstBlock: 0,
    lastBlock: 0,
  }
}
