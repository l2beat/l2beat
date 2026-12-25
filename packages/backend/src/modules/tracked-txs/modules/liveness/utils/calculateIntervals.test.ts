
import { expect, } from 'earl'
import { calculateIntervals } from './calculateIntervals'

describe(calculateIntervals.name, () => {

  it('if no records return empty array', () => {
    const result = calculateIntervals([])
    expect(result).toEqual([])
  })
})
