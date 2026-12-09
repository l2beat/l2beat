import { expect } from 'earl'
import {
  coverBits,
  coverLifetime,
  instanceBits,
  PROVED_LIFETIME,
} from './cover'
import { SIGNATURE_LIMIT } from './crypto/constants'

describe('cover attack', () => {
  it('gives the instance odds of the design note', () => {
    expect(instanceBits(1)).toBeCloseTo(240, 1e-9)
    expect(instanceBits(16)).toBeCloseTo(144.25, 0.01)
  })

  it('puts the proved lifetime at 98.2% of the cover attack', () => {
    expect(PROVED_LIFETIME / coverLifetime()).toBeCloseTo(0.982, 0.001)
  })

  it('leaves 129.8 bits at the signature limit', () => {
    expect(coverBits(SIGNATURE_LIMIT)).toBeCloseTo(129.81, 0.01)
  })

  it('needs 24 trees for a lifetime of 2^30', () => {
    expect(coverLifetime(24)).toBeGreaterThan(SIGNATURE_LIMIT)
    expect(coverLifetime(23)).toBeLessThan(SIGNATURE_LIMIT)
  })
})
