import { flushSync } from 'react-dom'
import type { ParticleScene } from './drawParticles'
import type { ParticleMessage } from './particles.worker'
import { pauseWhileOffscreen } from './pauseWhileOffscreen'

/** The worker has this long, twice over, to show it is still drawing. */
const CHECK_INTERVAL_MS = 2000
const MAX_UNANSWERED = 2

/**
 * Has a worker draw the particles on a canvas inside `host`, once the graph
 * comes on screen. `svg` keeps the time.
 *
 * `setIsOnCanvas` says whether the canvas shows the particles or the caller
 * has to. The canvas is as sharp as SVG only at the page's own scale, so the
 * caller also gets them back while the page is pinch-zoomed or printed.
 */
export function createParticlePainter(
  svg: SVGSVGElement,
  host: HTMLElement,
  setIsOnCanvas: (isOnCanvas: boolean) => void,
) {
  let worker: Worker | undefined
  let scene: ParticleScene | undefined
  let hasDrawn = false
  let hasFailed = false
  let isPrinting = false
  let isSharp = !isPinched()
  let isOnCanvas = false
  let unanswered = 0
  let checkTimer: ReturnType<typeof setTimeout> | undefined
  let checkFrame = 0

  const listeners = new AbortController()
  const { signal } = listeners
  const pixelObserver = new ResizeObserver(([entry]) => {
    if (entry) post({ pixels: getDevicePixels(entry) })
  })
  host.style.visibility = isSharp ? '' : 'hidden'
  const stopPausing = pauseWhileOffscreen(svg, syncClock)
  document.addEventListener('visibilitychange', syncClock, { signal })
  visualViewport?.addEventListener('resize', update, { signal })
  addEventListener('beforeprint', () => setIsPrinting(true), { signal })
  addEventListener('afterprint', () => setIsPrinting(false), { signal })

  function start() {
    try {
      const canvas = document.createElement('canvas')
      canvas.className = 'size-full'
      host.append(canvas)
      // Throws in Safari, which can't tell the size at every zoom level
      pixelObserver.observe(canvas, { box: 'device-pixel-content-box' })
      const offscreen = canvas.transferControlToOffscreen()
      worker = new Worker(new URL('./particles.worker.ts', import.meta.url), {
        type: 'module',
      })
      worker.onmessage = () => {
        unanswered = 0
        if (hasDrawn) return
        hasDrawn = true
        // The frame is on screen by the next one, so the particles never blink
        requestAnimationFrame(update)
      }
      worker.onerror = (event) => {
        event.preventDefault()
        fail()
      }
      worker.postMessage({ canvas: offscreen } satisfies ParticleMessage, [
        offscreen,
      ])
      post({ scene })
    } catch {
      fail()
    }
  }

  function fail() {
    hasFailed = true
    update()
    release()
  }

  function release() {
    stopChecking()
    pixelObserver.disconnect()
    worker?.terminate()
    worker = undefined
    host.replaceChildren()
  }

  function post(message: ParticleMessage) {
    worker?.postMessage(message)
  }

  function isIdle() {
    return svg.animationsPaused() || document.hidden || !isSharp
  }

  function syncClock() {
    const paused = isIdle()
    if (!worker && !hasFailed && !paused) start()
    post({
      clock: {
        time: svg.getCurrentTime(),
        readAt: performance.timeOrigin + performance.now(),
        paused,
      },
    })
    stopChecking()
    unanswered = 0
    if (isOnCanvas && !paused) checkLater()
  }

  /**
   * A worker can stop without an error, say when the system is out of memory.
   * Timers alone would blame it after the computer slept, so each check also
   * waits for the page itself to draw a frame.
   */
  function checkLater() {
    checkTimer = setTimeout(() => {
      checkFrame = requestAnimationFrame(check)
    }, CHECK_INTERVAL_MS)
  }

  function check() {
    if (unanswered === MAX_UNANSWERED) {
      fail()
      return
    }
    unanswered++
    post({ isAsking: true })
    checkLater()
  }

  function stopChecking() {
    clearTimeout(checkTimer)
    cancelAnimationFrame(checkFrame)
  }

  function setIsPrinting(value: boolean) {
    isPrinting = value
    update()
  }

  function update() {
    if (signal.aborted) return
    const wasSharp = isSharp
    isSharp = !isPrinting && !isPinched()
    const next = hasDrawn && !hasFailed && isSharp
    if (isSharp === wasSharp && next === isOnCanvas) return
    // All change in one frame, and before the page prints
    host.style.visibility = isSharp ? '' : 'hidden'
    if (next !== isOnCanvas) {
      isOnCanvas = next
      flushSync(() => setIsOnCanvas(next))
      // Without this, new SVG particles wait at their source for the next
      // frame, and a print comes before it
      if (!next) svg.setCurrentTime(svg.getCurrentTime())
    }
    syncClock()
  }

  return {
    setScene(next: ParticleScene) {
      scene = next
      post({ scene })
    },
    stop() {
      listeners.abort()
      stopPausing()
      release()
    },
  }
}

function isPinched() {
  return (visualViewport?.scale ?? 1) > 1
}

/** Width in physical pixels, which rounding makes one more or less at times. */
function getDevicePixels(entry: ResizeObserverEntry) {
  const expected = entry.contentRect.width * devicePixelRatio
  const actual = entry.devicePixelContentBoxSize[0]?.inlineSize ?? 0
  // DevTools' device mode reports CSS pixels here
  return Math.abs(actual - expected) > 1 ? Math.round(expected) : actual
}
