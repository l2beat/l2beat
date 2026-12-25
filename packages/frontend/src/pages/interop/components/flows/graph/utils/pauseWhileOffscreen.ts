/**
 * Pauses the graph's particles while it is off screen.
 * Browsers animate them there too, restyling hundreds of circles a frame.
 *
 * Particles leave their source one by one, so the graph starts empty. On
 * resume it skips the time it was paused, or it would scroll into view empty.
 *
 * `onChange` runs whenever the <svg>'s time stops, starts or jumps.
 */
export function pauseWhileOffscreen(svg: SVGSVGElement, onChange: () => void) {
  let pausedAt: number | undefined

  function pause() {
    if (pausedAt !== undefined) return
    pausedAt = performance.now()
    svg.pauseAnimations()
  }

  function resume() {
    if (pausedAt === undefined) return
    const pausedSeconds = (performance.now() - pausedAt) / 1000
    svg.setCurrentTime(svg.getCurrentTime() + pausedSeconds)
    pausedAt = undefined
    svg.unpauseAnimations()
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries.at(-1)?.isIntersecting) resume()
    else pause()
    onChange()
  })
  observer.observe(svg)

  return () => observer.disconnect()
}
