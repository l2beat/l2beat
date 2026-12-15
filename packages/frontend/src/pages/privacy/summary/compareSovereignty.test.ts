import { expect } from 'earl'
import type { RosetteValue } from '~/components/rosette/types'
import { compareSovereignty } from './compareSovereignty'

function project(...colors: RosetteValue['sentiment'][]) {
  return {
    isUnderReview: false,
    hasUnreviewedPower: false,
    parties: colors.map((sentiment) => ({
      sentiment,
      name: 'Party',
      value: '',
      description: '',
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
  it('puts incomplete reviews last even when a known power determines the slice', () => {
    const reviewed = project('bad')
    expect(
      compareSovereignty(reviewed, { ...project('good'), isUnderReview: true }),
    ).toBeLessThan(0)
    expect(
      compareSovereignty(reviewed, {
        ...project('warning'),
        hasUnreviewedPower: true,
      }),
    ).toBeLessThan(0)
  })
})
