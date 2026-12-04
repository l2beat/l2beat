import { useSyncExternalStore } from 'react'

/** history.replaceState fires no event of its own */
const CHANGE_EVENT = 'hashparamchange'

/**
 * A value kept in the URL after the #, as in `#address=name.eth&tier=slow`.
 * Unlike a query param it never reaches a server: not in the request, and not
 * in the Referer of later ones. Empty on the server and until hydration.
 */
export function useHashParam(key: string): [string, (value: string) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => readParams().get(key) ?? '',
    () => '',
  )
  return [value, (next) => writeParam(key, next)]
}

/** The part of a link that sets hash params: "#address=name.eth", or "" for none */
export function toHash(params: Record<string, string>): string {
  const hash = new URLSearchParams(params).toString()
  return hash === '' ? '' : `#${hash}`
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener('hashchange', onChange)
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => {
    window.removeEventListener('hashchange', onChange)
    window.removeEventListener(CHANGE_EVENT, onChange)
  }
}

function readParams(): URLSearchParams {
  return new URLSearchParams(window.location.hash.slice(1))
}

function writeParam(key: string, value: string) {
  const params = readParams()
  if (value === '') params.delete(key)
  else params.set(key, value)
  const { pathname, search } = window.location
  window.history.replaceState(
    window.history.state,
    '',
    `${pathname}${search}${toHash(Object.fromEntries(params))}`,
  )
  window.dispatchEvent(new Event(CHANGE_EVENT))
}
