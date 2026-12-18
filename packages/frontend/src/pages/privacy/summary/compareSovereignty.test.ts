import { expect } from 'earl'
import { getPowerRank } from './compareSovereignty'

describe(getPowerRank.name, () => {
  it('compares a single power and leaves unknown or inapplicable powers unranked', () => {
    expect([
      getPowerRank('good'),
      getPowerRank('warning'),
      getPowerRank('bad'),
    ]).toEqual([0, 1, 2])
    expect(getPowerRank('UnderReview')).toEqual(undefined)
    expect(getPowerRank('neutral')).toEqual(undefined)
  })
})
