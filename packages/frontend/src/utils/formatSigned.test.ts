import { expect } from 'earl'
import { formatSigned } from './formatSigned'

describe(formatSigned.name, () => {
  const threeDecimals = (abs: number) => abs.toFixed(3)

  it('picks the sign after rounding', () => {
    expect(formatSigned(-0.0001, threeDecimals)).toEqual('0.000')
    expect(formatSigned(-1.5, threeDecimals)).toEqual('−1.500')
    expect(formatSigned(0.012, threeDecimals)).toEqual('+0.012')
  })
})
