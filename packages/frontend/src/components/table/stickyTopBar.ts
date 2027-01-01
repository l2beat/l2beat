const TOP_VARIABLE = '--sticky-table-header-top'
// The `short` variant in globals.css, where a bar may be left unpinned
const SHORT_SCREEN = '(max-height: 450px)'

/**
 * Ref for a bar that sticks to the top of the page, like the directory tabs or
 * a project page's section nav. Sticky table headers after it, within the same
 * parent, stick right below it (see `sticky-table.css`). Measured rather than
 * declared, because bars change height with the viewport and some hide on wide
 * screens.
 *
 * The bar's parent carries the measurement, so a parent holds one such bar.
 * The observer's first call, after the next layout, publishes the first
 * value. Measuring in this ref, during the hydration commit, would force the
 * page's first layout there, and the write would make the next forced read
 * restyle everything under the parent.
 */
export function stickyTopBarRef(bar: HTMLElement | null) {
  const parent = bar?.parentElement
  if (!bar || !parent) return

  const publish = () => {
    const style = getComputedStyle(bar)
    // A bar that moves as the page scrolls (the project strip's tabs) declares
    // where it settles; headers stick below that, not below where it is now.
    const settledTop = Number.parseFloat(
      style.getPropertyValue('--sticky-top-bar-top'),
    )
    const top = Number.isNaN(settledTop)
      ? Number.parseFloat(style.top) || 0
      : settledTop
    const height = bar.getBoundingClientRect().height
    // A bar hidden at this width, or left unpinned on a short screen, covers
    // nothing, whatever its offsets say.
    const covers = height > 0 && style.position !== 'static'
    const bottom = covers ? top + height : 0
    parent.style.setProperty(TOP_VARIABLE, `${bottom}px`)
  }
  const resizeObserver = new ResizeObserver(publish)
  resizeObserver.observe(bar)
  // Unpinning a bar leaves its size as it was, so the observer misses it
  const shortScreen = window.matchMedia(SHORT_SCREEN)
  shortScreen.addEventListener('change', publish)
  return () => {
    resizeObserver.disconnect()
    shortScreen.removeEventListener('change', publish)
    parent.style.removeProperty(TOP_VARIABLE)
  }
}
