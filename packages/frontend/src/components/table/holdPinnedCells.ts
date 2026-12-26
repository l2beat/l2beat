import { PINNED_CELL_ATTRIBUTE } from './utils/commonPinningStyles'

export const HELD_ATTRIBUTE = 'data-sticky-table-held'

/** Page scrolls this soon after a sideways one may share a frame with it. */
const SIDEWAYS_SETTLE_MS = 150

/**
 * Each switch restyles every pinned cell, which takes as long as drawing 2-3
 * frames the slow way. The archived L2s (~230 cells) take 26 ms on a Mac, a
 * long asset breakdown (~700) would stall a slow phone, so it stays sticky.
 */
const MAX_CELLS = 500

/** Set once holding went wrong; cells then stay sticky until the next load. */
let hasGivenUp = false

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
 *
 * `isReady` tells whether the lengths the animation needs are published.
 */
export function holdPinnedCells(
  root: HTMLElement,
  scroller: HTMLElement,
  isReady: () => boolean,
) {
  if (!keepsUpWithSwipes()) return () => {}
  let movedAt = Number.NEGATIVE_INFINITY
  let checkFrame = 0

  const hold = () => {
    const cells = getPinnedCells(scroller)
    if (cells.length > MAX_CELLS) {
      // Counting them again on every scroll would slow the longest tables more
      stopListening()
      return
    }
    const cell = cells.find((cell) => cell.getClientRects().length > 0)
    if (!cell) return
    const left = getLeftWithin(scroller, cell)
    root.setAttribute(HELD_ATTRIBUTE, '')
    // Asking for the animation also starts it now, before this frame moves
    // animations along. Started later, it would miss that, and paint the cells
    // scrolled away for a frame.
    if (!followsScroller(cell, scroller)) {
      giveUp()
      return
    }
    // Still this frame and before paint, but with the animation in place.
    checkFrame = requestAnimationFrame(() => {
      if (!root.hasAttribute(HELD_ATTRIBUTE)) return
      if (Math.abs(getLeftWithin(scroller, cell) - left) > 1) giveUp()
    })
  }
  const giveUp = () => {
    hasGivenUp = true
    // Other tables on the page rely on the same animation
    for (const held of document.querySelectorAll(`[${HELD_ATTRIBUTE}]`)) {
      held.removeAttribute(HELD_ATTRIBUTE)
    }
  }

  const onScroll = (event: Event) => {
    if (event.target === scroller) {
      movedAt = event.timeStamp
      root.removeAttribute(HELD_ATTRIBUTE)
      return
    }
    if (hasGivenUp || !isReady() || root.hasAttribute(HELD_ATTRIBUTE)) return
    const isAroundTable =
      event.target instanceof Node && event.target.contains(root)
    if (isAroundTable && event.timeStamp - movedAt >= SIDEWAYS_SETTLE_MS) {
      hold()
    }
  }
  // Scroll events do not bubble, and the page may scroll in a nested box.
  document.addEventListener('scroll', onScroll, {
    capture: true,
    passive: true,
  })
  const stopListening = () =>
    document.removeEventListener('scroll', onScroll, { capture: true })

  return () => {
    cancelAnimationFrame(checkFrame)
    stopListening()
    root.removeAttribute(HELD_ATTRIBUTE)
  }
}

/**
 * Whether scroll-driven animations of table cells run apart from the main
 * thread, as in Safari on iOS (`-webkit-touch-callout`) from 27.3
 * (`hyphenate-limit-lines`), where this was checked. Scripts cannot see it, as
 * they read positions from the main thread; `hold` checks what they can.
 */
function keepsUpWithSwipes() {
  return (
    CSS.supports('-webkit-touch-callout', 'none') &&
    CSS.supports('hyphenate-limit-lines', '2')
  )
}

function getPinnedCells(scroller: HTMLElement) {
  return Array.from(
    scroller.querySelectorAll(`tbody > tr > [${PINNED_CELL_ATTRIBUTE}]`),
  )
}

function getLeftWithin(scroller: HTMLElement, cell: Element) {
  return (
    cell.getBoundingClientRect().left - scroller.getBoundingClientRect().left
  )
}

/**
 * A table at its start shows its cells in place with any timeline, or none,
 * and the first swipe would then carry them off.
 */
function followsScroller(cell: Element, scroller: HTMLElement) {
  return cell
    .getAnimations()
    .some(
      ({ timeline }) =>
        timeline && 'source' in timeline && timeline.source === scroller,
    )
}
