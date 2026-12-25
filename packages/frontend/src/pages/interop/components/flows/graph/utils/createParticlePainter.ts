import { flushSync } from 'react-dom'
import type { ParticleScene } from './drawParticles'
import type { ParticleMessage } from './particles.worker'
import { pauseWhileOffscreen } from './pauseWhileOffscreen'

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
  let isOnCanvas = false

  const listeners = new AbortController()
  const { signal } = listeners
  const pixelObserver = new ResizeObserver(([entry]) => {
    if (entry) post({ pixels: getDevicePixels(entry) })
  })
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
    pixelObserver.disconnect()
    worker?.terminate()
    worker = undefined
    host.replaceChildren()
  }

  function post(message: ParticleMessage) {
    worker?.postMessage(message)
  }

  function syncClock() {
    const isIdle = svg.animationsPaused() || document.hidden
    if (!worker && !hasFailed && !isIdle) start()
    post({
      clock: {
        time: svg.getCurrentTime(),
        readAt: performance.timeOrigin + performance.now(),
        paused: isIdle || (hasDrawn && !isOnCanvas),
      },
    })
  }

  function setIsPrinting(value: boolean) {
    isPrinting = value
    update()
  }

  function update() {
    if (signal.aborted) return
    const isPinched = (visualViewport?.scale ?? 1) > 1
    const next = hasDrawn && !hasFailed && !isPrinting && !isPinched
    if (next === isOnCanvas) return
    isOnCanvas = next
    // Both change in one frame, and before the page prints
    flushSync(() => setIsOnCanvas(next))
    host.style.visibility = next ? '' : 'hidden'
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

/** Width in physical pixels, which rounding makes one more or less at times. */
function getDevicePixels(entry: ResizeObserverEntry) {
  const expected = entry.contentRect.width * devicePixelRatio
  const actual = entry.devicePixelContentBoxSize[0]?.inlineSize ?? 0
  // DevTools' device mode reports CSS pixels here
  return Math.abs(actual - expected) > 1 ? Math.round(expected) : actual
}
