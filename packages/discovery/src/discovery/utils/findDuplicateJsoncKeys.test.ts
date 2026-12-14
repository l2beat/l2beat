import { expect } from 'earl'
import { findDuplicateJsoncKeys } from './findDuplicateJsoncKeys'

describe(findDuplicateJsoncKeys.name, () => {
  it('returns duplicate keys within the same object only', () => {
    const text = `{
      // comments are ignored
      "a": 1,
      "b": { "a": 2, "c": 3 },
      "a": 4
    }`
    expect(findDuplicateJsoncKeys(text)).toEqual(['a'])
  })

  it('returns empty array when all sibling keys are unique', () => {
    const text = `{
      "a": { "x": 1 },
      "b": { "x": 2 }
    }`
    expect(findDuplicateJsoncKeys(text)).toEqual([])
  })
})
