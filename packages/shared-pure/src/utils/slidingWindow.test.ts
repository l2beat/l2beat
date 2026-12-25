import { expect } from 'earl'
import { slidingWindow } from './slidingWindow.js'

describe(slidingWindow.name, () => {
  describe('Moving average size 3', () => {
    it('should return correct slices with advance 1', () => {
      const result = slidingWindow('abcdefg'.split(''), 3, 1)
      expect(result).toEqual([
        ['a', 'b', 'c'],
        ['b', 'c', 'd'],
        ['c', 'd', 'e'],
        ['d', 'e', 'f'],
        ['e', 'f', 'g'],
      ])
    })
  })

  describe('Chunk/split every 3', () => {
    it('should return correct slices with advance 3', () => {
      const result = slidingWindow('abcdefg'.split(''), 3, 3)
      expect(result).toEqual([['a', 'b', 'c'], ['d', 'e', 'f'], ['g']])
    })
  })

  describe('Pick every even index', () => {
    it('should return every second element with size 1 and advance 2', () => {
      const result = slidingWindow('abcdefg'.split(''), 1, 2)
      expect(result).toEqual([['a'], ['c'], ['e'], ['g']])
    })
  })

  describe('Empty array handling', () => {
    it('should return an array with an empty array when input is empty', () => {
      const result = slidingWindow([], 1, 1)
      expect(result).toEqual([[]])
    })
  })
})
