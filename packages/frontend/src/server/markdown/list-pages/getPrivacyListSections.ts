import type { Project } from '@l2beat/config'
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

type Ranked = Pick<Project<'parties' | 'statuses'>, 'parties' | 'statuses'>

export async function getPrivacyListSections(): Promise<LinkListSection[]> {
  const projects = await ps.getProjects({
    select: ['privacyInfo', 'parties', 'statuses'],
    optional: ['display', 'archivedAt'],
  })
  // One list, in the order that each table of the summary page uses.
  projects.sort((a, b) => compareSovereignty(toRanked(a), toRanked(b)))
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

function toRanked({ parties, statuses }: Ranked) {
  return {
    parties: getPartyRosetteValues(parties),
    isUnderReview: !!statuses.reviewStatus,
  }
}

function privacyLink(
  project: Project<'privacyInfo' | 'parties' | 'statuses', 'display'>,
): MarkdownLink {
  return {
    name: project.name,
    path: `/privacy/projects/${project.slug}`,
    description: withFacts(firstSentence(project.display?.description ?? ''), [
      project.privacyInfo.category.label,
      ...(project.statuses.reviewStatus
        ? ['Under review']
        : project.parties.slices.map(
            (s) => `${s.label}: ${withSentiment(s.value, s.sentiment)}`,
          )),
    ]),
  }
}
