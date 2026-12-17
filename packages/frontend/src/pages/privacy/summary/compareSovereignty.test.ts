import type { PartySentiment } from '@l2beat/config'
import { expect } from 'earl'
import { compareSovereignty } from './compareSovereignty'

function project(...colors: PartySentiment[]) {
  return {
    isUnderReview: false,
    parties: colors.map((sentiment) => ({
      sentiment,
      powers: { see: sentiment },
      name: 'Party',
      value: '',
      description: '',
    })),
  }
}

function withTake(take: PartySentiment) {
  const p = project('bad')
  return {
    ...p,
    parties: p.parties.map((party) => ({
      ...party,
      powers: { ...party.powers, take },
    })),
  }
}

describe(compareSovereignty.name, () => {
  it('orders by red slices first and yellow slices second', () => {
    expect(
      compareSovereignty(project('warning', 'warning'), project('bad', 'good')),
    ).toBeLessThan(0)
    expect(
      compareSovereignty(project('bad', 'good'), project('bad', 'warning')),
    ).toBeLessThan(0)
    expect(
      compareSovereignty(
        project('neutral', 'good'),
        project('good', 'neutral'),
      ),
    ).toEqual(0)
  })
  it('breaks slice ties by red powers and then yellow powers', () => {
    expect(
      compareSovereignty(withTake('warning'), withTake('bad')),
    ).toBeLessThan(0)
    expect(
      compareSovereignty(withTake('good'), withTake('warning')),
    ).toBeLessThan(0)
    expect(
      compareSovereignty(withTake('bad'), project('bad', 'warning')),
    ).toBeLessThan(0)
  })
  it('puts incomplete reviews last even when a known power determines the slice', () => {
    const reviewed = project('bad')
    expect(
      compareSovereignty(reviewed, { ...project('good'), isUnderReview: true }),
    ).toBeLessThan(0)
    expect(compareSovereignty(reviewed, withTake('UnderReview'))).toBeLessThan(
      0,
    )
  })
})
