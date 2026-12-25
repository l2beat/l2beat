import { BASE_DURATION_S } from '../../consts'

/**
 * Ref callback that pauses the graph's particles while it is off screen.
 * Browsers animate them there too, restyling hundreds of circles a frame.
 *
 * Particles leave their source one by one, so the graph starts empty and is
 * full after BASE_DURATION_S, the longest trip. A graph paused before that
 * still fills on time, or it would scroll into view empty.
 */
export function pauseWhileOffscreen(svg: SVGSVGElement) {
  let pausedAt: number | undefined
  let fillTimer: ReturnType<typeof setTimeout> | undefined

  function pause() {
    if (pausedAt !== undefined) return
    pausedAt = performance.now()
    svg.pauseAnimations()
    const secondsToFull = BASE_DURATION_S - svg.getCurrentTime()
    if (secondsToFull > 0) {
      fillTimer = setTimeout(
        () => svg.setCurrentTime(BASE_DURATION_S),
        secondsToFull * 1000,
      )
    }
  }

  function resume() {
    if (pausedAt === undefined) return
    clearTimeout(fillTimer)
    const time = svg.getCurrentTime()
    if (time < BASE_DURATION_S) {
      const pausedSeconds = (performance.now() - pausedAt) / 1000
      svg.setCurrentTime(Math.min(time + pausedSeconds, BASE_DURATION_S))
    }
    pausedAt = undefined
    svg.unpauseAnimations()
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries.at(-1)?.isIntersecting) resume()
    else pause()
  })
  observer.observe(svg)

  return () => {
    observer.disconnect()
    clearTimeout(fillTimer)
  }
}
