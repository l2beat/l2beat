import { useEffect, useRef, useState } from 'react'
import { createParticlePainter } from './createParticlePainter'
import type { ParticleFlow } from './useParticleFlows'

/**
 * Moves the graph's particles to a canvas that a worker draws. As SVG they
 * make the browser restyle and lay out the page on every frame.
 *
 * Both draw the same picture for a given time, and the <svg> keeps the time.
 * ParticleLayer therefore shows the particles until the worker has drawn its
 * first frame, and again if the worker fails.
 */
export function useParticleCanvas(
  flows: ParticleFlow[],
  size: number,
  particleRadius: number,
) {
  const svgRef = useRef<SVGSVGElement>(null)
  const canvasHostRef = useRef<HTMLDivElement>(null)
  const painterRef = useRef<ReturnType<typeof createParticlePainter>>(undefined)
  const [isOnCanvas, setIsOnCanvas] = useState(false)

  useEffect(() => {
    if (!svgRef.current || !canvasHostRef.current) return
    const painter = createParticlePainter(
      svgRef.current,
      canvasHostRef.current,
      setIsOnCanvas,
    )
    painterRef.current = painter
    return painter.stop
  }, [])

  useEffect(() => {
    painterRef.current?.setScene({ flows, size, particleRadius })
  }, [flows, size, particleRadius])

  return { svgRef, canvasHostRef, isOnCanvas }
}
