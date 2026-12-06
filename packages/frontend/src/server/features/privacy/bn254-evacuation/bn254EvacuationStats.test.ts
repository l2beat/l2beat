import { expect } from 'earl'
import {
  getBn254EvacuationTotals,
  getTvsSinceAdvisory,
  type TvsChart,
} from './bn254EvacuationStats'

describe(getTvsSinceAdvisory.name, () => {
  const ADVISORY = 1_500 // between the 1_000 and 2_000 points

  it('measures from the last point before the advisory, and reads each protocol at its own last value', () => {
    const chart: TvsChart = [
      [0, { a: 90, b: 40 }],
      [1_000, { a: 100, b: 50 }],
      [2_000, { a: 80, b: 45 }],
      // b has not indexed this point yet: missing, not zero.
      [3_000, { a: 70, b: null }],
    ]

    const result = getTvsSinceAdvisory(chart, ['a', 'b'], ADVISORY)

    expect(result).toEqual({
      byProject: {
        a: { atAdvisory: 100, current: 70 },
        b: { atAdvisory: 50, current: 45 },
      },
      baselineTimestamp: 1_000,
      latestTimestamp: 3_000,
    })
  })

  it('compares nothing until a value lands after the advisory', () => {
    // The live case right after the advisory: the last point is the baseline
    // itself, which would read as "no change".
    const chart: TvsChart = [[1_000, { a: 100 }]]

    const result = getTvsSinceAdvisory(chart, ['a'], ADVISORY)

    expect(result.byProject.a).toEqual({ atAdvisory: undefined, current: 100 })
  })

  it('has no baseline when the data starts after the advisory', () => {
    const chart: TvsChart = [[2_000, { a: 80 }]]

    const result = getTvsSinceAdvisory(chart, ['a'], ADVISORY)

    expect(result.byProject.a).toEqual({ atAdvisory: undefined, current: 80 })
    expect(result.baselineTimestamp).toEqual(undefined)
  })
})

describe(getBn254EvacuationTotals.name, () => {
  it('leaves a protocol without a baseline out of both ends of the change', () => {
    const totals = getBn254EvacuationTotals([
      { tvs: { atAdvisory: 100, current: 70 }, flows: undefined },
      // Counting its current value alone would read as a 50 inflow.
      { tvs: { atAdvisory: undefined, current: 50 }, flows: undefined },
    ])

    expect(totals.tvs).toEqual({
      atAdvisory: 100,
      current: 70,
      protocolsCounted: 1,
    })
  })

  it('sums the indexed protocols and dates the flows by the slowest one', () => {
    const flows = (withdrawalsUsd: number, indexedUntil: number) => ({
      depositsUsd: 1,
      depositsCount: 1,
      withdrawalsUsd,
      withdrawalsCount: 2,
      indexedUntil,
    })

    const totals = getBn254EvacuationTotals([
      { tvs: { atAdvisory: 1, current: 1 }, flows: flows(10, 5_000) },
      { tvs: { atAdvisory: 1, current: 1 }, flows: flows(20, 4_000) },
      { tvs: { atAdvisory: 1, current: 1 }, flows: undefined },
    ])

    expect(totals.flows).toEqual({
      depositsUsd: 2,
      depositsCount: 2,
      withdrawalsUsd: 30,
      withdrawalsCount: 4,
      indexedUntil: 4_000,
    })
  })
})
