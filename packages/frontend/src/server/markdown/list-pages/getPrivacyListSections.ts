import type { TableReadyValue } from '@l2beat/config'
import { ps } from '~/server/projects'
import { getProjectPath } from '~/utils/project/getProjectPath'
import {
  firstSentence,
  type LinkListSection,
  type MarkdownLink,
  withFacts,
} from '../listPageMarkdown'
import { withSentiment } from '../markdown'

export async function getPrivacyListSections(): Promise<LinkListSection[]> {
  const projects = await ps.getProjects({
    select: ['privacyInfo'],
    optional: ['display', 'archivedAt'],
  })
  const active = projects.filter((p) => !p.archivedAt)
  // /privacy/archived has no markdown version, so they stay findable here.
  const archived = projects.filter((p) => p.archivedAt)
  return [
    {
      heading: 'Privacy protocols (/projects/{slug})',
      links: active.map(privacyLink),
    },
    ...(archived.length > 0
      ? [
          {
            heading: 'Archived privacy protocols (/projects/{slug})',
            links: archived.map(privacyLink),
          },
        ]
      : []),
  ]
}

function privacyLink(project: {
  name: string
  slug: string
  privacyInfo: {
    category: { label: string }
    exitWindow: Pick<TableReadyValue, 'value' | 'sentiment'>
  }
  display?: { description: string }
}): MarkdownLink {
  return {
    name: project.name,
    path: getProjectPath(project.slug),
    description: withFacts(firstSentence(project.display?.description ?? ''), [
      project.privacyInfo.category.label,
      `exit window: ${withSentiment(project.privacyInfo.exitWindow.value, project.privacyInfo.exitWindow.sentiment)}`,
    ]),
  }
}
