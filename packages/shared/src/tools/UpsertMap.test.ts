import { expect } from 'earl'

import { UpsertMap } from './UpsertMap'

describe(UpsertMap.name, () => {
  describe(UpsertMap.prototype.getOrInsert.name, () => {
    it('returns existing value when key exists', () => {
      const map = new UpsertMap<string, number>()
      map.set('foo', 42)

      const result = map.getOrInsert('foo', 100)

      expect(result).toEqual(42)
      expect(map.get('foo')).toEqual(42)
      expect(map.size).toEqual(1)
    })

    it('inserts and returns default value when key does not exist', () => {
      const map = new UpsertMap<string, number>()

      const result = map.getOrInsert('foo', 100)

      expect(result).toEqual(100)
      expect(map.get('foo')).toEqual(100)
      expect(map.size).toEqual(1)
    })
  })

  describe(UpsertMap.prototype.getOrInsertComputed.name, () => {
    it('returns existing value when key exists', () => {
      const map = new UpsertMap<string, number>()
      map.set('foo', 42)
      const callback = () => {
        throw new Error('Should not be called')
      }

      const result = map.getOrInsertComputed('foo', callback)

      expect(result).toEqual(42)
      expect(map.get('foo')).toEqual(42)
      expect(map.size).toEqual(1)
    })

    it('computes and inserts value when key does not exist', () => {
      const map = new UpsertMap<string, number>()
      const callback = (key: string) => key.length * 10

      const result = map.getOrInsertComputed('foo', callback)

      expect(result).toEqual(30)
      expect(map.get('foo')).toEqual(30)
      expect(map.size).toEqual(1)
    })
  })
})
