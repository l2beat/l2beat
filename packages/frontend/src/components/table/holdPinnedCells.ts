export const HELD_ATTRIBUTE = 'data-sticky-table-held'

/** Page scrolls this soon after a sideways one may share a frame with it. */
const SIDEWAYS_SETTLE_MS = 150

/**
 * WebKit goes through the whole page's layers and repaints on each frame of a
 * scroll while any table cell is `position: sticky`, however few there are:
 * table pages drew 12-40 frames a second in the iOS Simulator. So while the
 * page scrolls, an animation on the table's own scroll timeline holds the
 * pinned cells instead (`data-sticky-table-held` in `sticky-table.css`), which
 * costs next to nothing.
 *
 * Once the table itself moves, the cells go back to sticky: a main-thread
 * update in the middle of a swipe paints an animated cell where the table was
 * a few frames ago. The animation still covers the frames before this runs,
 * so the cells never slide along with the table. Returns a cleanup.
 */
export function holdPinnedCells(root: HTMLElement, scroller: HTMLElement) {
  if (!isWebKit()) return () => {}
  let movedAt = Number.NEGATIVE_INFINITY

  const onScroll = (event: Event) => {
    if (event.target === scroller) {
      movedAt = event.timeStamp
      root.removeAttribute(HELD_ATTRIBUTE)
      return
    }
    const isAroundTable =
      event.target instanceof Node && event.target.contains(root)
    if (!isAroundTable || root.hasAttribute(HELD_ATTRIBUTE)) return
    if (event.timeStamp - movedAt < SIDEWAYS_SETTLE_MS) return
    if (isAnimationThreaded() || !canScrollSideways(scroller)) {
      root.setAttribute(HELD_ATTRIBUTE, '')
    }
  }
  // Scroll events do not bubble, and the page may scroll in a nested box.
  document.addEventListener('scroll', onScroll, {
    capture: true,
    passive: true,
  })
  return () => {
    document.removeEventListener('scroll', onScroll, { capture: true })
    root.removeAttribute(HELD_ATTRIBUTE)
  }
}

/** Other engines scroll sticky cells cheaply. Only WebKit has this alias. */
function isWebKit() {
  return CSS.supports('-webkit-hyphenate-limit-lines', '2')
}

/**
 * Whether scroll-driven animations of table cells keep up with a swipe rather
 * than wait for the main thread. Checked on iOS 27.3, so only touch devices
 * (`-webkit-touch-callout`) from that version (`hyphenate-limit-lines`) count.
 */
function isAnimationThreaded() {
  return (
    CSS.supports('-webkit-touch-callout', 'none') &&
    CSS.supports('hyphenate-limit-lines', '2')
  )
}

function canScrollSideways(scroller: HTMLElement) {
  return scroller.scrollWidth > scroller.clientWidth
}
