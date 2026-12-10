import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { EthSupplyDay } from '~/server/features/eth-supply/types'
import { changePeriod, rangeLabel } from './economics'

const START = UnixTime.fromDate(new Date('2025-01-01T00:00:00Z'))

describe(rangeLabel.name, () => {
  it('names a full window by its length', () => {
    expect(rangeLabel('30d', makeDays(30))).toEqual('past 30 days')
    expect(rangeLabel('1y', makeDays(365))).toEqual('past year')
  })

  it('names a window the data does not fill by its first day', () => {
    expect(rangeLabel('30d', makeDays(20))).toEqual('since 1 Jan 2025')
    expect(rangeLabel('max', makeDays(20))).toEqual('since Jan 2025')
  })
})

describe(changePeriod.name, () => {
  it("keeps the range's label while the data about fills it, else names the days it spans", () => {
    expect(changePeriod('30d', makeDays(30))).toEqual('30d')
    expect(changePeriod('30d', makeDays(20))).toEqual('19d')
    expect(changePeriod('30d', makeDays(2))).toEqual('1d')
    expect(changePeriod('max', makeDays(1_060))).toEqual('2.9y')
  })
})

function makeDays(count: number): EthSupplyDay[] {
  return Array.from({ length: count }, (_, i) => ({
    timestamp: START + i * UnixTime.DAY,
    supplyAtStart: 1_000,
    issuance: 2,
    burn: 1,
    ethPriceUsd: null,
  }))
}
