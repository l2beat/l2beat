import partition from 'lodash/partition'
import { DiagramImage } from '~/components/DiagramImage'
import { Markdown } from '~/components/markdown/Markdown'
import type { DiagramParams } from '~/utils/project/getDiagramParams'
import { DiscoUiBanner } from '../../DiscoUiBanner'
import type { TechnologyContract } from '../ContractEntry'
import {
  ContractEntry,
  ContractsWithImpactfulChanges,
  technologyContractKey,
} from '../ContractEntry'
import { ProjectSection } from '../ProjectSection'
import { useSectionVariant } from '../permissions-experiment/linkIndex'
import type { ChainLinkData } from '../permissions-experiment/parts'
import { VariantSwitcher } from '../permissions-experiment/VariantSwitcher'
import { ContractsVariant } from '../permissions-experiment/variants'
import type { StateValidationProgramHashData } from '../program-hashes/ProgramHashesSection'
import { ProgramHashesTable } from '../program-hashes/table/ProgramHashesTable'
import type { TechnologyRisk } from '../RiskList'
import { RiskList } from '../RiskList'
import { Subsection, SubsectionHeading } from '../Subsection'
import { DEPLOYMENT_RISKS_INTRO } from '../sectionCopy'
import type { ProjectSectionId } from '../types'
import { ContractsUpdated } from './ContractsUpdated'

export interface ContractsSectionProps {
  id: ProjectSectionId
  title: string
  sectionOrder: string
  nested?: boolean
  contracts: Record<string, TechnologyContract[]>
  chainLinks?: Record<string, ChainLinkData>
  escrows: TechnologyContract[]
  risks: TechnologyRisk[]
  diagram?: DiagramParams
  isUnderReview?: boolean
  discoUi?: {
    href: string
    images: { desktop: string; mobile: string }
  }
  programHashes?: StateValidationProgramHashData[]
  programHashesDescription?: string
}

export function ContractsSection(props: ContractsSectionProps) {
  const variant = useSectionVariant()
  if (
    Object.keys(props.contracts).length === 0 &&
    props.risks.length === 0 &&
    !props.isUnderReview
  ) {
    return null
  }

  const partitionedContracts = Object.fromEntries(
    Object.entries(props.contracts).map(([chainName, contracts]) => {
      return [chainName, partition(contracts, (c) => c.impactfulChange)]
    }),
  )

  const hasContractsChanged = Object.values(props.contracts).some((p) =>
    p.some((c) => !!c.impactfulChange),
  )

  return (
    <ProjectSection
      title={props.title}
      id={props.id}
      nested={props.nested}
      sectionOrder={props.sectionOrder}
      isUnderReview={props.isUnderReview}
    >
      <VariantSwitcher current={variant} sectionId={props.id} />
      {hasContractsChanged && (
        <div className="mb-6">
          <ContractsUpdated />
        </div>
      )}
      {/* Status leads: the risks come before the Disco banner and the
          ~50 entries, where nobody reached them. */}
      {props.risks.length > 0 && (
        <div className="mb-8 [&>ul]:mt-3">
          <p className="text-pretty text-paragraph-15 md:text-paragraph-16">
            {DEPLOYMENT_RISKS_INTRO}
          </p>
          <RiskList risks={props.risks} />
        </div>
      )}
      {props.discoUi && (
        <div className="mb-6">
          <DiscoUiBanner
            href={props.discoUi.href}
            images={props.discoUi.images}
          />
        </div>
      )}
      {props.diagram && (
        <figure className="mt-4 mb-8 text-center">
          <DiagramImage diagram={props.diagram} />
          <figcaption className="text-label-value-13 text-secondary">
            {props.diagram.caption}
          </figcaption>
        </figure>
      )}
      {variant !== 'current' && (
        <div className="mt-8">
          <ContractsVariant
            variant={variant}
            contracts={props.contracts}
            chainLinks={props.chainLinks}
          />
        </div>
      )}
      {variant === 'current' &&
        Object.keys(partitionedContracts).length > 0 &&
        Object.entries(partitionedContracts).map(
          ([chainName, [changedContracts, unchangedContracts]]) => {
            return (
              <div key={chainName} className="mt-8">
                <Subsection
                  title={<ChainNameHeader>{chainName}</ChainNameHeader>}
                >
                  <div className="my-4">
                    {unchangedContracts.map((contract) => (
                      <ContractEntry
                        key={technologyContractKey(contract)}
                        contract={contract}
                        className="my-6"
                      />
                    ))}
                    {changedContracts.length > 0 && (
                      <ContractsWithImpactfulChanges
                        contracts={changedContracts}
                        type="contracts"
                      />
                    )}
                  </div>
                </Subsection>
              </div>
            )
          },
        )}
      {props.programHashes && props.programHashes.length > 0 && (
        <div id="program-hashes" className="mt-4 space-y-2 md:mt-6">
          <Subsection
            title={
              <div className="flex items-baseline gap-3">
                <SubsectionHeading className="whitespace-pre font-semibold text-heading-16 leading-6 md:text-heading-18">
                  Program hashes
                </SubsectionHeading>
                <div className="w-full border-divider border-b" />
              </div>
            }
          >
            <ProgramHashesTable entries={props.programHashes} />
            {props.programHashesDescription && (
              <Markdown className="text-paragraph-15 md:text-paragraph-16">
                {props.programHashesDescription}
              </Markdown>
            )}
          </Subsection>
        </div>
      )}
    </ProjectSection>
  )
}

export function ChainNameHeader(props: { children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-3">
      <SubsectionHeading className="whitespace-pre font-semibold text-heading-16 leading-6 md:text-heading-18">
        {props.children}
      </SubsectionHeading>
      <div className="w-full border-divider border-b" />
    </div>
  )
}
