import type { ConnectionCurve } from './getConnectionPath'
import type { ParticleFlow } from './useParticleFlows'

export const PARTICLE_OPACITY = 0.8

/** Everything the worker needs to draw a frame, apart from the time. */
export interface ParticleScene {
  flows: ParticleFlow[]
  /** Side of the graph in CSS pixels */
  size: number
  particleRadius: number
}

/**
 * Draws what ParticleLayer shows `time` seconds into the graph's life.
 * It holds no state, so either can take over from the other at any moment.
 */
export function drawParticles(
  context: OffscreenCanvasRenderingContext2D,
  { flows, size, particleRadius }: ParticleScene,
  time: number,
) {
  const { canvas } = context
  context.setTransform(1, 0, 0, 1, 0, 0)
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.scale(canvas.width / size, canvas.height / size)

  for (const flow of flows) {
    context.fillStyle = flow.color
    context.globalAlpha = PARTICLE_OPACITY * flow.opacity
    // Dimmed particles would add up to a bright line where they overlap, so
    // they are filled as one shape. SVG dims the whole flow at once instead.
    const isDimmed = flow.opacity < 1
    context.beginPath()
    for (const begin of flow.begins) {
      const { x, y } = getPointAlong(
        flow.curve,
        getTravelledShare(flow, begin, time),
      )
      if (!isDimmed) context.beginPath()
      context.moveTo(flow.x + x + particleRadius, flow.y + y)
      context.arc(flow.x + x, flow.y + y, particleRadius, 0, 2 * Math.PI)
      if (!isDimmed) context.fill()
    }
    if (isDimmed) context.fill()
  }
}

export function getTravelledShare(
  { cycleDuration, travelShare }: ParticleFlow,
  begin: number,
  time: number,
) {
  if (time < begin) return 0
  const cycleShare = ((time - begin) % cycleDuration) / cycleDuration
  return Math.min(cycleShare / travelShare, 1)
}

/** The point `share` of the way along the curve by length, as SVG moves. */
export function getPointAlong(curve: ConnectionCurve, share: number): Point {
  const parameters = getEvenParameters(curve)
  const step = Math.floor(share * STEPS)
  const from = parameters[step] ?? 1
  const to = parameters[step + 1] ?? 1
  return getBezierPoint(curve, from + (to - from) * (share * STEPS - step))
}

type Point = ConnectionCurve['src']

const STEPS = 64
const evenParameters = new WeakMap<ConnectionCurve, number[]>()

/**
 * The curve's parameter at equal distances along it, kept for as long as the
 * curve is. Equal steps of the parameter alone are longer at one end.
 */
function getEvenParameters(curve: ConnectionCurve): number[] {
  const known = evenParameters.get(curve)
  if (known) return known

  let length = 0
  for (let i = 0; i < STEPS; i++) {
    length += getSpeed(curve, (i + 0.5) / STEPS) / STEPS
  }

  const distance = length / STEPS
  const parameters = [0]
  let t = 0
  for (let i = 0; i < STEPS; i++) {
    const halfway = t + distance / 2 / getSpeed(curve, t)
    t += distance / getSpeed(curve, halfway)
    parameters.push(t)
  }
  evenParameters.set(curve, parameters)
  return parameters
}

/** Length of curve covered per unit of its parameter */
function getSpeed({ src, ctrl, dst }: ConnectionCurve, t: number) {
  const x = (1 - t) * (ctrl.x - src.x) + t * (dst.x - ctrl.x)
  const y = (1 - t) * (ctrl.y - src.y) + t * (dst.y - ctrl.y)
  return 2 * Math.hypot(x, y)
}

function getBezierPoint({ src, ctrl, dst }: ConnectionCurve, t: number): Point {
  const [a, b, c] = [(1 - t) ** 2, 2 * t * (1 - t), t ** 2]
  return {
    x: a * src.x + b * ctrl.x + c * dst.x,
    y: a * src.y + b * ctrl.y + c * dst.y,
  }
}
