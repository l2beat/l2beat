import type { PrivacyExitChannel } from '@l2beat/config'
import { PRIVACY_EXIT_CHANNEL_UI } from '~/pages/privacy/privacySummaryColumns'
import { ps } from '~/server/projects'
import {
  firstSentence,
  type LinkListSection,
  type MarkdownLink,
  withFacts,
} from '../listPageMarkdown'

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

function privacyLink(project: {
  name: string
  slug: string
  privacyInfo: {
    category: { label: string }
    exitWindow: { value: string; channel?: PrivacyExitChannel }
  }
  display?: { description: string }
}): MarkdownLink {
  return {
    name: project.name,
    path: `/privacy/projects/${project.slug}`,
    description: withFacts(firstSentence(project.display?.description ?? ''), [
      project.privacyInfo.category.label,
      // biome-ignore lint/plugin/dotSeparator: Markdown for agents, which is not wrapped by us
      `exit window: ${project.privacyInfo.exitWindow.value}${project.privacyInfo.exitWindow.channel ? ` · ${PRIVACY_EXIT_CHANNEL_UI[project.privacyInfo.exitWindow.channel].label}` : ''}`,
    ]),
  }
}
