import type { PrivacySummaryEntry } from '~/server/features/privacy/getPrivacySummaryEntries'

type RankedProject = Pick<
  PrivacySummaryEntry,
  'parties' | 'isUnderReview' | 'hasUnreviewedPower'
>

/** Compare the five visible slices. Incomplete assessments come last. */
export function compareSovereignty(a: RankedProject, b: RankedProject): number {
  const incomplete = (p: RankedProject) =>
    p.isUnderReview || p.hasUnreviewedPower
  const review = Number(incomplete(a)) - Number(incomplete(b))
  if (review) return review
  for (const severity of ['bad', 'warning']) {
    const count = (p: RankedProject) =>
      p.parties.filter((s) => s.sentiment === severity).length
    const difference = count(a) - count(b)
    if (difference) return difference
  }
  return 0
}
