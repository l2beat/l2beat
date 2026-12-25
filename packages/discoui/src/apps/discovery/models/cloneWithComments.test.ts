import { parse, stringify } from 'comment-json'
import { expect } from 'earl'
import { clone } from './cloneWithComments'

describe('clone', () => {

  describe('simple objects', () => {
    it('clones object without comments', () => {
      const obj = { a: 1, b: 'test', c: true }
      const cloned = clone(obj)

      expect(cloned).toEqual(obj)
      // Verify it's a different reference (deep clone)
      expect(cloned !== obj).toEqual(true)
    })

    it('clones object with inline comments', () => {
      const jsonc = `{
        "foo": "bar", // inline comment
        "baz": 123 /* block comment */
      }`
      const parsed = parse(jsonc)
      const cloned = clone(parsed)
      const text = stringify(cloned, null, 2)

      expect(text).toInclude('inline comment')
      expect(text).toInclude('block comment')
    })
  })

  describe('simple arrays', () => {
    it('clones array without comments', () => {
      const arr = [1, 2, 3, 'test']
      const cloned = clone(arr)

      // CommentArray has same elements
      expect(Array.from(cloned as unknown[])).toEqual(arr)
      // Verify it's a different reference (deep clone)
      expect(cloned !== arr).toEqual(true)
    })

    it('clones array with comments', () => {
      const jsonc = `[
        // Comment before first element
        "item1",
        "item2" // Comment after second element
      ]`
      const parsed = parse(jsonc)
      const cloned = clone(parsed)
      const text = stringify(cloned, null, 2)

      expect(text).toInclude('Comment before first element')
      expect(text).toInclude('Comment after second element')
      expect(text).toInclude('"item1"')
      expect(text).toInclude('"item2"')
    })
  })

  describe('nested objects', () => {

    it('clones deeply nested objects with comments', () => {
      const jsonc = `{
        // Level 1 comment
        "level1": {
          // Level 2 comment
          "level2": {
            // Level 3 comment
            "level3": "deep value"
          }
        }
      }`
      const parsed = parse(jsonc)
      const cloned = clone(parsed)
      const text = stringify(cloned, null, 2)

      expect(text).toInclude('Level 1 comment')
      expect(text).toInclude('Level 2 comment')
      expect(text).toInclude('Level 3 comment')
      expect(text).toInclude('"deep value"')
    })
  })

  describe('nested arrays', () => {

    it('clones array of objects with comments', () => {
      const jsonc = `[
        // First object
        {
          "name": "first"
        },
        // Second object
        {
          "name": "second"
        }
      ]`
      const parsed = parse(jsonc)
      const cloned = clone(parsed)
      const text = stringify(cloned, null, 2)

      expect(text).toInclude('First object')
      expect(text).toInclude('Second object')
      expect(text).toInclude('"first"')
      expect(text).toInclude('"second"')
    })
  })

  describe('complex nested structures', () => {
    it('clones complex configuration with nested comments preserved', () => {
      const jsonc = `{
        // Main configuration
        "name": "test-project",
        // Discovery overrides
        "overrides": {
          // Contract A
          "0x123": {
            // Methods to ignore
            "ignoreMethods": [
              "method1",
              // This method is noisy
              "method2"
            ]
          },
          // Contract B
          "0x456": {
            "ignoreRelatives": [
              "relative1"
            ] // End of relatives
          }
        }
      }`
      const parsed = parse(jsonc)
      const cloned = clone(parsed)
      const text = stringify(cloned, null, 2)

      // Verify all comments are preserved
      expect(text).toInclude('Main configuration')
      expect(text).toInclude('Discovery overrides')
      expect(text).toInclude('Contract A')
      expect(text).toInclude('Contract B')
      expect(text).toInclude('Methods to ignore')
      expect(text).toInclude('This method is noisy')
      expect(text).toInclude('End of relatives')

      // Verify data is intact
      expect(text).toInclude('"test-project"')
      expect(text).toInclude('"0x123"')
      expect(text).toInclude('"0x456"')
      expect(text).toInclude('"method1"')
      expect(text).toInclude('"method2"')
    })
  })

  describe('round-trip stability', () => {
    it('preserves exact formatting through parse -> clone -> stringify', () => {
      const jsonc = `{
        // Important comment
        "key": "value"
      }`
      const parsed = parse(jsonc)
      const cloned = clone(parsed)
      const text1 = stringify(parsed, null, 2)
      const text2 = stringify(cloned, null, 2)

      // Both should produce the same output
      expect(text1).toEqual(text2)
    })
  })

  describe('edge cases', () => {

    it('clones object with null values', () => {
      const obj = { a: null, b: 'value' }
      const cloned = clone(obj)
      expect(cloned).toEqual({ a: null, b: 'value' })
    })
  })
})
