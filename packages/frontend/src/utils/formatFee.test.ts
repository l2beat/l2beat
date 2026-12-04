import { expect } from 'earl'
import { formatGwei, formatUsd } from './formatFee'

describe(formatUsd.name, () => {
  it('writes small amounts to two significant digits', () => {
    expect([0.000_000_37, 0.1, 2.8, 33_500_000].map(formatUsd)).toEqual([
      '$0.00000037',
      '$0.10',
      '$2.80',
      '$33.5 M',
    ])
  })
})

describe(formatGwei.name, () => {
  it('writes two significant digits, without trailing zeros or exponents', () => {
    expect([1e-9, 0.000_000_01, 0.03, 2, 10].map(formatGwei)).toEqual([
      '0.000000001',
      '0.00000001',
      '0.03',
      '2',
      '10',
    ])
  })
})
