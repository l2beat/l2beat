import compact from 'lodash/compact'
import type { RiskGroup } from '~/components/projects/sections/RiskSummarySection'
import type { ProjectDetailsSection } from '~/components/projects/sections/types'
import { PRIVACY_COLUMN_SECTION_IDS } from '~/pages/privacy/privacySummaryColumns'
import { describeWalkawayTest } from '~/pages/privacy/privacyWalkawayTest'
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

// The ids of the L2 page's sections, by what they are about.
const AFTER_VALIDATION = [
  'upgrades-and-governance',
  'updates',
  'operator',
  'sequencing',
  'withdrawals',
  'other-considerations',
  'permissions',
  'contracts',
]
const TECHNOLOGY = [
  'da-layer',
  'state-derivation',
  'state-validation',
  ...AFTER_VALIDATION,
]
const RISKS = ['risk-summary', 'risk-analysis', 'stage']
const METRICS = [
  'tvs',
  'interop-flows',
  'activity',
  'onchain-costs',
  'data-posted',
  'liveness',
]

/**
 * The page of a scaling project that is also a privacy protocol: the scaling
 * page, with what only the privacy page has.
 *
 * - It opens like a privacy page: what the protocol is and what it hides,
 *   before the charts.
 * - The rest follows the scaling page. Privacy metrics end the metrics, the
 *   exit window ends the risks, and the trusted setup follows the state
 *   validation that rests on it, unless that section names it with the prover.
 * - The page has one description: the scaling one if it has one.
 * - The page has one value section: the privacy page's Value Locked has the
 *   same TVS config, so links to it land on Value Secured.
 * - The privacy page's hand-written risks join the generated risk summary.
 */
export function addPrivacyToL2Entry(
  entry: ProjectL2Entry,
  privacy: PrivacyProjectDetails,
): ProjectL2Entry {
  const description =
    entry.sections.find(
      (section) => section.props.id === 'detailed-description',
    ) ?? getPrivacyDescriptionSection(privacy)

  let sections = withSectionAlias(
    entry.sections.filter((section) => section !== description),
    'tvs',
    'privacy-tvl',
  )
  if (privacy.riskSummary && privacy.riskSummary.length > 0) {
    sections = withRiskGroups(
      sections,
      toPrivacyRiskGroups(privacy.riskSummary, {
        hasDescription: !!description,
      }),
      entry,
    )
  }
  sections = insertSectionsBefore(
    sections,
    [...METRICS, 'milestones-and-incidents', ...RISKS, ...TECHNOLOGY],
    compact([
      description,
      getPrivacyAdversariesSection(privacy),
      getPrivacyAdviceSection(privacy),
    ]),
  )
  sections = insertSectionsBefore(
    sections,
    ['milestones-and-incidents', ...RISKS, ...TECHNOLOGY],
    compact([
      getPrivacyAnonymitySetSection(privacy),
      getPrivacyApprovedListSection(privacy),
      getPrivacyFlowsSection(privacy),
      getPrivacyAssetsBreakdownSection(privacy),
    ]),
  )
  const exitWindow = getPrivacyExitWindowSection(privacy)
  sections = insertSectionsBefore(sections, TECHNOLOGY, [
    {
      ...exitWindow,
      props: {
        ...exitWindow.props,
        // The privacy page has it in its summary, which this page lacks.
        walkawayTest: describeWalkawayTest(privacy.exitWindow.walkawayTest),
      },
    },
  ])
  if (listsTrustedSetups(sections, privacy)) {
    sections = withSectionAlias(
      sections,
      'state-validation',
      PRIVACY_COLUMN_SECTION_IDS.trustedSetup,
    )
  } else {
    sections = insertSectionsBefore(
      sections,
      AFTER_VALIDATION,
      compact([getPrivacyTrustedSetupsSection(privacy)]),
    )
  }
  return { ...entry, sections: linkPrivacySources(sections, privacy) }
}

/** Whether the state validation section names every setup, with its prover. */
function listsTrustedSetups(
  sections: ProjectDetailsSection[],
  privacy: PrivacyProjectDetails,
) {
  const listed = sections.flatMap((section) =>
    section.type === 'StateValidationSection'
      ? (section.props.proverInfos ?? []).flatMap((prover) =>
          Object.values(prover.trustedSetups).flatMap(({ trustedSetups }) =>
            trustedSetups.map((setup) => setup.id),
          ),
        )
      : [],
  )
  return (
    privacy.trustedSetups.length > 0 &&
    privacy.trustedSetups.every((setup) => listed.includes(setup.id))
  )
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
    ['risk-analysis', 'stage', ...TECHNOLOGY],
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
