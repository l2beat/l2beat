import clamp from 'lodash/clamp'
/**
 * Scrolls sideways, stopping at the ends of the content. iOS Safari does not
 * stop a smooth scroll there itself: it carries on into empty space and stays.
 */
export function smoothScrollToLeft(
  scroller: Pick<HTMLElement, 'scrollWidth' | 'clientWidth' | 'scrollTo'>,
  left: number,
) {
  const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth)
  scroller.scrollTo({
    left: clamp(left, 0, maxScroll),
    behavior: 'smooth',
  })
}
