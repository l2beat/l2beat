import type { ProjectParties } from '@l2beat/config'
import { getPartyRosetteValues } from '~/components/parties/partyDetails'
import { compareSovereignty } from '~/pages/privacy/summary/compareSovereignty'
import { ps } from '~/server/projects'
import {
  firstSentence,
  type LinkListSection,
  type MarkdownLink,
  withFacts,
} from '../listPageMarkdown'
import { withSentiment } from '../markdown'

export async function getPrivacyListSections(): Promise<LinkListSection[]> {
  const projects = await ps.getProjects({
    select: ['privacyInfo', 'parties'],
    optional: ['display', 'archivedAt'],
  })
  // The order of the table on the summary page, except for ties.
  projects.sort((a, b) =>
    compareSovereignty(toRanked(a.parties), toRanked(b.parties)),
  )
  const active = projects.filter((p) => !p.archivedAt)
  // /privacy/archived has no markdown version, so they stay findable here.
  const archived = projects.filter((p) => p.archivedAt)
  return [
    {
      heading: 'Privacy protocols (/privacy/projects/{slug})',
      links: active.map(privacyLink),
    },
    ...(archived.length > 0
      ? [
          {
            heading: 'Archived privacy protocols (/privacy/projects/{slug})',
            links: archived.map(privacyLink),
          },
        ]
      : []),
  ]
}

function toRanked(parties: ProjectParties) {
  return { parties: getPartyRosetteValues(parties), isUnderReview: false }
}

function privacyLink(project: {
  name: string
  slug: string
  privacyInfo: {
    category: { label: string }
  }
  parties: ProjectParties
  display?: { description: string }
}): MarkdownLink {
  return {
    name: project.name,
    path: `/privacy/projects/${project.slug}`,
    description: withFacts(firstSentence(project.display?.description ?? ''), [
      project.privacyInfo.category.label,
      ...project.parties.slices.map(
        (s) => `${s.label}: ${withSentiment(s.value, s.sentiment)}`,
      ),
    ]),
  }
}
