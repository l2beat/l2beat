import type { PartySource, ProjectParties } from '@l2beat/config'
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
 * Turns contract and section sources into url sources pointing at anchors on
 * this page. Section sources are dropped when the page does not render that
 * section, so that no link is dead. A url source gets the day it was last
 * checked after its title.
 */
export function resolvePartySources(
  parties: ProjectParties,
  sections: ProjectDetailsSection[],
): ProjectParties {
  const titles = new Map(sections.map((s) => [s.props.id, s.props.title]))
  const resolve = (
    source: PartySource,
  ): Extract<PartySource, { url: string }>[] => {
    if ('url' in source) {
      const { title, url, checked } = source
      return [{ url, title: checked ? `${title} (checked ${checked})` : title }]
    }
    if ('contract' in source) {
      const { contract, title = contract } = source
      return [{ title, url: `#${contract}` }]
    }
    if (source.section === 'reference-app') {
      return [
        {
          title: source.title ?? REFERENCE_APP.title,
          url: `#${REFERENCE_APP.detailsId}`,
        },
      ]
    }
    const id = SOURCE_SECTION_ID[source.section]
    const sectionTitle = titles.get(id)
    if (sectionTitle === undefined) return []
    return [{ title: source.title ?? sectionTitle, url: `#${id}` }]
  }
  return {
    scope: parties.scope,
    slices: parties.slices.map((slice) => ({
      ...slice,
      cells: slice.cells.map((cell) => ({
        ...cell,
        sources: cell.sources?.flatMap(resolve),
      })),
    })),
  }
}
