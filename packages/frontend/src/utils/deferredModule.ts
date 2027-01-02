import { startTransition, useEffect, useState } from 'react'
import { refetchMissingJs } from './refetchMissingJs'

/**
 * Code a page needs soon, but not to hydrate: it downloads once everything
 * hydration waits for has, so it never delays the first click.
 *
 * Not `React.lazy`: a lazy component suspends the server render and hydration
 * alike, and a chunk that fails to load throws on every later render. This
 * retries, and leaves what to show meanwhile to the component.
 */
export interface DeferredModule<T> {
  getState: () => DeferredState<T>
  subscribe: (onChange: () => void) => () => void
  /**
   * Tries again at once if an earlier attempt failed. Settles with the
   * attempt, and retries later if that fails.
   */
  load: () => Promise<void>
  /** For the server, where a failure should fail the render. */
  loadOrThrow: () => Promise<T>
}

interface DeferredState<T> {
  module?: T
  /** Out of retries, until the connection comes back or `load` is called. */
  failed: boolean
}

/** `last` is for what may never show, `on-use` for what this page can't. */
type StartOrder = 'first' | 'last' | 'on-use'

interface Options {
  /** Asked once the page's own code is in. `first` when left out. */
  start?: () => StartOrder
}

const RETRY_DELAYS_MS = [500, 2_000, 8_000]

const modules = new Map<DeferredModule<unknown>, Options>()

/** Call once a page's own code is in, when nothing else needs the network. */
export async function startDeferredModules() {
  const load = (order: StartOrder) =>
    [...modules]
      .filter(([, { start }]) => (start?.() ?? 'first') === order)
      .map(([module]) => module.load())

  await Promise.allSettled(load('first'))
  await Promise.allSettled(load('last'))
}

/** The server renders in one go, so it needs every module beforehand. */
export async function loadDeferredModules() {
  await Promise.all(
    Array.from(modules.keys(), (module) => module.loadOrThrow()),
  )
}

export function deferModule<T>(
  importModule: () => Promise<T>,
  options: Options = {},
): DeferredModule<T> {
  let state: DeferredState<T> = { failed: false }
  let attempt: Promise<T> | undefined
  let failures = 0
  let retryTimer: ReturnType<typeof setTimeout> | undefined
  const subscribers = new Set<() => void>()

  function setState(next: DeferredState<T>) {
    state = next
    for (const notify of subscribers) notify()
  }

  function loadOrThrow() {
    attempt ??= importModule().then(
      (module) => {
        setState({ module, failed: false })
        return module
      },
      (error) => {
        attempt = undefined
        throw error
      },
    )
    return attempt
  }

  async function load() {
    if (attempt) {
      await attempt.catch(() => {})
      return
    }
    clearTimeout(retryTimer)
    await loadOrThrow().catch(retryLater)
  }

  function retryLater(error: unknown) {
    const delay = RETRY_DELAYS_MS[failures++]
    if (delay !== undefined) {
      retryTimer = setTimeout(retry, delay)
      return
    }
    console.error('Failed to load a part of the page', error)
    setState({ failed: true })
    window.addEventListener('online', load, { once: true })
  }

  async function retry() {
    await refetchMissingJs().catch(() => {})
    await load()
  }

  const deferred: DeferredModule<T> = {
    getState: () => state,
    subscribe: (onChange) => {
      subscribers.add(onChange)
      return () => subscribers.delete(onChange)
    },
    load,
    loadOrThrow,
  }
  modules.set(deferred, options)
  return deferred
}

/**
 * The module once it is in, always so on the server. It arrives in a
 * transition, so React can time-slice whatever the caller mounts in response.
 */
export function useDeferredModule<T>(
  deferred: DeferredModule<T>,
  { enabled = true }: { enabled?: boolean } = {},
): DeferredState<T> {
  const [state, setState] = useState(deferred.getState)
  if (typeof window === 'undefined' && !state.module) {
    throw new Error('Call loadDeferredModules() before rendering on the server')
  }

  useEffect(() => {
    if (!enabled) return
    const update = () => startTransition(() => setState(deferred.getState()))
    // It may have arrived between the render and this effect
    update()
    void deferred.load()
    return deferred.subscribe(update)
  }, [deferred, enabled])

  return state
}
