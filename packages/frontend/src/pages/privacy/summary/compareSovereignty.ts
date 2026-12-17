import type { PrivacySummaryEntry } from '~/server/features/privacy/getPrivacySummaryEntries'

type RankedProject = Pick<PrivacySummaryEntry, 'parties' | 'isUnderReview'>

function ranking(project: RankedProject) {
  const slices = project.parties.map((party) => party.sentiment)
  const powers = project.parties.flatMap((party) => Object.values(party.powers))
  return [
    Number(project.isUnderReview || powers.includes('UnderReview')),
    slices.filter((s) => s === 'bad').length,
    slices.filter((s) => s === 'warning').length,
    powers.filter((s) => s === 'bad').length,
    powers.filter((s) => s === 'warning').length,
  ]
}

/** A power can break a tie even when another power keeps the slice red. */
export function compareSovereignty(a: RankedProject, b: RankedProject): number {
  const left = ranking(a)
  const right = ranking(b)
  for (const [index, value] of left.entries()) {
    const difference = value - (right[index] ?? 0)
    if (difference) return difference
  }
  return 0
}
