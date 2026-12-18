import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getFlowRows, sliceRange, summarize } from './supplyWindow'
import type { EthSupplyDay } from './types'

const DAY = UnixTime.DAY
const START = UnixTime.fromDate(new Date('2025-01-01T00:00:00Z'))

describe(sliceRange.name, () => {
  it('keeps the last days of the range, the latest included', () => {
    const days = makeDays(40)

    expect(sliceRange(days, '30d').map((d) => d.timestamp)).toEqual(
      days.slice(10).map((d) => d.timestamp),
    )
    expect(sliceRange(days, 'max')).toEqual(days)
  })
})

describe(summarize.name, () => {
  it('annualises the net over the supply the window started with', () => {
    // 3 days at 10 issued and 5 burned, from 1,000
    const summary = summarize(
      makeDays(3, { start: 1_000, issued: 10, burned: 5 }),
    )

    expect(summary).toEqual({
      days: 3,
      issued: 30,
      burned: 15,
      net: 15,
      burnPerDay: 5,
      annualizedRate: 1.825,
      burnOffset: 0.5,
    })
  })
})

describe(getFlowRows.name, () => {
  it('averages full weeks beyond 120 days, leaving out the days before', () => {
    const { bucket, rows } = getFlowRows(
      makeDays(365, { start: 0, issued: 7, burned: 1 }),
    )

    expect(bucket).toEqual(7)
    expect(rows.length).toEqual(52)
    expect(rows.every((r) => r.days === 7)).toEqual(true)
    expect(rows[0]).toEqual({
      timestamp: START + DAY,
      until: START + 7 * DAY,
      center: START + 4 * DAY,
      days: 7,
      issuance: 7,
      burn: 1,
      net: 6,
    })
    expect(rows.at(-1)?.until).toEqual(START + 364 * DAY)
  })

  it('keeps single days up to 120 days', () => {
    const { bucket, rows } = getFlowRows(makeDays(120))

    expect(bucket).toEqual(1)
    expect(rows.length).toEqual(120)
    expect(rows[0]?.center).toEqual(START)
  })
})

function makeDays(
  count: number,
  { start = 1_000, issued = 2, burned = 1 } = {},
): EthSupplyDay[] {
  return Array.from({ length: count }, (_, i) => ({
    timestamp: START + i * DAY,
    supplyAtStart: start + i * (issued - burned),
    issuance: issued,
    burn: burned,
    ethPriceUsd: null,
  }))
}
