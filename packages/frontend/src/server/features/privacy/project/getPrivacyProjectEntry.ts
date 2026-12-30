import type {
  PrivacyAttribute,
  PrivacyExitWindow,
  PrivacySummaryValue,
  ProjectRedWarning,
} from '@l2beat/config'
import type { ProjectId, UnixTime } from '@l2beat/shared-pure'
import mapValues from 'lodash/mapValues'
import type { ProjectIconListItem } from '~/components/ProjectIconList'
import type { ProjectLink } from '~/components/projects/links/types'
import type { BadgeWithParams } from '~/components/projects/ProjectBadge'
import type { PrivacyFlowsFilterAsset } from '~/components/projects/sections/privacy/PrivacyFlowsFilter'
import type { ProjectDetailsSection } from '~/components/projects/sections/types'
import { PRIVACY_ADVERSARIES_SECTION_ID } from '~/pages/privacy/adversaries/privacyAdversaryUi'
import { ADVICE } from '~/pages/privacy/adviceUi'
import { COMPLIANCE } from '~/pages/privacy/complianceUi'
import { EXIT_WINDOW } from '~/pages/privacy/exitWindowUi'
import { PRIVACY_COLUMN_SECTION_IDS } from '~/pages/privacy/privacySummaryColumns'
import { getReferenceAppLabel } from '~/pages/privacy/referenceAppUi'
import { getGardenCropsSection } from '~/server/features/garden/getGardenCropsSection'
import { ANONYMITY_SET_WINDOW_DAYS } from '~/server/features/privacy/anonymity-set/calculateAnonymitySets'
import type { PrivacyAnonymitySetType } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSeries'
import type { PrivacyAnonymitySetSummary } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSummaries'
import { getUpdatesSection } from '~/server/features/projects/discovery-updates/getUpdatesSection'
import { countRecentDiscoveryUpdates } from '~/server/features/projects/recent-changes/discoveryUpdates'
import { ps } from '~/server/projects'
import type { SsrHelpers } from '~/trpc/server'
import { manifest } from '~/utils/Manifest'
import { getContractsSection } from '~/utils/project/contracts-and-permissions/getContractsSection'
import { getContractUtils } from '~/utils/project/contracts-and-permissions/getContractUtils'
import { getPermissionsSection } from '~/utils/project/contracts-and-permissions/getPermissionsSection'
import { getBadgeWithParams } from '~/utils/project/getBadgeWithParams'
import { getProjectLinks } from '~/utils/project/getProjectLinks'
import { PROJECT_PAGE_METADATA_FIELDS } from '~/utils/project/getProjectUrl'
import { getTrustedSetupsSectionFromTrustedSetups } from '~/utils/project/getTrustedSetupsSection'
import { getVerifiersSection } from '~/utils/project/getVerifiersSection'
import { optionToRange } from '~/utils/range/range'
import {
  EMPTY_TVS_BREAKDOWN,
  get7dTvsBreakdown,
} from '../../layer2s/tvs/get7dTvsBreakdown'
import { EMPTY_PROJECTS_CHANGE_REPORT } from '../../projects-change-report/getProjectsChangeReport'
import type { PrivacyProjectDetails } from '../getPrivacyProjectDetails'
import type { PrivacyAsset, PrivacyRelayerStat } from '../types'
import {
  getPrivacyReferenceApp,
  type PrivacyReferenceApp,
} from '../utils/getPrivacyReferenceApp'
import {
  getPrivacyTrustedSetup,
  type PrivacyTrustedSetupSummary,
  toTrustedSetupSummaryValue,
} from '../utils/getPrivacyTrustedSetup'
import { renderPrivacyRiskSummary } from '../utils/renderPrivacyRiskSummary'
import {
  resolveComplianceSources,
  resolvePrivacySources,
} from '../utils/resolvePrivacySources'

export interface ProjectPrivacyEntry {
  id: ProjectId
  slug: string
  href: string
  name: string
  shortName?: string
  icon: string
  description: string
  badges: BadgeWithParams[]
  projectLinks: ProjectLink[]
  discoveryHref?: string
  discoUi: {
    href: string
    images: {
      desktop: string
      mobile: string
    }
  }
  bucketCount: number
  assetsCount: number
  hasTvl: boolean
  attributes: PrivacyAttribute[]
  trackedOn: ProjectIconListItem[]
  scalingProjects: ProjectIconListItem[]
  exitWindow: PrivacyExitWindow
  trustedSetup: PrivacyTrustedSetupSummary
  reproducibility: PrivacySummaryValue
  referenceApp?: PrivacyReferenceApp
  summary: {
    totalValueLockedUsd: number | undefined
    totalValueLockedChange7d: number | undefined
    deposits: {
      total: number
      last7d: number
      change7d: number
      last30d: number
    }
    anonymitySet?: PrivacyAnonymitySetSummary
    anonymitySetType?: PrivacyAnonymitySetType
    relayerStat?: PrivacyRelayerStat
  }
  archivedAt?: UnixTime
  isUnderReview: boolean
  recentUpdatesCount: number
  warnings: {
    yellow?: string
    red?: ProjectRedWarning
    emergency?: string
  }
  sections: ProjectDetailsSection[]
}

export async function getPrivacyProjectEntry(
  details: PrivacyProjectDetails,
  helpers: SsrHelpers,
): Promise<ProjectPrivacyEntry> {
  const defaultChartRange = optionToRange('1y')
  const [contractUtils, allProjects, tvs] = await Promise.all([
    getContractUtils(),
    ps.getProjects({
      optional: ['display', ...PROJECT_PAGE_METADATA_FIELDS],
    }),
    get7dTvsBreakdown({ type: 'all' }),
  ])

  const permissionsSection = getPermissionsSection(
    {
      id: details.id,
      permissions: details.permissions,
      isUnderReview: !!details.statuses.reviewStatus,
    },
    contractUtils,
    EMPTY_PROJECTS_CHANGE_REPORT,
  )

  const contractsSection = getContractsSection(
    {
      id: details.id,
      slug: details.slug,
      contracts: details.contracts,
      isVerified: true,
      isUnderReview: !!details.statuses.reviewStatus,
      auditCoverage: details.auditCoverage,
    },
    contractUtils,
    EMPTY_PROJECTS_CHANGE_REPORT,
    [],
    [],
    EMPTY_TVS_BREAKDOWN,
  )

  const discoUi = {
    href: `https://disco.ethbeat.org/ui/p/${details.id}`,
    images: {
      desktop: manifest.getUrl('/images/disco-ui-desktop.png'),
      mobile: manifest.getUrl('/images/disco-ui-mobile.png'),
    },
  }
  const icon = manifest.getUrl(`/icons/${details.slug}.png`)
  const referenceApp =
    details.referenceApp && getPrivacyReferenceApp(details.referenceApp, icon)
  const hasTrackedAssets = details.assets.length > 0
  const discoveryHref =
    contractsSection || permissionsSection ? discoUi.href : undefined
  const discoveryUpdates = details.discoveryUpdates ?? []

  const sections: ProjectDetailsSection[] = []

  const gardenCropsSection = await getGardenCropsSection(
    details,
    details.ossification,
  )
  if (gardenCropsSection) {
    sections.push(gardenCropsSection)
  }

  if (details.detailedDescription) {
    sections.push({
      type: 'DetailedDescriptionSection',
      props: {
        id: 'detailed-description',
        title: 'Protocol description',
        description: undefined,
        detailedDescription: details.detailedDescription,
      },
    })
  }

  // Filled in once every other section exists, so that its source links can
  // point only at sections this page renders.
  const adversariesSectionIndex = sections.length

  const chartProject = {
    id: details.id,
    name: details.name,
    shortName: details.shortName,
    iconUrl: icon,
  }

  if (details.hasTvl) {
    sections.push({
      type: 'TvsValueSection',
      props: {
        id: 'privacy-tvl',
        title: 'Value locked',
        defaultRange: defaultChartRange,
        rangeControls: 'privacy',
        project: chartProject,
        milestones: details.milestones,
      },
    })
  }

  if (details.anonymitySetType !== undefined) {
    sections.push({
      type: 'PrivacyAnonymitySetSection',
      props: {
        id: 'privacy-anonymity-set',
        title: 'Anonymity sets',
        defaultRange: defaultChartRange,
        project: chartProject,
        milestones: details.milestones,
        anonymitySetType: details.anonymitySetType,
        ...(details.ellipticCurveBreakNote !== undefined && {
          ellipticCurveBreakNote: details.ellipticCurveBreakNote,
        }),
      },
    })
  }

  if (details.approvedListExtractor !== undefined) {
    sections.push({
      type: 'PrivacyApprovedListSection',
      props: {
        id: 'privacy-approved-list',
        title: 'Approved list',
        extractor: details.approvedListExtractor,
        defaultRange: defaultChartRange,
        project: chartProject,
        milestones: details.milestones,
      },
    })
  }

  if (hasTrackedAssets) {
    sections.push({
      type: 'PrivacyFlowsSection',
      props: {
        id: 'privacy-flows',
        title: 'Flows',
        defaultRange: defaultChartRange,
        project: chartProject,
        milestones: details.milestones,
        assets: getPrivacyFlowsFilterAssets(details.assets),
      },
    })

    sections.push({
      type: 'PrivacyAssetsBreakdownSection',
      props: {
        id: 'privacy-assets-breakdown',
        title: 'Assets breakdown',
        assets: details.assets,
        showTvl: details.hasTvl,
      },
    })
  }

  if (details.milestones.length > 0) {
    sections.push({
      type: 'MilestonesAndIncidentsSection',
      props: {
        id: 'milestones-and-incidents',
        title: 'Milestones & incidents',
        milestones: details.milestones,
      },
    })
  }

  if (details.riskSummary && details.riskSummary.length > 0) {
    sections.push({
      type: 'MarkdownSection',
      sideNavTitle: 'Risk summary',
      props: {
        id: 'risk-summary',
        title: 'Risk summary',
        content: renderPrivacyRiskSummary(details.riskSummary),
        mdClassName:
          '[&_.mdc-h2]:mb-0 [&_.mdc-h2]:font-bold [&_.mdc-h2]:text-red-300 [&_.mdc-h2]:text-paragraph-15 md:[&_.mdc-h2]:text-paragraph-16 [&_ol]:mb-0 [&_ol]:list-inside [&_ol]:pl-1.5 [&_li]:ml-0',
      },
    })
  }

  sections.push({
    type: 'PrivacyExitWindowSection',
    props: {
      id: PRIVACY_COLUMN_SECTION_IDS.exitWindow,
      title: EXIT_WINDOW.title,
      exitWindow: details.exitWindow,
    },
  })

  if (details.upgradesAndGovernance) {
    sections.push({
      type: 'UpgradesAndGovernanceSection',
      props: {
        id: 'upgrades-and-governance',
        title: 'Upgrades & governance',
        content: details.upgradesAndGovernance.content,
        governanceInfo: details.upgradesAndGovernance.governanceInfo,
      },
    })
  }

  if (details.trustedSetups.length > 0) {
    sections.push({
      type: 'TrustedSetupSection',
      props: {
        id: PRIVACY_COLUMN_SECTION_IDS.trustedSetup,
        title: 'Trusted setup',
        ...getTrustedSetupsSectionFromTrustedSetups(details.trustedSetups),
      },
    })
  }

  if (
    details.zkCatalogInfo?.verifierHashes &&
    details.zkCatalogInfo.verifierHashes.length > 0
  ) {
    const verifiersSection = await getVerifiersSection(
      details.zkCatalogInfo.verifierHashes,
      contractUtils,
      allProjects,
      tvs,
    )

    sections.push({
      type: 'VerifiersSection',
      props: {
        id: 'verifiers',
        title: 'Verifier IDs',
        variant: 'privacy',
        ...verifiersSection,
      },
    })
  }

  const updatesSection = await getUpdatesSection(
    helpers,
    details.id,
    discoveryUpdates,
    details.ossification,
  )
  if (updatesSection) {
    sections.push(updatesSection)
  }

  if (permissionsSection) {
    sections.push({
      type: 'PermissionsSection',
      props: {
        ...permissionsSection,
        id: 'permissions',
        title: 'Permissions',
        discoUi,
      },
    })
  }

  if (contractsSection) {
    sections.push({
      type: 'ContractsSection',
      props: {
        ...contractsSection,
        id: 'contracts',
        title: 'Smart contracts',
        discoUi,
      },
    })
  }

  // Spliced before advice and adversaries, which then push it after them.
  const compliance = details.compliance
  if (compliance) {
    sections.splice(adversariesSectionIndex, 0, {
      type: 'PrivacyComplianceSection',
      props: {
        id: COMPLIANCE.sectionId,
        title: COMPLIANCE.title,
        compliance: resolveComplianceSources(compliance, sections),
        referenceAppLabel: referenceApp && getReferenceAppLabel(referenceApp),
      },
    })
  }

  const advice = details.adversaries.advice
  if (advice) {
    sections.splice(adversariesSectionIndex, 0, {
      type: 'PrivacyAdviceSection',
      props: {
        id: ADVICE.sectionId,
        title: ADVICE.title,
        steps: advice,
        adversaries: details.adversaries.adversaries,
        sentiments: mapValues(
          details.adversaries.cells,
          (cell) => cell.sentiment,
        ),
        waitWindowDays: ANONYMITY_SET_WINDOW_DAYS,
      },
    })
  }

  sections.splice(adversariesSectionIndex, 0, {
    type: 'PrivacyAdversariesSection',
    props: {
      id: PRIVACY_ADVERSARIES_SECTION_ID,
      title: 'Privacy',
      isUnderReview: !!details.statuses.reviewStatus,
      adversaries: resolvePrivacySources(details.adversaries, sections),
      referenceApp,
    },
  })

  return {
    id: details.id,
    slug: details.slug,
    href: `/privacy/projects/${details.slug}`,
    name: details.name,
    shortName: details.shortName,
    icon,
    description: details.display.description,
    badges: details.display.badges.flatMap((badge) => {
      const badgeWithParams = getBadgeWithParams(badge)
      return badgeWithParams ? [badgeWithParams] : []
    }),
    projectLinks: getProjectLinks(details.display.links),
    discoveryHref,
    discoUi,
    bucketCount: details.summary.bucketCount,
    assetsCount: details.assets.length,
    hasTvl: details.hasTvl,
    attributes: details.attributes,
    trackedOn: details.trackedOn,
    scalingProjects: details.scalingProjects,
    exitWindow: details.exitWindow,
    trustedSetup: toTrustedSetupSummaryValue(
      getPrivacyTrustedSetup(details.trustedSetups, details.allProofsRequired),
    ),
    reproducibility: details.reproducibility,
    referenceApp,
    summary: {
      totalValueLockedUsd: details.hasTvl
        ? tvs.projects[details.id]?.breakdown.total
        : undefined,
      totalValueLockedChange7d: details.hasTvl
        ? tvs.projects[details.id]?.change.total
        : undefined,
      deposits: details.summary.deposits,
      anonymitySet: details.summary.anonymitySet,
      anonymitySetType: details.anonymitySetType,
      relayerStat: details.summary.relayerStat,
    },
    archivedAt: details.archivedAt,
    isUnderReview: !!details.statuses.reviewStatus,
    recentUpdatesCount: countRecentDiscoveryUpdates(discoveryUpdates),
    warnings: {
      yellow: details.statuses.yellowWarning,
      red: details.statuses.redWarning,
      emergency: details.statuses.emergencyWarning,
    },
    sections,
  }
}

/** Pools of fixed amounts by amount, smallest first; others as listed. */
function getPrivacyFlowsFilterAssets(
  assets: PrivacyAsset[],
): PrivacyFlowsFilterAsset[] {
  return assets.map((asset) => ({
    symbol: asset.symbol,
    buckets: asset.buckets
      .toSorted((a, b) =>
        a.denomination !== undefined && b.denomination !== undefined
          ? Number(a.denomination) - Number(b.denomination)
          : 0,
      )
      .map(({ id, label }) => ({ id, label })),
  }))
}
