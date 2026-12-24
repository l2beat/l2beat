import { type RefObject, useEffect } from 'react'

/** A finger that rests this long before it moves is reading values. */
const HOLD_MS = 150
/**
 * How far a finger travels before its direction counts. iOS starts to scroll
 * after ~10px and cannot be stopped then, and one fast move can cover that,
 * so a clearly sideways move counts almost at once. A slanted one waits: a
 * thumb often starts a vertical swipe that way.
 */
const SIDEWAYS_SLOP = 2
const SLOP = 6
/** Parts of a chart that scroll by touch: a tall tooltip, a row's label. */
const SCROLLS = '[data-chart-tooltip], [data-chart-row-labels]'

/**
 * Keeps the page still while a finger reads values off a chart: once it moves
 * sideways or rests, it may go any way until it lifts. A quick vertical swipe
 * still scrolls, or a chart as wide as a phone would trap the page.
 *
 * `touch-action` cannot do this: it is fixed before the finger moves.
 */
export function useHoldPageWhileScrubbing(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current
    if (!element) return
    let start: { x: number; y: number; time: number } | undefined
    let gesture: 'undecided' | 'scrub' | 'scroll' = 'undecided'

    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0]
      const scrolls =
        event.target instanceof Element && event.target.closest(SCROLLS)
      start =
        touch && event.touches.length === 1 && !scrolls
          ? { x: touch.clientX, y: touch.clientY, time: event.timeStamp }
          : undefined
      gesture = 'undecided'
    }
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0]
      // A second finger, even one beside the chart, makes it a pinch.
      if (event.touches.length > 1) start = undefined
      if (!start || !touch) return
      if (gesture === 'undecided') {
        const dx = Math.abs(touch.clientX - start.x)
        const dy = Math.abs(touch.clientY - start.y)
        const rested = event.timeStamp - start.time >= HOLD_MS
        const sideways = dx >= SIDEWAYS_SLOP && dx >= 2 * dy
        if (rested || sideways) gesture = 'scrub'
        else if (Math.max(dx, dy) >= SLOP) {
          gesture = dx >= dy ? 'scrub' : 'scroll'
        }
      }
      if (gesture === 'scrub' && event.cancelable) event.preventDefault()
    }

    element.addEventListener('touchstart', onTouchStart, { passive: true })
    // Native: React's touch handlers are passive and cannot stop a scroll.
    element.addEventListener('touchmove', onTouchMove, { passive: false })
    return () => {
      element.removeEventListener('touchstart', onTouchStart)
      element.removeEventListener('touchmove', onTouchMove)
    }
  }, [ref])
}
