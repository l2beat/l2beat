import type { PartySentiment } from '@l2beat/config'
import type { PrivacySummaryEntry } from '~/server/features/privacy/getPrivacySummaryEntries'

type RankedProject = Pick<PrivacySummaryEntry, 'parties' | 'isUnderReview'>

/**
 * Follows the picture: fewest red slices first, then fewest yellow ones. The
 * powers behind the slices break ties, which moves a project up for each one it
 * improves. Projects with an unreviewed power go last.
 */
export function compareSovereignty(a: RankedProject, b: RankedProject): number {
  const left = ranking(a)
  const right = ranking(b)
  for (const [index, value] of left.entries()) {
    const difference = value - (right[index] ?? 0)
    if (difference !== 0) return difference
  }
  return 0
}

function ranking({ parties, isUnderReview }: RankedProject) {
  const slices = parties.map((party) => party.sentiment)
  const powers = parties.flatMap((party) =>
    Object.values(party.powers).map((power) => power.sentiment),
  )
  return [
    Number(isUnderReview || powers.includes('UnderReview')),
    count(slices, 'bad'),
    count(slices, 'warning'),
    count(powers, 'bad'),
    count(powers, 'warning'),
  ]
}

function count(
  sentiments: (PartySentiment | undefined)[],
  sentiment: PartySentiment,
) {
  return sentiments.filter((other) => other === sentiment).length
}

/** Unknown and inapplicable powers stay last in either sort direction. */
export function getPowerRank(sentiment: PartySentiment | undefined) {
  switch (sentiment) {
    case 'good':
      return 0
    case 'warning':
      return 1
    case 'bad':
      return 2
    default:
      return undefined
  }
}
