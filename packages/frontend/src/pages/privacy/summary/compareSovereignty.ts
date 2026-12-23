import type { PartySentiment } from '@l2beat/config'
import type { PrivacySummaryEntry } from '~/server/features/privacy/getPrivacySummaryEntries'

type RankedProject = Pick<PrivacySummaryEntry, 'parties' | 'isUnderReview'>

/**
 * Fewest red powers first, then fewest yellow ones. Counting powers instead of
 * slices moves a project up for each one it improves, even while another keeps
 * the slice red. The archive rating stays out, since it grades a future break
 * of cryptography. Projects with an unreviewed power go last.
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
  const ratings = parties.flatMap(({ id, powers }) => [
    ...(id === 'codebreaker' ? [] : [powers.privacy?.sentiment]),
    powers.liveness?.sentiment,
    powers.safety?.sentiment,
  ])
  const count = (sentiment: PartySentiment) =>
    ratings.filter((rating) => rating === sentiment).length
  return [
    Number(isUnderReview || count('UnderReview') > 0),
    count('bad'),
    count('warning'),
  ]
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
