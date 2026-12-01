import type {
  PrivacyAttribute,
  PrivacyExitWindow,
  PrivacySummaryValue,
  ProjectRedWarning,
} from '@l2beat/config'
import type { ProjectId, UnixTime } from '@l2beat/shared-pure'
import type { ProjectIconListItem } from '~/components/ProjectIconList'
import type { ProjectLink } from '~/components/projects/links/types'
import type { BadgeWithParams } from '~/components/projects/ProjectBadge'
import type { SectionChain } from '~/components/projects/sections/SectionChainBadge'
import type { ProjectDetailsSection } from '~/components/projects/sections/types'
import { PRIVACY_ADVERSARIES_SECTION_ID } from '~/pages/privacy/adversaries/privacyAdversaryUi'
import { getGardenCropsSection } from '~/server/features/garden/getGardenCropsSection'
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
import type {
  PrivacyChainTab,
  PrivacyChainView,
  PrivacyProjectDetails,
} from '../getPrivacyProjectDetails'
import type { PrivacyRelayerStat } from '../types'
import {
  getPrivacyReferenceApp,
  type PrivacyReferenceApp,
} from '../utils/getPrivacyReferenceApp'
import {
  getPrivacyTrustedSetup,
  type PrivacyTrustedSetupSummary,
  toTrustedSetupSummaryValue,
} from '../utils/getPrivacyTrustedSetup'
import { resolvePrivacySources } from '../utils/resolvePrivacySources'

export interface ProjectPrivacyEntry {
  id: ProjectId
  slug: string
  /** This page: the project's, or the project's on the selected chain. */
  href: string
  name: string
  shortName?: string
  icon: string
  /** Unset on a metrics-only page: it describes the assessed deployment. */
  description?: string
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
  /** Unset on a metrics-only page, which rates nothing. */
  riskProfile?: {
    exitWindow: PrivacyExitWindow
    trustedSetup: PrivacyTrustedSetupSummary
    reproducibility: PrivacySummaryValue
  }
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
    relayerStat?: PrivacyRelayerStat
  }
  /**
   * Set when the project is shown one tracked chain at a time: the stats, the
   * risks and the sections that name the chain are then the selected chain's.
   */
  chainView?: Pick<
    PrivacyChainView,
    'chains' | 'selected' | 'allChainsValueLockedUsd'
  >
  /**
   * Set on the page of a chain whose deployment is not assessed. It shows the
   * metrics tracked there, and points to the page of the assessed deployment.
   */
  metricsOnly?: {
    assessedChain: PrivacyChainTab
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
  // A metrics-only page shows the tracked metrics alone: every other section
  // describes or rates the assessed deployment, not the one on this chain.
  const assessed = !details.metricsOnly

  const gardenCropsSection =
    assessed && (await getGardenCropsSection(details, details.ossification))
  if (gardenCropsSection) {
    sections.push(gardenCropsSection)
  }

  if (assessed && details.detailedDescription) {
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

  // Sections about one chain name it in their header.
  const selected = details.chainView?.selected
  const chain: SectionChain | undefined = selected && {
    id: selected.id,
    name: selected.name,
    iconUrl: selected.iconUrl,
  }

  const chartProject = {
    id: details.id,
    name: details.name,
    shortName: details.shortName,
    iconUrl: icon,
  }

  if (details.hasTvl) {
    const valueSection = {
      id: 'privacy-tvl',
      title: 'Value Locked',
      defaultRange: defaultChartRange,
      project: chartProject,
      milestones: details.milestones,
    } as const
    sections.push(
      chain
        ? {
            type: 'PrivacyValueLockedSection',
            props: { ...valueSection, chain },
          }
        : {
            type: 'TvsValueSection',
            props: { ...valueSection, rangeControls: 'privacy' },
          },
    )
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
        chain,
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
        chain,
      },
    })

    sections.push({
      type: 'PrivacyAssetsBreakdownSection',
      props: {
        id: 'privacy-assets-breakdown',
        title: 'Assets Breakdown',
        assets: details.assets,
        showTvl: details.hasTvl,
        chain,
      },
    })
  }

  if (assessed && details.milestones.length > 0) {
    sections.push({
      type: 'MilestonesAndIncidentsSection',
      props: {
        id: 'milestones-and-incidents',
        title: 'Milestones & Incidents',
        milestones: details.milestones,
      },
    })
  }

  if (assessed && details.riskSummary) {
    sections.push({
      type: 'MarkdownSection',
      sideNavTitle: 'Risk summary',
      props: {
        id: 'risk-summary',
        title: 'Risk summary',
        chain,
        content: details.riskSummary,
        mdClassName:
          '[&_.mdc-h2]:mb-0 [&_.mdc-h2]:font-bold [&_.mdc-h2]:text-red-300 [&_.mdc-h2]:text-paragraph-15 md:[&_.mdc-h2]:text-paragraph-16 [&_ol]:mb-0 [&_ol]:list-inside [&_ol]:pl-1.5 [&_li]:ml-0',
      },
    })
  }

  if (assessed && details.upgradesAndGovernance) {
    sections.push({
      type: 'UpgradesAndGovernanceSection',
      props: {
        id: 'upgrades-and-governance',
        title: 'Upgrades & Governance',
        chain,
        content: details.upgradesAndGovernance.content,
        governanceInfo: details.upgradesAndGovernance.governanceInfo,
      },
    })
  }

  if (assessed && details.trustedSetups.length > 0) {
    sections.push({
      type: 'TrustedSetupSection',
      props: {
        id: 'trusted-setups',
        title: 'Trusted setup',
        ...getTrustedSetupsSectionFromTrustedSetups(details.trustedSetups),
      },
    })
  }

  if (
    assessed &&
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

  const updatesSection =
    assessed &&
    (await getUpdatesSection(
      helpers,
      details.id,
      discoveryUpdates,
      details.ossification,
    ))
  if (updatesSection) {
    sections.push(updatesSection)
  }

  if (assessed && permissionsSection) {
    sections.push({
      type: 'PermissionsSection',
      props: {
        ...permissionsSection,
        id: 'permissions',
        title: 'Permissions',
        chain,
        discoUi,
      },
    })
  }

  if (assessed && contractsSection) {
    sections.push({
      type: 'ContractsSection',
      props: {
        ...contractsSection,
        id: 'contracts',
        title: 'Smart contracts',
        chain,
        discoUi,
      },
    })
  }

  if (assessed) {
    sections.splice(adversariesSectionIndex, 0, {
      type: 'PrivacyAdversariesSection',
      props: {
        id: PRIVACY_ADVERSARIES_SECTION_ID,
        title: 'Privacy',
        chain,
        isUnderReview: !!details.statuses.reviewStatus,
        adversaries: resolvePrivacySources(details.adversaries, sections),
        referenceApp,
      },
    })
  }

  const assessedChain = details.chainView?.chains[0]

  // A chain's value comes from its own history, the project's from its TVS.
  const value = details.chainView
    ? {
        usd: details.chainView.totalValueLockedUsd,
        change7d: details.chainView.totalValueLockedChange7d,
      }
    : {
        usd: tvs.projects[details.id]?.breakdown.total,
        change7d: tvs.projects[details.id]?.change.total,
      }

  return {
    id: details.id,
    slug: details.slug,
    href: details.path,
    name: details.name,
    shortName: details.shortName,
    icon,
    description: assessed ? details.display.description : undefined,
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
    attributes: assessed ? details.attributes : [],
    trackedOn: details.trackedOn,
    scalingProjects: assessed ? details.scalingProjects : [],
    riskProfile: assessed
      ? {
          exitWindow: details.exitWindow,
          trustedSetup: toTrustedSetupSummaryValue(
            getPrivacyTrustedSetup(details.trustedSetups),
          ),
          reproducibility: details.reproducibility,
        }
      : undefined,
    referenceApp: assessed ? referenceApp : undefined,
    summary: {
      totalValueLockedUsd: details.hasTvl ? value.usd : undefined,
      totalValueLockedChange7d: details.hasTvl ? value.change7d : undefined,
      deposits: details.summary.deposits,
      relayerStat: details.summary.relayerStat,
    },
    chainView: details.chainView && {
      chains: details.chainView.chains,
      selected: details.chainView.selected,
      allChainsValueLockedUsd: details.hasTvl
        ? details.chainView.allChainsValueLockedUsd
        : undefined,
    },
    metricsOnly:
      details.metricsOnly && assessedChain ? { assessedChain } : undefined,
    archivedAt: details.archivedAt,
    isUnderReview: !!details.statuses.reviewStatus,
    // The badge links to the updates section, which a metrics-only page leaves out.
    recentUpdatesCount: assessed
      ? countRecentDiscoveryUpdates(discoveryUpdates)
      : 0,
    warnings: {
      yellow: details.statuses.yellowWarning,
      red: details.statuses.redWarning,
      emergency: details.statuses.emergencyWarning,
    },
    sections,
  }
}
