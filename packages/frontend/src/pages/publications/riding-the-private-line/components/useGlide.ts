import { useLayoutEffect, useRef, useState } from 'react'
import { type MapFrame, mixFrames } from '../trips/mixFrames'

const DURATION = 240

export interface Glide {
  from: MapFrame
  to: MapFrame
  /** From 0 to 1, eased. */
  progress: number
}

/**
 * Glides from the last map to the next, so a reader can follow a stop from
 * one trip to the other. A change of width alone does not glide. Drawn frame
 * by frame since Safari cannot transition the ends of an SVG line.
 */
export function useGlide(to: MapFrame): { frame: MapFrame; glide?: Glide } {
  const [step, setStep] = useState<{ from: MapFrame; progress: number }>()
  const frame = step ? mixFrames(step.from, to, step.progress) : to
  const drawn = useRef(frame)
  const { map } = to
  const lastMap = useRef(map)

  useLayoutEffect(() => {
    if (lastMap.current === map) return
    lastMap.current = map
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(undefined)
      return
    }
    // A glide cut short by another starts from where it got to.
    const from = drawn.current
    const start = performance.now()
    let id = requestAnimationFrame(function tick(now) {
      const time = Math.max(0, now - start) / DURATION
      if (time >= 1) return setStep(undefined)
      setStep({ from, progress: 1 - (1 - time) ** 3 })
      id = requestAnimationFrame(tick)
    })
    setStep({ from, progress: 0 })
    return () => cancelAnimationFrame(id)
  }, [map])

  // After the effect above, which needs the frame before this one.
  useLayoutEffect(() => {
    drawn.current = frame
  })

  return { frame, glide: step && { ...step, to } }
}
