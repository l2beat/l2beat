import type { ProjectZkCatalogInfo } from '@l2beat/config'
import { pluralize } from '@l2beat/shared-pure'
import groupBy from 'lodash/groupBy'
import mapValues from 'lodash/mapValues'
import uniq from 'lodash/uniq'
import uniqBy from 'lodash/uniqBy'
import { ps } from '~/server/projects'
import { getProjectPath } from '~/utils/project/getProjectPath'
import {
  firstSentence,
  type LinkListSection,
  type MarkdownLink,
  withFacts,
} from '../listPageMarkdown'
import { formatVerifierCounts } from '../zkSectionBodies'

export async function getZkListSections(): Promise<LinkListSection[]> {
  const projects = await ps.getProjects({
    select: ['zkCatalogInfo'],
    optional: ['display', 'archivedAt'],
  })
  const active = projects.filter((p) => !p.archivedAt)
  // Kept for historical reasons: no other markdown index lists them.
  const archived = projects.filter((p) => p.archivedAt)
  return [
    {
      heading: 'Proving systems (/projects/{slug})',
      description: getWarnings(active.map((p) => p.zkCatalogInfo)),
      links: active.map(zkLink),
    },
    ...(archived.length > 0
      ? [
          {
            heading: 'Archived proving systems (/projects/{slug})',
            links: archived.map(zkLink),
          },
        ]
      : []),
  ]
}

function zkLink(project: {
  name: string
  slug: string
  zkCatalogInfo: ProjectZkCatalogInfo
  display?: { description: string }
}): MarkdownLink {
  const info = project.zkCatalogInfo
  return {
    name: project.name,
    path: getProjectPath(project.slug),
    description: withFacts(firstSentence(project.display?.description ?? ''), [
      info.creator && `by ${info.creator}`,
      info.quantumResistant && 'quantum resistant',
      warnedTagsFact(info),
      trustedSetupsFact(info.trustedSetups),
      verifiersFact(info.verifierHashes),
    ]),
  }
}

/** The callouts the HTML page shows above its table, e.g. on BN254. */
function getWarnings(infos: ProjectZkCatalogInfo[]) {
  const warnings = infos.flatMap(getWarnedTags).map((tag) => tag.warning)
  return uniq(warnings).join('\n\n')
}

function warnedTagsFact(info: ProjectZkCatalogInfo) {
  const names = uniq(getWarnedTags(info).map((tag) => tag.name))
  return names.length > 0 && `uses ${names.join(' / ')} (see warning)`
}

function getWarnedTags({ techStack }: ProjectZkCatalogInfo) {
  const { zkVM = [], snark = [], finalWrap = [] } = techStack
  return [...zkVM, ...snark, ...finalWrap].filter((tag) => tag.warning)
}

function trustedSetupsFact(
  setups: ProjectZkCatalogInfo['trustedSetups'],
): string {
  const unique = uniqBy(setups, (setup) => setup.id)
  if (unique.length === 0) return 'no trusted setup'
  return `trusted setups: ${unique.map((s) => `${s.name} (${s.risk})`).join(' / ')}`
}

/** Slashes inside the breakdown: facts are separated by commas. */
function verifiersFact(verifiers: ProjectZkCatalogInfo['verifierHashes']) {
  const total = `${verifiers.length} onchain ${pluralize(verifiers.length, 'verifier')}`
  if (verifiers.length === 0) return total
  const byStatus = mapValues(
    groupBy(verifiers, (v) => v.verificationStatus),
    (group) => ({ count: group.length }),
  )
  return `${total} (${formatVerifierCounts(byStatus, ' / ')})`
}
