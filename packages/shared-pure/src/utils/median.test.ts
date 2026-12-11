import { expect } from 'earl'
import { median } from './median.js'

describe(median.name, () => {
  it('returns the middle value, the mean of the middle two, or undefined', () => {
    expect(median([3, 1, 2])).toEqual(2)
    expect(median([4, 1, 3, 2])).toEqual(2.5)
    expect(median([])).toEqual(undefined)
  })
})
