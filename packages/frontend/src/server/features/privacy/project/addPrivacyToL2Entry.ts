import compact from 'lodash/compact'
import type { RiskGroup } from '~/components/projects/sections/RiskSummarySection'
import type { ProjectDetailsSection } from '~/components/projects/sections/types'
import type { ProjectL2Entry } from '~/server/features/layer2s/project/getL2ProjectEntry'
import { mergeRiskGroups } from '~/server/features/projects/mergeRiskGroups'
import {
  insertSectionsBefore,
  withSectionAlias,
} from '~/utils/project/editSections'
import type { PrivacyProjectDetails } from '../getPrivacyProjectDetails'
import { toPrivacyRiskGroups } from '../utils/toPrivacyRiskGroups'
import {
  getPrivacyAdversariesSection,
  getPrivacyAdviceSection,
  getPrivacyAnonymitySetSection,
  getPrivacyApprovedListSection,
  getPrivacyAssetsBreakdownSection,
  getPrivacyDescriptionSection,
  getPrivacyExitWindowSection,
  getPrivacyFlowsSection,
  getPrivacyTrustedSetupsSection,
  linkPrivacySources,
} from './privacySections'

/**
 * The page of a scaling project that is also a privacy protocol: the scaling
 * page, with what only the privacy page has.
 *
 * - Privacy metric sections sit with the scaling metrics before milestones.
 * - Keep the description before the risks and the two assessments together,
 *   followed by the multi-channel privacy exit window.
 * - The page has one description: the scaling one if it has one.
 * - The page has one value section: the privacy page's Value Locked has the
 *   same TVS config, so links to it land on Value Secured.
 * - The privacy page's hand-written risks join the generated risk summary.
 */
export function addPrivacyToL2Entry(
  entry: ProjectL2Entry,
  privacy: PrivacyProjectDetails,
): ProjectL2Entry {
  const hasOwnDescription = entry.sections.some(
    (section) => section.props.id === 'detailed-description',
  )
  const adversaries = getPrivacyAdversariesSection(privacy)
  const privacyMetricSections = compact([
    getPrivacyAnonymitySetSection(privacy),
    getPrivacyApprovedListSection(privacy),
    getPrivacyFlowsSection(privacy),
    getPrivacyAssetsBreakdownSection(privacy),
  ])
  const privacyRiskSections = compact([
    { ...adversaries, props: { ...adversaries.props, title: 'Privacy risks' } },
    getPrivacyAdviceSection(privacy),
    getPrivacyExitWindowSection(privacy, 'Privacy exit window'),
  ])
  const trustedSetupsSection = getPrivacyTrustedSetupsSection(privacy)
  const hasDescription = hasOwnDescription || !!privacy.detailedDescription

  let sections = withSectionAlias(entry.sections, 'tvs', 'privacy-tvl')
  if (privacyMetricSections.length > 0) {
    sections = insertSectionsBefore(
      sections,
      [
        'milestones-and-incidents',
        'detailed-description',
        'risk-summary',
        'risk-analysis',
      ],
      privacyMetricSections,
    )
  }
  if (privacy.riskSummary && privacy.riskSummary.length > 0) {
    sections = withRiskGroups(
      sections,
      toPrivacyRiskGroups(privacy.riskSummary, { hasDescription }),
      entry,
    )
  }
  if (!hasOwnDescription) {
    const description = getPrivacyDescriptionSection(privacy)
    if (description)
      sections = insertSectionsBefore(
        sections,
        ['risk-summary', 'risk-analysis'],
        [description],
      )
  }
  // Put the two assessments together, retaining their original anchor IDs.
  const analysisIndex = sections.findIndex(
    (section) => section.props.id === 'risk-analysis',
  )
  const analysis = sections[analysisIndex]
  if (
    analysis?.type === 'RiskAnalysisSection' ||
    analysis?.type === 'L3RiskAnalysisSection'
  ) {
    const scaling = { ...analysis }
    scaling.props = { ...analysis.props, title: 'Scaling risks' }
    sections.splice(analysisIndex, 1, scaling, ...privacyRiskSections)
  } else {
    sections = [...sections, ...privacyRiskSections]
  }
  if (trustedSetupsSection) {
    sections = insertSectionsBefore(
      sections,
      [
        'da-layer',
        'state-derivation',
        'state-validation',
        'operator',
        'sequencing',
        'withdrawals',
        'other-considerations',
        'upgrades-and-governance',
        'updates',
        'permissions',
        'contracts',
      ],
      [trustedSetupsSection],
    )
  }
  return { ...entry, sections: linkPrivacySources(sections, privacy) }
}

function withRiskGroups(
  sections: ProjectDetailsSection[],
  groups: Omit<RiskGroup, 'start'>[],
  entry: ProjectL2Entry,
): ProjectDetailsSection[] {
  if (sections.some((section) => section.type === 'RiskSummarySection')) {
    return sections.map((section) =>
      section.type === 'RiskSummarySection'
        ? {
            ...section,
            props: {
              ...section.props,
              riskGroups: mergeRiskGroups(section.props.riskGroups, groups),
            },
          }
        : section,
    )
  }
  // The scaling page has a risk summary only when it has risks of its own.
  return insertSectionsBefore(
    sections,
    ['risk-analysis'],
    [
      {
        type: 'RiskSummarySection',
        props: {
          id: 'risk-summary',
          title: 'Risk summary',
          riskGroups: mergeRiskGroups([], groups),
          warning: undefined,
          redWarning: undefined,
          verificationWarnings: {
            programHashes: undefined,
            programHashesDescription: undefined,
          },
          unverifiedContracts: [],
          isUnderReview: !!entry.underReviewStatus,
        },
      },
    ],
  )
}
