import { expect } from 'earl'
import { coverBits, coverLifetime, instanceBits, PROVED_LIMITS } from './cover'

describe('cover attack', () => {
  it('gives the exact single-instance odds for 16x10 FORS', () => {
    expect(instanceBits(1)).toBeCloseTo(160, 1e-9)
    expect(instanceBits(2)).toBeCloseTo(144.01, 0.01)
    expect(instanceBits(4)).toBeCloseTo(128.03, 0.01)
  })

  it('stays above 143 bits at both proved signature limits', () => {
    expect(coverBits(PROVED_LIMITS.standard, 'standard')).toBeCloseTo(
      144.69,
      0.01,
    )
    expect(coverBits(PROVED_LIMITS.automated, 'automated')).toBeCloseTo(
      143.58,
      0.01,
    )
  })

  it('needs 16 trees to clear both proved limits at 143 bits', () => {
    expect(coverLifetime('standard', 16)).toBeGreaterThan(
      PROVED_LIMITS.standard,
    )
    expect(coverLifetime('standard', 15)).toBeLessThan(PROVED_LIMITS.standard)
    expect(coverLifetime('automated', 16)).toBeGreaterThan(
      PROVED_LIMITS.automated,
    )
    expect(coverLifetime('automated', 15)).toBeLessThan(PROVED_LIMITS.automated)
  })
})
