import { expect } from 'earl'
import { partition } from './partition.js'

describe(partition.name, () => {
  it('splits items into pass and fail by predicate', () => {
    const [pass, fail] = partition([1, 2, 3, 4, 5], (n) => n % 2 === 0)
    expect(pass).toEqual([2, 4])
    expect(fail).toEqual([1, 3, 5])
  })

  it('returns two empty arrays for an empty input', () => {
    const [pass, fail] = partition<number>([], () => true)
    expect(pass).toEqual([])
    expect(fail).toEqual([])
  })

  it('does not mutate the input array', () => {
    const input = [1, 2, 3, 4]
    const snapshot = [...input]
    partition(input, (n) => n > 2)
    expect(input).toEqual(snapshot)
  })

  it('calls the predicate once per item', () => {
    let calls = 0
    partition([10, 20, 30, 40], (n) => {
      calls++
      return n > 15
    })
    expect(calls).toEqual(4)
  })
})
