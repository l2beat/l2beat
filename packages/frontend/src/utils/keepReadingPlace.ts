import { whenScrollSettled } from './scrollActivity'

/** A point in an element, and where on the screen it was */
interface Mark {
  element: Element
  /** How far down the element, from 0 to 1 */
  depth: number
  fromTop: number
}

// Long enough for `LazyHydrate` to lay the page out again after a resize, and
// for the charts to redraw after that.
const HOLD_MS = 1000
// While an iPhone Duo opens, even a small scroll can make Safari throw the page
// hundreds of pixels off for a moment. So text this close to its place stays.
const TOLERANCE_PX = 80
// The middle itself can fall in a gap, where the only element is a section
// screens tall whose parts all reflow differently
const PROBES_PX = [0, -24, 24, -48, 48, -96, 96]

let marks: Mark[] = []
let width = 0
let holding = false
let holdUntil = 0
let reflowObserver: ResizeObserver | undefined

/**
 * Keeps the text at the centre of the screen in place when a phone is turned,
 * opened or closed. Everything above the reader reflows then, and on a long
 * page that moves the text several screens away; the browser corrects for
 * only some of it.
 *
 * For touch screens only: dragging a desktop window's edge would pay for this
 * at every step.
 */
export function keepReadingPlace() {
  if (!window.matchMedia('(pointer: coarse)').matches) return
  width = getWidth()
  window.addEventListener('scroll', markOnceSettled, { passive: true })
  window.addEventListener('resize', onResize)
  // `LazyHydrate` replaces a section's markup shortly after it scrolls into
  // view. That drops the marked text or, if the text could not be found yet,
  // fills the wrapper marked in its place.
  new MutationObserver((mutations) => {
    const marked = marks[0]?.element
    if (!marked) return
    const isReplaced =
      !marked.isConnected || mutations.some(({ target }) => target === marked)
    if (isReplaced) markOnceSettled()
  }).observe(document.body, { childList: true, subtree: true })
  // A reader who moves on goes where they want
  for (const type of ['touchstart', 'wheel', 'keydown']) {
    window.addEventListener(type, stopHolding, { passive: true })
  }
}

let cancelMarking: (() => void) | undefined
function markOnceSettled() {
  cancelMarking?.()
  // Until the scroll settles, the old place is not where the reader is
  if (isReaderScroll()) marks = []
  cancelMarking = whenScrollSettled(() => {
    if (isReaderScroll()) marks = markCentre()
  })
}

// The page also scrolls as it reflows, which is not the reader moving
function isReaderScroll() {
  return !holding && getWidth() === width
}

function onResize() {
  const next = getWidth()
  // The browser's bars and the keyboard change only the height
  if (next === width) return
  width = next
  if (marks.length === 0) return
  holdUntil = performance.now() + HOLD_MS
  if (holding) return
  holding = true
  // Parts of the page lay out again after the frame's own callbacks. This runs
  // after that layout but before it shows.
  reflowObserver ??= new ResizeObserver(putBack)
  reflowObserver.observe(document.body)
  requestAnimationFrame(hold)
}

function hold() {
  putBack()
  // Checked only after correcting: on a busy phone the frame that lays the
  // page out again can come after the deadline
  if (performance.now() < holdUntil) {
    requestAnimationFrame(hold)
  } else {
    holding = false
    reflowObserver?.disconnect()
  }
}

function putBack() {
  if (holdUntil === 0) return
  const mark = marks.find(({ element }) => element.getClientRects().length > 0)
  if (!mark) return
  const { top, height } = mark.element.getBoundingClientRect()
  const offset = top + height * mark.depth - getTarget(mark)
  if (Math.abs(offset) < TOLERANCE_PX) return
  const before = window.scrollY
  window.scrollBy({ top: offset, behavior: 'instant' })
  // Still settling, unless the page's end stopped it
  if (window.scrollY !== before) holdUntil = performance.now() + HOLD_MS
}

/**
 * Measured from the top, not the middle: as an iPhone Duo opens, Safari
 * reports the new height well after the new width, and the middle would jump
 * then. Text that a shorter screen would cut off goes to its middle.
 */
function getTarget({ fromTop }: Mark) {
  const { innerHeight } = window
  return fromTop < innerHeight * 0.8 ? fromTop : innerHeight / 2
}

function stopHolding() {
  holdUntil = 0
}

/**
 * The shortest element near the middle and its ancestors, innermost first, as
 * the other layout may hide or replace the innermost ones. None at the top of
 * the page, which should stay at its top.
 */
function markCentre(): Mark[] {
  if (window.scrollY === 0) return []
  const middle = window.innerHeight / 2
  let fromTop = middle
  let shortest: Element | null = null
  for (const probe of PROBES_PX) {
    const element = document.elementFromPoint(
      window.innerWidth / 2,
      middle + probe,
    )
    if (element && (!shortest || getHeight(element) < getHeight(shortest))) {
      shortest = element
      fromTop = middle + probe
    }
  }

  const found: Mark[] = []
  for (
    let element = shortest;
    element && element !== document.body;
    element = element.parentElement
  ) {
    const { top, height } = element.getBoundingClientRect()
    const depth = (fromTop - top) / height
    if (height > 0) found.push({ element, depth, fromTop })
  }
  return found
}

function getHeight(element: Element) {
  return element.getBoundingClientRect().height
}

// Not `innerWidth`, which changes as the reader pinches to zoom
function getWidth() {
  return document.documentElement.clientWidth
}
