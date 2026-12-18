import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getRangeLabel, getTvlStats } from './privacyChartStats'

const DAY = UnixTime.fromDate(new Date('2024-01-01T00:00:00Z'))

describe(getRangeLabel.name, () => {
  it('counts a past calendar day as a whole day', () => {
    expect(getRangeLabel([DAY, DAY + UnixTime.DAY - 1])).toEqual('1d')
  })
})

describe(getTvlStats.name, () => {
  it('has no change when only the first point is complete', () => {
    expect(
      getTvlStats([
        [DAY, { a: 1, b: 2 }],
        [DAY + UnixTime.DAY, { a: 1, b: null }],
      ]),
    ).toEqual({ total: 3, change: undefined })
  })
})
