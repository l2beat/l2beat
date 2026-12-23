import type {
  PrivacySource,
  ProjectPrivacyAdversaries,
  ProjectPrivacyCompliance,
} from '@l2beat/config'
import mapValues from 'lodash/mapValues'
import type {
  ProjectDetailsSection,
  SectionId,
} from '~/components/projects/sections/types'

type PrivacySectionSource = Extract<PrivacySource, { section: string }>

/**
 * Config names the sections a source may point at. Mapping them onto
 * SectionId makes a rename on either side fail the typecheck instead of
 * silently dropping every link to that section.
 */
const SOURCE_SECTION_ID: Record<PrivacySectionSource['section'], SectionId> = {
  permissions: 'permissions',
  verifiers: 'verifiers',
  'trusted-setups': 'trusted-setups',
  'upgrades-and-governance': 'upgrades-and-governance',
}

/**
 * Resolves a contract or section source to a url source pointing at an anchor
 * on this page. A section the page does not render resolves to undefined, so
 * that no link is dead. A url source gets the day it was last checked after its
 * title.
 */
function getSourceResolver(sections: ProjectDetailsSection[]) {
  const titles = new Map(sections.map((s) => [s.props.id, s.props.title]))
  return (source: PrivacySource): PrivacySource | undefined => {
    if ('url' in source) {
      const { title, url, checked } = source
      return { url, title: checked ? `${title} (checked ${checked})` : title }
    }
    if ('contract' in source) {
      const { contract, title = contract } = source
      return { title, url: `#${contract}` }
    }
    const id = SOURCE_SECTION_ID[source.section]
    const sectionTitle = titles.get(id)
    if (sectionTitle === undefined) return undefined
    return { title: source.title ?? sectionTitle, url: `#${id}` }
  }
}

/** Resolves the sources of every cell, dropping those that resolve to nothing. */
export function resolvePrivacySources(
  adversaries: ProjectPrivacyAdversaries,
  sections: ProjectDetailsSection[],
): ProjectPrivacyAdversaries {
  const resolve = getSourceResolver(sections)
  return {
    ...adversaries,
    cells: mapValues(adversaries.cells, (cell) => ({
      ...cell,
      sources: cell.sources?.flatMap((source) => resolve(source) ?? []),
    })),
  }
}

/**
 * Resolves the source of every power and of the disclosure. Each has exactly
 * one, so a source that resolves to nothing is kept as it is, which shows no
 * link.
 */
export function resolveComplianceSources(
  compliance: ProjectPrivacyCompliance,
  sections: ProjectDetailsSection[],
): ProjectPrivacyCompliance {
  const resolve = getSourceResolver(sections)
  const withLink = <T extends { source: PrivacySource }>(item: T): T => ({
    ...item,
    source: resolve(item.source) ?? item.source,
  })
  return {
    ...compliance,
    ladders: compliance.ladders.map((ladder) => ({
      ...ladder,
      layers: ladder.layers.map((layer) => ({
        ...layer,
        rungs: layer.rungs.map((rung) => ({
          ...rung,
          powers: rung.powers.map(withLink),
        })),
      })),
    })),
    disclosure: compliance.disclosure && withLink(compliance.disclosure),
  }
}
