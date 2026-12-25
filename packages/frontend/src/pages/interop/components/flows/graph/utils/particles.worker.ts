import { drawParticles, type ParticleScene } from './drawParticles'

/** The main thread sends only what changed, so most messages set one field. */
export interface ParticleMessage {
  canvas?: OffscreenCanvas
  /** Side of the canvas in physical pixels */
  pixels?: number
  scene?: ParticleScene
  clock?: ParticleClock
  /** Asks for a reply with the next frame, to see that the worker still draws */
  isAsking?: boolean
}

export interface ParticleClock {
  /** The graph's time in seconds, at `readAt` */
  time: number
  /** In milliseconds since the epoch, as workers have a time origin of their own */
  readAt: number
  paused: boolean
}

let context: OffscreenCanvasRenderingContext2D | null = null
let pixels: number | undefined
let scene: ParticleScene | undefined
let clock: ParticleClock | undefined
let nextFrame = 0
// The first frame is news too
let owesReply = true

self.onmessage = ({ data }: MessageEvent<ParticleMessage>) => {
  if (data.isAsking) {
    owesReply = true
    return
  }
  if (data.canvas) context = data.canvas.getContext('2d')
  pixels = data.pixels ?? pixels
  scene = data.scene ?? scene
  clock = data.clock ?? clock
  cancelAnimationFrame(nextFrame)
  draw()
}

function draw() {
  if (!context) throw new Error('No 2D context')
  if (!pixels || !scene || !clock) return
  const { canvas } = context
  if (canvas.width !== pixels || canvas.height !== pixels) {
    canvas.width = pixels
    canvas.height = pixels
  }
  const elapsed = clock.paused ? 0 : getEpochTime() - clock.readAt
  drawParticles(context, scene, clock.time + elapsed / 1000)
  if (owesReply && !context.isContextLost()) {
    owesReply = false
    self.postMessage('drawn')
  }
  if (!clock.paused) nextFrame = requestAnimationFrame(draw)
}

function getEpochTime() {
  return performance.timeOrigin + performance.now()
}
