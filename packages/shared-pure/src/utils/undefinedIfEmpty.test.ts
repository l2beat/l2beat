import { expect } from 'earl'
import { undefinedIfEmpty } from './undefinedIfEmpty.js'

describe(undefinedIfEmpty.name, () => {
  it('returns undefined if array is empty', () => {
    expect(undefinedIfEmpty([])).toEqual(undefined)
  })

  it('returns array if array has one element', () => {
    expect(undefinedIfEmpty([1])).toEqual([1])
  })
})
