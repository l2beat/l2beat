import { whenScrollSettled } from './scrollActivity'

/** A point in an element, and where on the screen it was */
interface Mark {
  element: Element
  /** How far down the element, from 0 to 1 */
  depth: number
  fromMiddle: number
}

// Long enough for `LazyHydrate` to lay the page out again after a resize, and
// for the charts to redraw after that.
const HOLD_MS = 1000
const TOLERANCE_PX = 1
// The middle itself can fall in a gap, where the only element is a section
// screens tall whose parts all reflow differently
const PROBES_PX = [0, -24, 24, -48, 48, -96, 96]

let marks: Mark[] = []
let width = 0
let holding = false
let holdUntil = 0

/**
 * Keeps the text at the centre of the screen there when a phone is turned,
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
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  // A reader who moves on goes where they want
  for (const type of ['touchstart', 'wheel', 'keydown']) {
    window.addEventListener(type, stopHolding, { passive: true })
  }
}

let cancelMarking: (() => void) | undefined
function onScroll() {
  cancelMarking?.()
  cancelMarking = whenScrollSettled(() => {
    // The page also scrolls as it reflows, which is not the reader moving
    if (!holding && getWidth() === width) marks = markCentre()
  })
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
  requestAnimationFrame(hold)
}

function hold() {
  if (holdUntil === 0) {
    holding = false
    return
  }
  const mark = marks.find(({ element }) => element.getClientRects().length > 0)
  if (mark && !isTurning()) {
    const { top, height } = mark.element.getBoundingClientRect()
    const offset =
      top + height * mark.depth - window.innerHeight / 2 - mark.fromMiddle
    if (Math.abs(offset) > TOLERANCE_PX) {
      const before = window.scrollY
      window.scrollBy({ top: offset, behavior: 'instant' })
      // Still settling, unless the page's end stopped it
      if (window.scrollY !== before) holdUntil = performance.now() + HOLD_MS
    }
  }
  // Checked only after correcting: on a busy phone the frame that lays the
  // page out again can come after the deadline
  if (performance.now() < holdUntil) requestAnimationFrame(hold)
  else holding = false
}

// While an iPhone Duo opens, Safari lays the page out at its new width before
// the window takes that width, and puts the page in place itself once it has.
// Correcting in between shows as a jump. Zoomed in, the two always differ.
function isTurning() {
  return window.visualViewport?.scale === 1 && window.innerWidth !== getWidth()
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
  let fromMiddle = 0
  let shortest: Element | null = null
  for (const probe of PROBES_PX) {
    const element = document.elementFromPoint(
      window.innerWidth / 2,
      middle + probe,
    )
    if (element && (!shortest || getHeight(element) < getHeight(shortest))) {
      shortest = element
      fromMiddle = probe
    }
  }

  const found: Mark[] = []
  for (
    let element = shortest;
    element && element !== document.body;
    element = element.parentElement
  ) {
    const { top, height } = element.getBoundingClientRect()
    const depth = (middle + fromMiddle - top) / height
    if (height > 0) found.push({ element, depth, fromMiddle })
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
