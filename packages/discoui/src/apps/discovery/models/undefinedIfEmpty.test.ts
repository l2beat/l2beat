import { expect } from 'earl'
import { undefinedIfEmpty } from './undefinedIfEmpty'

describe('undefinedIfEmpty', () => {
  describe('array overload', () => {
    it('returns undefined for empty array', () => {
      const result = undefinedIfEmpty([])
      expect(result).toEqual(undefined)
    })

    it('returns array for non-empty array', () => {
      const arr = [1, 2, 3]
      const result = undefinedIfEmpty(arr)
      expect(result).toEqual([1, 2, 3])
    })
  })

  describe('record overload', () => {
    it('returns undefined for empty record', () => {
      const result = undefinedIfEmpty({})
      expect(result).toEqual(undefined)
    })

    it('handles mixed undefined and defined values correctly', () => {
      const record1 = { a: undefined, b: undefined }
      expect(undefinedIfEmpty(record1)).toEqual(undefined)

      const record2 = { a: undefined, b: 'value' }
      expect(undefinedIfEmpty(record2)).toEqual(record2)

      const record3 = { a: 'value', b: undefined }
      expect(undefinedIfEmpty(record3)).toEqual(record3)
    })
  })
})
