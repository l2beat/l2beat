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
    addGroup('Metrics', [
      'tvs',
      'activity',
      'privacy-tvl',
      'privacy-anonymity-set',
      'privacy-flows',
    ])
    const privacyPage =
      navigation.some((item) => item.id === 'privacy-adversaries') &&
      !navigation.some((item) => item.id === 'risk-analysis')
    if (privacyPage)
      addGroup('Overview', [
        'crops',
        'detailed-description',
        'privacy-adversaries',
      ])
    addGroup(
      'Risks',
      privacyPage
        ? ['risk-summary', 'exit-window', 'upgrades-and-governance']
        : ['detailed-description', 'risk-summary', 'risk-analysis'],
    )
    addGroup('Technology', [
      'da-layer',
      'state-derivation',
      'state-validation',
      'proof-system',
      'trusted-setups',
      'verifiers',
    ])
    addGroup('Onchain details', ['permissions', 'contracts'])
  }
  return navigation
}
