import { expect } from 'earl'
import { countFromFirst } from './Progress'

describe(countFromFirst.name, () => {
  it('counts passed levels from level 1 up to the first gap', () => {
    expect(countFromFirst(new Set())).toEqual(0)
    expect(countFromFirst(new Set([1, 2]))).toEqual(2)
    expect(countFromFirst(new Set([3]))).toEqual(0)
    expect(countFromFirst(new Set([1, 3, 4]))).toEqual(1)
    expect(countFromFirst(new Set([2, 1, 3]))).toEqual(3)
  })
})
