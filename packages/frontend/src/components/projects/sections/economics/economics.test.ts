import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { EthSupplyDay } from '~/server/features/eth-supply/types'
import { rangeLabel } from './economics'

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

function makeDays(count: number): EthSupplyDay[] {
  return Array.from({ length: count }, (_, i) => ({
    timestamp: START + i * UnixTime.DAY,
    totalSupply: 1_000,
    issuance: 2,
    burn: 1,
    ethPriceUsd: null,
  }))
}
