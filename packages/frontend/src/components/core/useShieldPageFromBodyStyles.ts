import { useLayoutEffect } from 'react'

let overlayCount = 0

/**
 * For overlays that cover the whole page. While a modal is open, Radix sets
 * `pointer-events: none` on body, and every element inheriting it is restyled:
 * thousands of them on a page with a long table. Setting the initial value on
 * the page's root stops that. The overlay keeps clicks off the page, so
 * modals without one (`Select`) must not use this.
 *
 * A layout effect, so it is in place before Radix changes body in an effect.
 */
export function useShieldPageFromBodyStyles() {
  useLayoutEffect(() => {
    const page = document.getElementById('root')
    if (!page) return

    overlayCount++
    page.style.pointerEvents = 'auto'
    return () => {
      overlayCount--
      if (overlayCount === 0) page.style.pointerEvents = ''
    }
  }, [])
}
