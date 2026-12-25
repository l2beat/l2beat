import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect, mockFn } from 'earl'
import { deferModule, startDeferredModules } from './deferredModule'

// Why: a deferred chunk can fail to load long after the page has, e.g. when a
// train enters a tunnel. The page must get the code once it can, and learn
// when it can't, so it shows something better than an endless loader.
// How: import functions that fail a set number of times, on a fake clock,
// with an event target standing in for the window.
describe(deferModule.name, () => {
  const { clock } = useFakeBrowser()

  it('imports once, however often it is asked to load', async () => {
    const importModule = mockFn(async () => 'code')
    const deferred = deferModule(importModule)

    void deferred.load()
    void deferred.load()
    await clock().runAllAsync()
    void deferred.load()

    expect(importModule).toHaveBeenCalledTimes(1)
    expect(deferred.getState()).toEqual({ module: 'code', failed: false })
  })

  it('retries a failed import and tells subscribers when it is in', async () => {
    const deferred = deferModule(failsTimes(2))
    const onChange = mockFn(() => {})
    deferred.subscribe(onChange)

    void deferred.load()
    await clock().runAllAsync()

    expect(deferred.getState()).toEqual({ module: 'code', failed: false })
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('reports failure after the last retry, then loads once back online', async () => {
    const importModule = failsTimes(4)
    const deferred = deferModule(importModule)

    void deferred.load()
    await clock().runAllAsync()
    expect(deferred.getState()).toEqual({ failed: true })
    expect(importModule).toHaveBeenCalledTimes(4)

    window.dispatchEvent(new Event('online'))
    await clock().runAllAsync()
    expect(deferred.getState()).toEqual({ module: 'code', failed: false })
  })

  it('loads at once when asked while waiting to retry', async () => {
    const deferred = deferModule(failsTimes(1))

    void deferred.load()
    await clock().tickAsync(1)
    void deferred.load()
    await clock().tickAsync(1)

    expect(deferred.getState().module).toEqual('code')
  })

  it('fails the server render when the import fails', async () => {
    const deferred = deferModule(failsTimes(1))

    await expect(deferred.loadOrThrow()).toBeRejectedWith('Chunk is gone')
    expect(await deferred.loadOrThrow()).toEqual('code')
  })
})

// Why: on a slow connection the parts load one after another in effect, so
// what is on screen, like a chart, must not share it with what may never be.
// How: modules that finish only when told to, or whose import fails.
describe(startDeferredModules.name, () => {
  useFakeBrowser()

  it('loads what may wait after the rest, even if that fails', async () => {
    let fail = () => {}
    const importFirst = mockFn(
      () =>
        new Promise((_, reject) => {
          fail = () => reject(new Error('Chunk is gone'))
        }),
    )
    const importLast = mockFn(async () => 'code')
    const importUnneeded = mockFn(async () => 'code')
    deferModule(importLast, { start: () => 'last' })
    deferModule(importFirst)
    deferModule(importUnneeded, { start: () => 'on-use' })

    const started = startDeferredModules()
    expect(importFirst).toHaveBeenCalledTimes(1)
    expect(importLast).not.toHaveBeenCalled()

    fail()
    await started
    expect(importLast).toHaveBeenCalledTimes(1)
    expect(importUnneeded).not.toHaveBeenCalled()
  })
})

function failsTimes(count: number) {
  let calls = 0
  return mockFn(async () => {
    if (calls++ < count) throw new Error('Chunk is gone')
    return 'code'
  })
}

function useFakeBrowser() {
  let clock: InstalledClock
  const fakes = {
    window: new EventTarget(),
    // The app's own modules are registered too, and look for what the page has
    document: { querySelector: () => null, querySelectorAll: () => [] },
  }
  const originals = Object.keys(fakes).map(
    (name) =>
      [name, Object.getOwnPropertyDescriptor(globalThis, name)] as const,
  )
  const consoleError = console.error

  beforeEach(() => {
    clock = install()
    Object.assign(globalThis, fakes)
    console.error = () => {}
  })
  afterEach(() => {
    clock.uninstall()
    for (const [name, original] of originals) {
      Reflect.deleteProperty(globalThis, name)
      if (original) Object.defineProperty(globalThis, name, original)
    }
    console.error = consoleError
  })
  return { clock: () => clock }
}
