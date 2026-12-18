import type { EthereumSupplyDailyRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getRecordDay, isStale, toSupplyDays } from './computeEthSupply'
import type { EthSupplyDay } from './types'

const DAY = UnixTime.DAY
const START = UnixTime.fromDate(new Date('2025-01-01T00:00:00Z'))
const day = (i: number) => UnixTime(START + i * DAY)

describe(toSupplyDays.name, () => {
  it("gives each day its row's supply and the next row's flows", () => {
    const days = toSupplyDays(
      [anchor(0), row(1, 1_003, 4, 1), row(2, 1_001, 3, 5)],
      new Map([[day(0), 3_000]]),
    )

    expect(days).toEqual([
      {
        timestamp: day(0),
        supplyAtStart: 1_000,
        issuance: 4,
        burn: 1,
        ethPriceUsd: 3_000,
      },
      {
        timestamp: day(1),
        supplyAtStart: 1_003,
        issuance: 3,
        burn: 5,
        ethPriceUsd: null,
      },
    ])
  })

  it('keeps the newest run past a gap or a row without flows', () => {
    const gap = [
      anchor(0),
      row(1, 1_003, 4, 1),
      row(3, 1_001, 3, 5),
      row(4, 1_002, 2, 1),
    ]
    const noFlows = [
      anchor(0),
      row(1, 1_003, 4, 1),
      anchor(2),
      row(3, 1_001, 3, 5),
    ]

    expect(toSupplyDays(gap, new Map()).map((d) => d.timestamp)).toEqual([
      day(3),
    ])
    expect(toSupplyDays(noFlows, new Map()).map((d) => d.timestamp)).toEqual([
      day(2),
    ])
  })

  it('gives no day for the anchor alone', () => {
    expect(toSupplyDays([anchor(0)], new Map())).toEqual([])
  })

  it('gives no day for rows read without the flow columns', () => {
    const withoutFlows = { timestamp: day(1), supply: 1_003 }
    const rows = [anchor(0), withoutFlows as EthereumSupplyDailyRecord]

    expect(toSupplyDays(rows, new Map())).toEqual([])
  })
})

describe(getRecordDay.name, () => {
  it('finds the highest day and where the series starts', () => {
    const days = [3, 9, 4].map((burn, i) => supplyDay(i, burn))

    expect(getRecordDay(days, (d) => d.burn)).toEqual({
      timestamp: day(1),
      value: 9,
      since: START,
    })
    expect(getRecordDay([], (d) => d.burn)).toEqual(undefined)
  })
})

describe(isStale.name, () => {
  const now = START + 10 * DAY + 3_600

  it('allows the usual lag of the issuance and a day more', () => {
    expect(isStale(day(7), now)).toEqual(false)
  })

  it('flags a last day further back', () => {
    expect(isStale(day(6), now)).toEqual(true)
  })
})

function anchor(i: number): EthereumSupplyDailyRecord {
  return {
    timestamp: day(i),
    supply: 1_000,
    previousDayIssuance: null,
    previousDayBurn: null,
  }
}

function row(
  i: number,
  supply: number,
  issuance: number,
  burn: number,
): EthereumSupplyDailyRecord {
  return {
    timestamp: day(i),
    supply,
    previousDayIssuance: issuance,
    previousDayBurn: burn,
  }
}

function supplyDay(i: number, burn: number): EthSupplyDay {
  return {
    timestamp: day(i),
    supplyAtStart: 1_000,
    issuance: 0,
    burn,
    ethPriceUsd: null,
  }
}
