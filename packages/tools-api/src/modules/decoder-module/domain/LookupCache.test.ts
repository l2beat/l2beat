import { expect, mockFn } from 'earl'
import { LookupCache } from './LookupCache'

describe(LookupCache.name, () => {
  const originalNow = Date.now
  let now = 0

  // Expiry is minutes long, so the tests move the clock by hand.
  beforeEach(() => {
    now = 1_000
    Date.now = () => now
  })

  afterEach(() => {
    Date.now = originalNow
  })

  // Two people opening the same link must not pay for the lookup twice. Both
  // ask before the load settles, and one load has to serve both.
  it('shares a running lookup, however long it runs', async () => {
    const cache = new LookupCache<string>(10)
    let finish = (_: { value: string; lifetimeMs: number }) => {}
    const load = mockFn(
      () =>
        new Promise<{ value: string; lifetimeMs: number }>((resolve) => {
          finish = resolve
        }),
    )

    const first = cache.get('a', load)
    now += 60_000
    const second = cache.get('a', load)
    finish({ value: 'A', lifetimeMs: 100 })

    expect(await Promise.all([first, second])).toEqual(['A', 'A'])
    expect(load).toHaveBeenCalledTimes(1)
  })

  // A stale answer is worse than a slow one here. The load takes 40 of the 100
  // ms, since what it read first is already that old when it settles. Reads
  // just before and at the end of the lifetime.
  it('loads again once the lifetime is over', async () => {
    const cache = new LookupCache<string>(10)
    const load = mockFn(async () => {
      now += 40
      return { value: 'A', lifetimeMs: 100 }
    })

    await cache.get('a', load)
    now += 59
    await cache.get('a', load)
    expect(load).toHaveBeenCalledTimes(1)

    now += 1
    await cache.get('a', load)
    expect(load).toHaveBeenCalledTimes(2)
  })

  // One upstream hiccup must not stick. The first load fails for everyone who
  // waits on it, and the next caller gets a new load.
  it('does not keep failures', async () => {
    const cache = new LookupCache<string>(10)
    const fail = async () => {
      throw new Error('upstream down')
    }

    const first = cache.get('a', fail)
    const second = cache.get('a', fail)
    await expect(first).toBeRejectedWith('upstream down')
    await expect(second).toBeRejectedWith('upstream down')

    const value = await cache.get('a', async () => ({
      value: 'A',
      lifetimeMs: 100,
    }))
    expect(value).toEqual('A')
  })

  // The cache lives as long as the server, so it must stay bounded. Fills it,
  // touches the older key, adds one more, and checks which key was dropped.
  it('drops the key that went unused the longest when full', async () => {
    const cache = new LookupCache<string>(2)
    const load = mockFn(async () => ({ value: 'x', lifetimeMs: 100 }))
    await cache.get('a', load)
    await cache.get('b', load)
    await cache.get('a', load)
    await cache.get('c', load)
    expect(load).toHaveBeenCalledTimes(3)

    await cache.get('a', load)
    expect(load).toHaveBeenCalledTimes(3)
    await cache.get('b', load)
    expect(load).toHaveBeenCalledTimes(4)
  })
})
