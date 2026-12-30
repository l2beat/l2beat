import { assertUnreachable } from '@l2beat/shared-pure'
import type { ComponentType } from 'react'
import { LazyHydrate } from '~/components/LazyHydrate'
import { ActivitySection } from './sections/ActivitySection'
import { ContractsSection } from './sections/contracts/ContractsSection'
import { CostsSection } from './sections/costs/CostsSection'
import { DaRiskSummarySection } from './sections/DaRiskSummarySection'
import { DetailedDescriptionSection } from './sections/DetailedDescriptionSection'
import { DataPostedSection } from './sections/data-posted/DataPostedSection'
import { DefiTokensSection } from './sections/defi/DefiTokensSection'
import { DefiTvlSection } from './sections/defi/DefiTvlSection'
import { LiquidStakingSection } from './sections/defi/LiquidStakingSection'
import type { LiquidStakingYieldAndExitSectionProps } from './sections/defi/LiquidStakingYieldAndExitSection'
import { ExternalDependenciesSection } from './sections/ExternalDependenciesSection'
import type { EconomicsSectionProps } from './sections/economics/EconomicsSection'
import { GardenCropsSection } from './sections/GardenCropsSection'
import { GrissiniRiskAnalysisSection } from './sections/GrissiniRiskAnalysisSection'
import { GroupSection } from './sections/GroupSection'
import { InteropFlowsSection } from './sections/interop/InteropFlowsSection'
import { InteropTokenProtocolsSection } from './sections/interop/InteropTokenProtocolsSection'
import { InteropTokensSection } from './sections/interop/InteropTokensSection'
import { InteropTokenTransfersSection } from './sections/interop/InteropTokenTransfersSection'
import { InteropTokenVolumeSection } from './sections/interop/InteropTokenVolumeSection'
import { InteropTransfersSection } from './sections/interop/InteropTransfersSection'
import { InteropVolumeSection } from './sections/interop/InteropVolumeSection'
import { InteropTokenOnchainDeploymentsSection } from './sections/interop/onchain-deployments/InteropTokenOnchainDeploymentsSection'
import { L3RiskAnalysisSection } from './sections/L3RiskAnalysisSection'
import { LivenessSection } from './sections/liveness/LivenessSection'
import { MarkdownSection } from './sections/MarkdownSection'
import { MilestonesAndIncidentsSection } from './sections/MilestonesAndIncidentsSection'
import { PermissionsSection } from './sections/permissions/PermissionsSection'
import { PrivacyAdversariesSection } from './sections/privacy/PrivacyAdversariesSection'
import { PrivacyAdviceSection } from './sections/privacy/PrivacyAdviceSection'
import { PrivacyAnonymitySetSection } from './sections/privacy/PrivacyAnonymitySetSection'
import { PrivacyApprovedListSection } from './sections/privacy/PrivacyApprovedListSection'
import { PrivacyAssetsBreakdownSection } from './sections/privacy/PrivacyAssetsBreakdownSection'
import { PrivacyComplianceSection } from './sections/privacy/PrivacyComplianceSection'
import { PrivacyExitWindowSection } from './sections/privacy/PrivacyExitWindowSection'
import { PrivacyFlowsSection } from './sections/privacy/PrivacyFlowsSection'
import { ProgramHashesSection } from './sections/program-hashes/ProgramHashesSection'
import { RiskAnalysisSection } from './sections/RiskAnalysisSection'
import { RiskSummarySection } from './sections/RiskSummarySection'
import { SequencingSection } from './sections/SequencingSection'
import { StageSection } from './sections/StageSection'
import { StateDerivationSection } from './sections/StateDerivationSection'
import { StateValidationSection } from './sections/state-validation/StateValidationSection'
import { TechnologyChoicesSection } from './sections/TechnologyChoicesSection'
import { TrustedSetupSection } from './sections/TrustedSetupsSection'
import { ThroughputSection } from './sections/throughput/ThroughputSection'
import { L2TvsSection } from './sections/tvs/L2TvsSection'
import { TvsValueSection } from './sections/tvs/TvsValueSection'
import { ZkCatalogTvsSection } from './sections/tvs/ZkCatalogTvsSection'
import type { ProjectDetailsSection } from './sections/types'
import { UpdatesSection } from './sections/UpdatesSection'
import { UpgradesAndGovernanceSection } from './sections/UpgradesAndGovernanceSection'
import { VerifiersSection } from './sections/verifiers/VerifiersSection'

interface ProjectDetailsProps {
  nested?: boolean
  parentSection?: string
  items: ProjectDetailsSection[]
  selectedUpdateId?: string
  /**
   * Sections that only one page shows, passed in by that page so their code
   * stays out of every other project page (see e2e/nav-perf).
   */
  pageSections?: PageSections
}

interface PageSections {
  LiquidStakingYieldAndExitSection?: ComponentType<LiquidStakingYieldAndExitSectionProps>
  EconomicsSection?: ComponentType<EconomicsSectionProps>
}

export function ProjectDetails(props: ProjectDetailsProps) {
  return (
    <div>
      {props.items.map((item, index) => (
        <LazyHydrate
          key={item.props.id}
          className="max-md:border-divider max-md:border-b max-md:last:border-none"
          eager={
            props.nested ||
            (item.type === 'UpdatesSection' && !!props.selectedUpdateId)
          }
        >
          {renderSection(props, item, index)}
        </LazyHydrate>
      ))}
    </div>
  )
}

function renderSection(
  props: ProjectDetailsProps,
  item: ProjectDetailsSection,
  index: number,
) {
  const { nested } = props
  const sectionOrder = props.parentSection
    ? `${props.parentSection}.${index + 1}`
    : `${index + 1}`

  switch (item.type) {
    case 'L2TvsSection':
      return (
        <L2TvsSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'ZkCatalogTvsSection':
      return (
        <ZkCatalogTvsSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'ActivitySection':
      return (
        <ActivitySection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'CostsSection':
      return (
        <CostsSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'DataPostedSection':
      return (
        <DataPostedSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'LivenessSection':
      return (
        <LivenessSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'ThroughputSection':
      return (
        <ThroughputSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'DetailedDescriptionSection':
      return (
        <DetailedDescriptionSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'MilestonesAndIncidentsSection':
      return (
        <MilestonesAndIncidentsSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'RiskSummarySection':
      return (
        <RiskSummarySection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'DaRiskSummarySection':
      return (
        <DaRiskSummarySection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'RiskAnalysisSection':
      return (
        <RiskAnalysisSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'L3RiskAnalysisSection':
      return (
        <L3RiskAnalysisSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'StageSection':
      return (
        <StageSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'TechnologyChoicesSection':
      return (
        <TechnologyChoicesSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'StateDerivationSection':
      return (
        <StateDerivationSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'StateValidationSection':
      return (
        <StateValidationSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'ProgramHashesSection':
      return (
        <ProgramHashesSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'InteropVolumeSection':
      return (
        <InteropVolumeSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'InteropFlowsSection':
      return (
        <InteropFlowsSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'InteropTokensSection':
      return (
        <InteropTokensSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'InteropTokenVolumeSection':
      return (
        <InteropTokenVolumeSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'InteropTokenProtocolsSection':
      return (
        <InteropTokenProtocolsSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'InteropTokenOnchainDeploymentsSection':
      return (
        <InteropTokenOnchainDeploymentsSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'InteropTokenTransfersSection':
      return (
        <InteropTokenTransfersSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'InteropTransfersSection':
      return (
        <InteropTransfersSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'TrustedSetupSection':
      return (
        <TrustedSetupSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'VerifiersSection':
      return (
        <VerifiersSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'MarkdownSection':
      return (
        <MarkdownSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'SequencingSection':
      return (
        <SequencingSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'PermissionsSection':
      return (
        <PermissionsSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'ContractsSection':
      return (
        <ContractsSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'Group':
      return (
        <GroupSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'GardenCropsSection':
      return (
        <GardenCropsSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'GrissiniRiskAnalysisSection':
      return (
        <GrissiniRiskAnalysisSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'UpgradesAndGovernanceSection':
      return (
        <UpgradesAndGovernanceSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'UpdatesSection':
      return (
        <UpdatesSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
          selectedUpdateId={props.selectedUpdateId}
        />
      )
    case 'TvsValueSection':
      return (
        <TvsValueSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'DefiTvlSection':
      return (
        <DefiTvlSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'DefiTokensSection':
      return (
        <DefiTokensSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'LiquidStakingSection':
      return (
        <LiquidStakingSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'LiquidStakingYieldAndExitSection': {
      const Section = getPageSection(props, item.type)
      return (
        <Section
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    }
    case 'EconomicsSection': {
      const Section = getPageSection(props, item.type)
      return (
        <Section
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    }
    case 'PrivacyFlowsSection':
      return (
        <PrivacyFlowsSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'PrivacyAnonymitySetSection':
      return (
        <PrivacyAnonymitySetSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'PrivacyApprovedListSection':
      return (
        <PrivacyApprovedListSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'PrivacyAdversariesSection':
      return (
        <PrivacyAdversariesSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'PrivacyAdviceSection':
      return (
        <PrivacyAdviceSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'PrivacyComplianceSection':
      return (
        <PrivacyComplianceSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'PrivacyExitWindowSection':
      return (
        <PrivacyExitWindowSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'PrivacyAssetsBreakdownSection':
      return (
        <PrivacyAssetsBreakdownSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    case 'ExternalDependenciesSection':
      return (
        <ExternalDependenciesSection
          key={item.props.id}
          {...{ nested, sectionOrder }}
          {...item.props}
        />
      )
    default:
      assertUnreachable(item)
  }
}

function getPageSection<K extends keyof PageSections>(
  props: ProjectDetailsProps,
  type: K,
): NonNullable<PageSections[K]> {
  const Section = props.pageSections?.[type]
  if (!Section) {
    throw new Error('Page did not provide the section', { cause: { type } })
  }
  return Section
}
