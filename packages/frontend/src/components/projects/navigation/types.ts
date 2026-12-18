import { notUndefined } from '@l2beat/shared-pure'
import type { ProjectDetailsSection } from '../sections/types'

export type ProjectNavigationSection = {
  id: string
  title: string
  groupTitle?: string
  subsections?: {
    id: string
    title: string
  }[]
}

export function projectDetailsToNavigationSections(
  sections: ProjectDetailsSection[],
): ProjectNavigationSection[] {
  const navigation: ProjectNavigationSection[] = [
    {
      id: 'summary',
      title: 'Summary',
    },
    ...sections
      .map((section) => {
        if (section.excludeFromNavigation) {
          return undefined
        }

        return {
          id: section.props.id,
          title: section.sideNavTitle ?? section.props.title,
          subsections:
            section.type === 'Group'
              ? section.props.items
                  .map((item) => {
                    if (item.excludeFromNavigation) {
                      return undefined
                    }

                    return {
                      id: item.props.id,
                      title: item.props.title,
                    }
                  })
                  .filter(notUndefined)
              : undefined,
        }
      })
      .filter(notUndefined),
  ]
  if (navigation.length >= 10) {
    // Mark boundaries in document order without changing section numbers.
    const addGroup = (title: string, ids: string[]) => {
      const first = navigation.find((item) => ids.includes(item.id))
      if (first) first.groupTitle = title
    }
    const privacyPage =
      navigation.some((item) => item.id === 'privacy-adversaries') &&
      !navigation.some((item) => item.id === 'risk-analysis')

    addGroup(
      'Overview',
      privacyPage
        ? ['crops', 'detailed-description', 'privacy-adversaries']
        : ['crops', 'detailed-description'],
    )
    addGroup('Metrics', [
      'tvs',
      'interop-flows',
      'activity',
      'onchain-costs',
      'data-posted',
      'liveness',
      'privacy-tvl',
      'privacy-anonymity-set',
      'privacy-approved-list',
      'privacy-flows',
      'privacy-assets-breakdown',
    ])
    addGroup(
      'Risks',
      privacyPage
        ? ['risk-summary', 'exit-window']
        : ['risk-summary', 'risk-analysis', 'privacy-adversaries', 'stage'],
    )
    addGroup('Technology', [
      'trusted-setups',
      'da-layer',
      'state-derivation',
      'state-validation',
      'proof-system',
      'verifiers',
      'program-hashes',
      'operator',
      'sequencing',
      'withdrawals',
      'other-considerations',
    ])
    addGroup('Governance & onchain', [
      'upgrades-and-governance',
      'updates',
      'permissions',
      'contracts',
    ])
  }
  return navigation
}
