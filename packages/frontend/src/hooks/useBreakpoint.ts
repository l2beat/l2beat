import { useState, useSyncExternalStore } from 'react'

export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

// Ascending, so the last threshold the width clears wins.
const MIN_WIDTHS: [Breakpoint, number][] = [
  ['sm', 550],
  ['md', 640],
  ['lg', 1200],
  ['xl', 1440],
  ['2xl', 1920],
]

export function useBreakpoint(): Breakpoint | undefined {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

/**
 * Open state shared by a drawer, shown below `md`, and the popover or dialog
 * that takes its place above. What is open stays open and only changes form
 * when a resize, such as unfolding a phone, crosses `md`.
 */
export function useDrawerOrPopup() {
  const [isOpen, onOpenChange] = useState(false)
  const breakpoint = useBreakpoint()
  const isDrawer = breakpoint === 'xs' || breakpoint === 'sm'
  return {
    drawer: { open: isOpen && isDrawer, onOpenChange },
    popup: { open: isOpen && !isDrawer, onOpenChange },
  }
}

export function findBreakpoint(
  clears: (minWidth: number) => boolean,
): Breakpoint {
  let breakpoint: Breakpoint = 'xs'
  for (const [name, minWidth] of MIN_WIDTHS) {
    if (clears(minWidth)) breakpoint = name
  }
  return breakpoint
}

// One set of listeners shared by every consumer, so a breakpoint change is a
// single render pass and every other resize costs nothing.
//
// They listen to the media queries the CSS uses, not to `resize`: when a phone
// folds or unfolds, `innerWidth` can still hold the old width during the last
// resize event, which would leave the page on the other display's layout.
let current: Breakpoint | undefined
let queries: Map<number, MediaQueryList> | undefined
const subscribers = new Set<() => void>()

function subscribe(onChange: () => void) {
  if (subscribers.size === 0) {
    queries = new Map(
      MIN_WIDTHS.map(([, minWidth]) => [
        minWidth,
        window.matchMedia(`(min-width: ${minWidth}px)`),
      ]),
    )
    for (const query of queries.values()) {
      query.addEventListener('change', onQueryChange)
    }
    // `getSnapshot` may have read the old `innerWidth` of a phone unfolding
    requestAnimationFrame(onQueryChange)
  }
  subscribers.add(onChange)
  return () => {
    subscribers.delete(onChange)
    if (subscribers.size === 0) {
      for (const query of queries?.values() ?? []) {
        query.removeEventListener('change', onQueryChange)
      }
      queries = undefined
      // Nobody hears changes now, so the next consumer must measure afresh.
      current = undefined
    }
  }
}

function onQueryChange() {
  if (!queries) return
  const next = findBreakpoint(
    (minWidth) => queries?.get(minWidth)?.matches ?? false,
  )
  if (next === current) return
  current = next
  for (const notify of subscribers) notify()
}

function getSnapshot() {
  // Not `matches`, which forces a style recalculation during hydration.
  current ??= findBreakpoint((minWidth) => window.innerWidth >= minWidth)
  return current
}

function getServerSnapshot() {
  return undefined
}
