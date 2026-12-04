import type { PrivacyAnonymitySetSenderDayRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import range from 'lodash/range'
import {
  ANONYMITY_SET_WINDOW_DAYS,
  calculateAnonymitySetHistory,
  calculateAnonymitySetHoldingDuration,
} from './calculateAnonymitySets'
import type { PrivacyAnonymitySetSeries } from './getPrivacyAnonymitySetSeries'
import {
  HOLDING_DURATIONS,
  loadAnonymitySetCharts,
  MAX_HOLDING_DAYS,
} from './loadAnonymitySetCharts'

const FIRST_DAY = UnixTime.fromDate(new Date('2020-01-01T00:00:00Z'))
const SPAN_DAYS = 1_000
const LAST_DAY = UnixTime(FIRST_DAY + SPAN_DAYS * UnixTime.DAY)
const ENDPOINTS = range(SPAN_DAYS + 1).map((day) =>
  UnixTime(FIRST_DAY + day * UnixTime.DAY),
)

describe(loadAnonymitySetCharts.name, () => {
  it('matches the unpaged calculation while bounding every fetch', async () => {
    const series = [makeSeries('1'), makeSeries('5')]
    const rows = makeRows()
    const fetches: [UnixTime, UnixTime][] = []

    const result = await loadAnonymitySetCharts(
      series,
      ENDPOINTS,
      async (from, to) => {
        fetches.push([from, to])
        return rows.filter((row) => row.timestamp >= from && row.timestamp < to)
      },
    )

    expect(result.history).toEqual(
      calculateAnonymitySetHistory(rows, series, ENDPOINTS),
    )
    expect(result.holdingDuration).toEqual(
      calculateAnonymitySetHoldingDuration(
        rows,
        series,
        LAST_DAY,
        HOLDING_DURATIONS,
      ),
    )
    expect(result.history).toHaveLength(SPAN_DAYS + 1)
    expect(result.history.some(([, ...values]) => values[0]! > 0)).toEqual(true)

    const maxFetchDays = MAX_HOLDING_DAYS + ANONYMITY_SET_WINDOW_DAYS
    expect(fetches).toHaveLength(3)
    for (const [from, to] of fetches) {
      expect((to - from) / UnixTime.DAY).toBeLessThanOrEqual(maxFetchDays)
    }
    expect(fetches.at(-1)?.[1]).toEqual(LAST_DAY)
  })

  it('returns nothing for no endpoints', async () => {
    const result = await loadAnonymitySetCharts([], [], async () => {
      throw new Error('should not fetch')
    })

    expect(result).toEqual({ history: [], holdingDuration: [] })
  })

  it('computes the elliptic-curve break series across pages when configured', async () => {
    const series = [makeSeries('1')]
    const rows = makeRows()
    const passRate = 0.1524

    const result = await loadAnonymitySetCharts(
      series,
      ENDPOINTS,
      async (from, to) =>
        rows.filter((row) => row.timestamp >= from && row.timestamp < to),
      passRate,
    )

    expect(result.ellipticCurveBreak).toEqual({
      history: calculateAnonymitySetHistory(rows, series, ENDPOINTS, passRate),
      holdingDuration: calculateAnonymitySetHoldingDuration(
        rows,
        series,
        LAST_DAY,
        HOLDING_DURATIONS,
        passRate,
      ),
    })
  })

  it('fetches the full holding-duration window even for short endpoint ranges', async () => {
    const series = [makeSeries('1')]
    const rows = makeRows()
    const shortEndpoints = ENDPOINTS.slice(-10)

    const result = await loadAnonymitySetCharts(
      series,
      shortEndpoints,
      async (from, to) =>
        rows.filter((row) => row.timestamp >= from && row.timestamp < to),
      0.1524,
    )

    expect(result.holdingDuration).toEqual(
      calculateAnonymitySetHoldingDuration(
        rows,
        series,
        LAST_DAY,
        HOLDING_DURATIONS,
      ),
    )
    expect(result.ellipticCurveBreak?.holdingDuration).toEqual(
      calculateAnonymitySetHoldingDuration(
        rows,
        series,
        LAST_DAY,
        HOLDING_DURATIONS,
        0.1524,
      ),
    )
  })
})

function makeSeries(minimumAmount: string): PrivacyAnonymitySetSeries {
  return {
    id: `bucket:${minimumAmount}`,
    configurationId: 'configuration',
    projectId: 'project',
    bucketId: 'bucket',
    label: `≥${minimumAmount} ETH`,
    compactLabel: `≥${minimumAmount} ETH`,
    description: '',
    steps: [],
    minimumAmount,
    sinceTimestamp: FIRST_DAY,
  }
}

/**
 * One sender day per day with a slowly rotating sender pool, so senders recur
 * across page boundaries and both thresholds see different distinct counts.
 */
function makeRows(): PrivacyAnonymitySetSenderDayRecord[] {
  return range(SPAN_DAYS).flatMap((day) => {
    const timestamp = UnixTime(FIRST_DAY + day * UnixTime.DAY)
    return [
      {
        projectId: 'project',
        bucketId: 'bucket',
        timestamp,
        sender: `sender-${day % 41}`,
        maximumAmount: BigInt((day % 9) + 1),
        depositCount: (day % 3) + 1,
      },
      {
        projectId: 'project',
        bucketId: 'bucket',
        timestamp,
        sender: `sender-${(day * 7) % 53}`,
        maximumAmount: BigInt((day % 3) + 1),
        depositCount: 1,
      },
    ]
  })
}
