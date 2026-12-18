import { expect } from 'earl'
import { formatEthShort, formatSignedEthMillions } from './economicsFormat'

describe('ETH formatters', () => {
  it('shortens large amounts, with a minus but no plus', () => {
    expect(formatEthShort(-2_500_000)).toEqual('−2.5M')
    expect(formatEthShort(44_400)).toEqual('44.4K')
  })

  it('writes signed amounts in full below a million', () => {
    expect(formatSignedEthMillions(812_400)).toEqual('+812,400')
    expect(formatSignedEthMillions(-122_240_000)).toEqual('−122.24M')
  })
})
