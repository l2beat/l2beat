import { expect } from 'earl'
import {
  type Bn254Flows,
  getBn254EvacuationTotals,
  getLatestCommonValues,
} from './bn254EvacuationStats'

describe(getLatestCommonValues.name, () => {
  it('reads every project at the last timestamp all of them have', () => {
    const result = getLatestCommonValues([
      { project: 'a', timestamp: 1_000, value: 100 },
      { project: 'b', timestamp: 1_000, value: 50 },
      { project: 'a', timestamp: 2_000, value: 80 },
      { project: 'b', timestamp: 2_000, value: 45 },
      // b lags, so mixing this in would pair two different hours.
      { project: 'a', timestamp: 3_000, value: 70 },
    ])

    expect(result).toEqual({
      timestamp: 2_000,
      values: new Map([
        ['a', 80],
        ['b', 45],
      ]),
    })
  })
})

describe(getBn254EvacuationTotals.name, () => {
  it('has no flows, rather than zero, until some protocol has them', () => {
    const valueSecured = 1
    const flows: Bn254Flows = {
      depositsUsd: 1,
      depositsCount: 1,
      withdrawalsUsd: 10,
      withdrawalsCount: 2,
    }

    expect(
      getBn254EvacuationTotals([{ valueSecured, flows: 'awaiting' }]).flows,
    ).toEqual(undefined)
    expect(
      getBn254EvacuationTotals([
        { valueSecured, flows: 'awaiting' },
        { valueSecured, flows },
        { valueSecured, flows },
      ]).flows,
    ).toEqual({
      depositsUsd: 2,
      depositsCount: 2,
      withdrawalsUsd: 20,
      withdrawalsCount: 4,
    })
  })
})
