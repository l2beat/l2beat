import { expect } from 'earl'
import { getPointAlong, getTravelledShare } from './drawParticles'
import type { ConnectionCurve } from './getConnectionPath'
import type { ParticleFlow } from './useParticleFlows'

// The canvas takes over from SVG while the particles move, so each particle
// has to be where <animateMotion> would have it, or it would jump.
describe(getPointAlong.name, () => {
  // Far more bent than any connection, so speeds along it differ the most
  const curve: ConnectionCurve = {
    src: { x: 0, y: 0 },
    ctrl: { x: 500, y: 40 },
    dst: { x: 560, y: 300 },
  }

  // Within a tenth of a pixel, which no one can see
  it('starts and ends where the curve does', () => {
    const start = getPointAlong(curve, 0)
    const end = getPointAlong(curve, 1)
    expect(start).toEqual(curve.src)
    expect(end.x).toBeCloseTo(curve.dst.x, 0.1)
    expect(end.y).toBeCloseTo(curve.dst.y, 0.1)
  })

  // Splits the curve in equal shares and compares the distances between them
  it('moves at a constant speed', () => {
    const SHARES = 50
    const distances = Array.from({ length: SHARES }, (_, i) => {
      const a = getPointAlong(curve, i / SHARES)
      const b = getPointAlong(curve, (i + 1) / SHARES)
      return Math.hypot(b.x - a.x, b.y - a.y)
    })
    const mean = distances.reduce((sum, d) => sum + d, 0) / SHARES
    for (const distance of distances) {
      expect(distance).toBeCloseTo(mean, mean / 100)
    }
  })
})

// Follows one particle through the times at which <animateMotion> changes what
// it does: it waits for its turn, travels, parks at the end, and starts over.
describe(getTravelledShare.name, () => {
  const flow = { cycleDuration: 8, travelShare: 0.5 } as ParticleFlow
  const cases = [
    { time: 0, share: 0, when: 'before its turn' },
    { time: 2, share: 0, when: 'as it leaves' },
    { time: 4, share: 0.5, when: 'halfway there' },
    { time: 6, share: 1, when: 'as it arrives' },
    { time: 9, share: 1, when: 'parked at the end' },
    { time: 12, share: 0.5, when: 'halfway in the next cycle' },
  ]
  for (const { time, share, when } of cases) {
    it(`is ${share} ${when}`, () => {
      expect(getTravelledShare(flow, 2, time)).toEqual(share)
    })
  }
})
