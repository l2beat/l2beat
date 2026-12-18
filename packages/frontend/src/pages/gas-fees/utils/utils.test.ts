import { expect } from 'earl'
import { formatGwei } from '~/utils/formatFee'
import { optionToRange } from '~/utils/range/range'
import { compareCosts } from './compare'
import { formatRatio, formatShare, splitLeadingZeros } from './format'
import { GAS_FEES_RANGES, rangeOptionOf } from './ranges'

describe('format', () => {
  it('writes shares whole from 10% to 99%, else to one decimal', () => {
    expect([0.0004, 0.029, 0.76, 0.997, 0.9996].map(formatShare)).toEqual([
      '<0.1%',
      '2.9%',
      '76%',
      '99.7%',
      '>99.9%',
    ])
  })

  it('writes ratios as the page does', () => {
    expect([7, 52.4, 553.2, 31_914].map(formatRatio)).toEqual([
      '7.0×',
      '52×',
      '553×',
      '32,000×',
    ])
  })

  it('splits the leading zeros off a small tip', () => {
    expect(splitLeadingZeros(formatGwei(0.0000047))).toEqual(['0.00000', '47'])
  })
})

describe(compareCosts.name, () => {
  it('words the comparison by direction', () => {
    expect(compareCosts(1, 19)).toEqual({ ratio: '19×', cheaper: true })
    expect(compareCosts(4, 2)).toEqual({ ratio: '2.0×', cheaper: false })
  })

  it('says nothing without two positive costs', () => {
    expect(compareCosts(0, 1)).toEqual(undefined)
    expect(compareCosts(1, 0)).toEqual(undefined)
  })
})

describe(rangeOptionOf.name, () => {
  it('finds the preset each range was made from', () => {
    for (const { value } of GAS_FEES_RANGES) {
      expect(rangeOptionOf(optionToRange(value))).toEqual(value)
    }
  })
})
