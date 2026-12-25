import type { ReactNode } from 'react'
import { useCallback } from 'react'
import { useIsNearViewport } from '~/hooks/useIsNearViewport'
import { cn } from '~/utils/cn'

interface Props {
  children: ReactNode
  /** Hydrate immediately, for content that must run effects on load. */
  eager?: boolean
  /** False until the code of the children is in. */
  ready?: boolean
  className?: string
}

const SKIP_WHILE_OFFSCREEN = '[content-visibility:auto]'
const EXCLUDE_CONTENTS_AS_ANCHOR = '*:[overflow-anchor:none]'
// `content-visibility: auto` contains the wrapper's paint and layout even
// while it is on screen: it clips whatever overflows the wrapper (a tooltip,
// a popover, a highlighted card's glow), traps their z-index below the next
// section, and moves the wrapper's text by a subpixel whenever it turns on
// or off. So a wrapper skips only while it is this far off screen, where
// none of that shows.
const OFFSCREEN_MARGIN = '100% 0px'
// A drag fires resize events every frame; remeasuring waits for the last one.
const RESIZE_SETTLE_MS = 200
// React 19 compares props by identity and sets innerHTML whenever this object
// changes, so a fresh one per render would wipe the server markup on any
// re-render before the section mounts.
const KEEP_SERVER_MARKUP = { __html: '' }

/**
 * Keeps the server-rendered markup in place and mounts the React tree only
 * once the wrapper approaches the viewport. Until then React hydrates an
 * element with no children and leaves the existing innerHTML alone, so
 * below-the-fold sections cost nothing on the hydration task.
 *
 * The same wrapper lets the browser skip style and layout of the contents
 * while they are off screen (`content-visibility: auto`), which is most of
 * what a long page pays on every resize step and scroll. Only wrappers more
 * than a viewport away skip, and only once the browser has laid them out and
 * remembered their real height, so fragment navigation on load lands where
 * it did.
 *
 * Not a Suspense boundary on purpose: React client-renders a boundary it has
 * not hydrated yet as soon as any context above it changes. That would drop
 * the server markup or force every section to hydrate at once.
 */
export function LazyHydrate({
  children,
  eager = false,
  ready = true,
  className,
}: Props) {
  const [nearViewportRef, isNear] = useIsNearViewport({
    onNear: holdForMount,
  })
  const isServer = typeof window === 'undefined'
  // Its own block formatting context whether it skips or not, so the
  // section's margins never collapse through it and its height stays the
  // same when skipping starts or stops.
  const wrapperClassName = cn(
    className,
    'flow-root [contain-intrinsic-size:auto_800px]',
  )

  const ref = useCallback(
    (element: HTMLDivElement | null) => {
      // Attached anew once the section has mounted, see `holdForMount`
      if (element?.style.height) releaseOnceSettled(element)
      // Coming near holds the height for the mount that follows at once
      const stopObserving = ready ? nearViewportRef(element) : undefined
      if (!element) return stopObserving
      const stopSkipping = skipWhileOffscreen(element)
      return () => {
        stopObserving?.()
        stopSkipping()
      }
    },
    [nearViewportRef, ready],
  )

  if (isServer || (ready && (eager || isNear))) {
    return (
      <div ref={ref} className={wrapperClassName}>
        {children}
      </div>
    )
  }
  return (
    <div
      ref={ref}
      className={wrapperClassName}
      suppressHydrationWarning
      dangerouslySetInnerHTML={KEEP_SERVER_MARKUP}
    />
  )
}

/**
 * Stops Safari from scrolling the page by itself while a wrapper's contents
 * are laid out anew, that is when its section mounts or stops being skipped.
 * Safari lays out query containers (`@container`) in several passes, empty at
 * first. When its scroll anchoring needs a new anchor then (the page has just
 * scrolled, or the old anchor was replaced), it picks one before the last
 * pass, takes a container filling up for content growing above the reader, and
 * scrolls the page by the container's height. A held wrapper keeps its height,
 * so no pass moves what is below it, and the anchor can be its top edge but
 * nothing inside it, so the page still follows real changes above.
 */
function hold(element: HTMLElement, height: number) {
  element.style.height = `${height}px`
  element.classList.add(EXCLUDE_CONTENTS_AS_ANCHOR)
  // No longer skipped, so `unskip` never releases a wrapper held for its mount
  element.classList.remove(SKIP_WHILE_OFFSCREEN)
}

// Held from before the section mounts, as nothing runs between React
// replacing the server markup and the first layout of what replaced it.
function holdForMount(entry: IntersectionObserverEntry) {
  hold(entry.target as HTMLElement, entry.boundingClientRect.height)
}

function release(elements: HTMLElement[]) {
  // Lays out all the new contents while every wrapper is still held.
  elements[0]?.getBoundingClientRect()
  for (const element of elements) {
    element.style.height = ''
    element.classList.remove(EXCLUDE_CONTENTS_AS_ANCHOR)
  }
}

// A mounted section still changes in its layout effects, and once more in the
// first frame, when parts of it measure themselves. Released before that, the
// page would follow those changes too.
function releaseOnceSettled(element: HTMLElement) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => release([element]))
  })
}

const wrappers = new Set<HTMLElement>()
let offscreenObserver: IntersectionObserver | undefined
let resizeSettleTimer: ReturnType<typeof setTimeout> | undefined
let measuredViewport: string | undefined

// An observer first reports an element after the browser lays out the next
// frame, which also records each wrapper's height, so a wrapper never skips
// without its real height. Observing it again repeats that after a resize.
function skipWhileOffscreen(element: HTMLElement) {
  if (typeof IntersectionObserver === 'undefined') return () => {}
  offscreenObserver ??= new IntersectionObserver(
    (entries) => {
      const near: HTMLElement[] = []
      for (const entry of entries) {
        const wrapper = entry.target as HTMLElement
        if (entry.isIntersecting) near.push(wrapper)
        else wrapper.classList.add(SKIP_WHILE_OFFSCREEN)
      }
      unskip(near)
    },
    { rootMargin: OFFSCREEN_MARGIN },
  )
  if (wrappers.size === 0) {
    measuredViewport = getViewport()
    window.addEventListener('resize', remeasureWhenResizeSettles)
  }
  wrappers.add(element)
  offscreenObserver.observe(element)
  return () => {
    offscreenObserver?.unobserve(element)
    element.classList.remove(SKIP_WHILE_OFFSCREEN)
    wrappers.delete(element)
    if (wrappers.size === 0) {
      window.removeEventListener('resize', remeasureWhenResizeSettles)
      clearTimeout(resizeSettleTimer)
    }
  }
}

function unskip(elements: Iterable<HTMLElement>) {
  const skipped = Array.from(elements).filter((element) =>
    element.classList.contains(SKIP_WHILE_OFFSCREEN),
  )
  // All measured before any changes, as measuring after a change lays out anew.
  const measured = skipped.map((element) => ({
    element,
    height: element.getBoundingClientRect().height,
  }))
  for (const { element, height } of measured) hold(element, height)
  release(skipped)
}

// A skipped section keeps the height it had at the viewport it was last laid
// out in, so after a resize every wrapper is laid out once more before it may
// skip again; otherwise a jump to a deep section lands off by the reflow of
// everything above it.
function remeasureWhenResizeSettles() {
  if (isBrowserBarResize()) return
  clearTimeout(resizeSettleTimer)
  resizeSettleTimer = setTimeout(remeasureAll, RESIZE_SETTLE_MS)
}

// On touch screens the browser's bars hide and show as the page scrolls, and
// each time resize the viewport. No section's height follows them.
function isBrowserBarResize() {
  return (
    window.matchMedia('(pointer: coarse)').matches &&
    getViewport() === measuredViewport
  )
}

// All that sections' heights follow: charts are taller on phones held upright
function getViewport() {
  const isPortrait = window.matchMedia('(orientation: portrait)').matches
  return `${window.innerWidth}px ${isPortrait ? 'portrait' : 'landscape'}`
}

function remeasureAll() {
  measuredViewport = getViewport()
  unskip(wrappers)
  for (const element of wrappers) {
    offscreenObserver?.unobserve(element)
    offscreenObserver?.observe(element)
  }
}
