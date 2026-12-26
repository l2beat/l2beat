import { expect } from 'earl'
import { InMemoryCache } from './InMemoryCache'

describe('InMemoryCache', () => {
  let cache: InMemoryCache

  beforeEach(() => {
    cache = new InMemoryCache()
  })

  describe('set method', () => {
    it('should store a key-value pair', async () => {
      await cache.set('foo', 'bar')
      const value = await cache.get('foo')
      expect(value).toEqual('bar')
    })
  })
})
