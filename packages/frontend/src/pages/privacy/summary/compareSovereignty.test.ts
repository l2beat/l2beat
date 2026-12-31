import type { PartyId, PartyProperty, PartySentiment } from '@l2beat/config'
import { expect } from 'earl'
import type { PartyRosetteValue } from '~/components/parties/partyDetails'
import { compareSovereignty, getPowerRank } from './compareSovereignty'

describe(compareSovereignty.name, () => {
  const all = (sentiment: PartySentiment) => ({
    privacy: sentiment,
    liveness: sentiment,
    safety: sentiment,
  })

  it('moves a project up for each improved power, even if its slice stays red', () => {
    const before = project({ servers: all('bad') })
    const after = project({ servers: { ...all('bad'), privacy: 'good' } })
    expect(sorted({ before, after })).toEqual(['after', 'before'])
  })

  it('puts fewer red slices before fewer red powers', () => {
    const oneSlice = project({ servers: all('bad') })
    const twoSlices = project({
      app: { privacy: 'bad' },
      servers: { privacy: 'bad' },
    })
    expect(sorted({ twoSlices, oneSlice })).toEqual(['oneSlice', 'twoSlices'])
  })

  it('counts red slices before yellow ones', () => {
    const oneRed = project({ app: { privacy: 'good', safety: 'bad' } })
    const manyYellow = project({
      app: { privacy: 'warning', safety: 'warning' },
      servers: all('warning'),
    })
    expect(sorted({ oneRed, manyYellow })).toEqual(['manyYellow', 'oneRed'])
  })

  it('puts unreviewed projects last', () => {
    const red = project({ app: all('bad'), servers: all('bad') })
    const partly = project({ app: { privacy: 'good', safety: 'UnderReview' } })
    const underReview = { ...project({}), isUnderReview: true }
    expect(sorted({ partly, red })).toEqual(['red', 'partly'])
    expect(sorted({ underReview, red })).toEqual(['red', 'underReview'])
  })
})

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

const WORST_FIRST: PartySentiment[] = ['bad', 'warning', 'UnderReview', 'good']

type Powers = Partial<Record<PartyProperty, PartySentiment>>

function project(powers: Partial<Record<PartyId, Powers>>) {
  const parties = Object.entries(powers).map(([id, sentiments]) => ({
    id: id as PartyId,
    name: id,
    value: '',
    href: '',
    sentiment: WORST_FIRST.find((sentiment) =>
      Object.values(sentiments).includes(sentiment),
    ),
    powers: Object.fromEntries(
      Object.entries(sentiments).map(([property, sentiment]) => [
        property,
        { sentiment, text: '' },
      ]),
    ),
  })) satisfies PartyRosetteValue[]
  return { parties, isUnderReview: false }
}

function sorted(projects: Record<string, ReturnType<typeof project>>) {
  return Object.entries(projects)
    .sort(([, a], [, b]) => compareSovereignty(a, b))
    .map(([name]) => name)
}
