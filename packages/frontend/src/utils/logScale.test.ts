import { expect } from 'earl'
import { isOnScale, logPosition, logScaleOf } from './logScale'

describe(logScaleOf.name, () => {
  it('spans whole decades, at least one', () => {
    expect(logScaleOf([0.002, 0.3])).toEqual({ min: -3, max: 0 })
    expect(logScaleOf([0.1])).toEqual({ min: -1, max: 0 })
    expect(logScaleOf([0.2, 0.5])).toEqual({ min: -1, max: 0 })
  })

  it('keeps a fixed floor and ignores what cannot be placed', () => {
    expect(logScaleOf([1e-9, 25, 0, -1], -6)).toEqual({ min: -6, max: 2 })
    expect(logScaleOf([0])).toEqual({ min: -1, max: 0 })
  })
})

describe(logPosition.name, () => {
  it('is rounded, so the server and the browser agree', () => {
    const position = logPosition({ min: -6, max: 1 }, 0.0000047)
    expect(position).toEqual(Math.round(position * 1e6) / 1e6)
    expect(logPosition({ min: -2, max: 0 }, 0.1)).toEqual(0.5)
  })

  it('places nothing at zero', () => {
    expect(isOnScale({ min: -2, max: 0 }, 0)).toEqual(false)
  })
})
