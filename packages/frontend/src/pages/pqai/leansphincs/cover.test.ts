import { expect } from 'earl'
import { coverBits, coverLifetime, instanceBits, PROVED_LIMITS } from './cover'

describe('cover attack', () => {
  it('gives the exact single-instance odds for 17x10 FORS', () => {
    expect(instanceBits(1)).toBeCloseTo(170, 1e-9)
    expect(instanceBits(2)).toBeCloseTo(153.01, 0.01)
    expect(instanceBits(4)).toBeCloseTo(136.04, 0.01)
  })

  it('stays above 159 bits at both proved signature limits', () => {
    expect(coverBits(PROVED_LIMITS.standard, 'standard')).toBeCloseTo(
      161.24,
      0.01,
    )
    expect(coverBits(PROVED_LIMITS.automated, 'automated')).toBeCloseTo(
      159.35,
      0.01,
    )
  })

  it('needs 17 trees to clear both proved limits at 159 bits', () => {
    expect(coverLifetime('standard', 17)).toBeGreaterThan(
      PROVED_LIMITS.standard,
    )
    expect(coverLifetime('standard', 16)).toBeLessThan(PROVED_LIMITS.standard)
    expect(coverLifetime('automated', 17)).toBeGreaterThan(
      PROVED_LIMITS.automated,
    )
    expect(coverLifetime('automated', 16)).toBeLessThan(PROVED_LIMITS.automated)
  })
})
