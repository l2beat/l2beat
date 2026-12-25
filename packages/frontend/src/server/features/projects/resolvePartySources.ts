import type {
  PartySource,
  ProjectParties,
  ProjectPrivacyCompliance,
} from '@l2beat/config'
import type {
  ProjectDetailsSection,
  SectionId,
} from '~/components/projects/sections/types'
import { REFERENCE_APP } from '~/pages/privacy/referenceAppUi'

type PartySectionSource = Extract<PartySource, { section: string }>

/**
 * Config names the sections a source may point at. Mapping them onto
 * SectionId makes a rename on either side fail the typecheck instead of
 * silently dropping every link to that section.
 */
const SOURCE_SECTION_ID: Record<
  Exclude<PartySectionSource['section'], 'reference-app'>,
  SectionId
> = {
  'privacy-approved-list': 'privacy-approved-list',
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
  return (
    source: PartySource,
  ): Extract<PartySource, { url: string }> | undefined => {
    if ('url' in source) {
      const { title, url, checked } = source
      return { url, title: checked ? `${title} (checked ${checked})` : title }
    }
    if ('contract' in source) {
      const { contract, title = contract } = source
      return { title, url: `#${contract}` }
    }
    if (source.section === 'reference-app') {
      return {
        title: source.title ?? REFERENCE_APP.title,
        url: `#${REFERENCE_APP.detailsId}`,
      }
    }
    const id = SOURCE_SECTION_ID[source.section]
    const sectionTitle = titles.get(id)
    if (sectionTitle === undefined) return undefined
    return { title: source.title ?? sectionTitle, url: `#${id}` }
  }
}

/** Resolves the sources of every cell, dropping those that resolve to nothing. */
export function resolvePartySources(
  parties: ProjectParties,
  sections: ProjectDetailsSection[],
): ProjectParties {
  const resolve = getSourceResolver(sections)
  return {
    scope: parties.scope,
    slices: parties.slices.map((slice) => ({
      ...slice,
      cells: slice.cells.map((cell) => ({
        ...cell,
        sources: cell.sources?.flatMap((source) => resolve(source) ?? []),
      })),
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
  const withLink = <T extends { source: PartySource }>(item: T): T => ({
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
