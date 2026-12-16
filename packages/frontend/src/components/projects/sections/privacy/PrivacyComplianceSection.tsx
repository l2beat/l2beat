import type {
  PrivacyComplianceLadderItem,
  PrivacyCompliancePower,
  PrivacySource,
  ProjectPrivacyCompliance,
} from '@l2beat/config'
import type { ReactNode } from 'react'
import { CustomLink } from '~/components/link/CustomLink'
import { Markdown } from '~/components/markdown/Markdown'
import {
  COMPLIANCE,
  getComplianceLayerLabel,
} from '~/pages/privacy/complianceUi'
import { cn } from '~/utils/cn'
import { ProjectSection } from '../ProjectSection'
import { Subsection, SubsectionHeading } from '../Subsection'
import type { ProjectSectionProps } from '../types'

export interface PrivacyComplianceSectionProps extends ProjectSectionProps {
  /** Sources already resolved to urls, see resolveComplianceSources. */
  compliance: ProjectPrivacyCompliance
  /** The app the rating covers, as the summary names it. */
  referenceAppLabel?: string
}

export function PrivacyComplianceSection({
  compliance,
  referenceAppLabel,
  ...sectionProps
}: PrivacyComplianceSectionProps) {
  const { disclosure, disclosureLevels } = compliance
  const disclosureLevel = disclosure
    ? disclosureLevels.find((level) => level.level === disclosure.level)
    : undefined
  return (
    <ProjectSection {...sectionProps}>
      <Markdown className="text-paragraph-15 md:text-paragraph-16">
        {compliance.description}
      </Markdown>
      {/* Each block says where the project stands, without the scale it stands on. */}
      <div className="mt-6 flex flex-col divide-y divide-divider">
        {compliance.ladders.map((ladder) => (
          <Block key={ladder.id} title={ladder.label}>
            {getLayers(ladder.items).map(({ layer, items }) => (
              <Layer
                key={layer ?? 'all'}
                label={
                  layer && getComplianceLayerLabel(layer, referenceAppLabel)
                }
              >
                {items.map((item) => (
                  <Evaluation key={item.rung} title={item.label}>
                    {item.description}
                    {item.powers.length === 1 &&
                      item.powers.map((power) => (
                        <span key={power.text}>
                          {' '}
                          <Power power={power} />
                        </span>
                      ))}
                    {item.powers.length > 1 && (
                      <ul className="mt-1 ml-5 list-disc">
                        {item.powers.map((power) => (
                          <li key={power.text}>
                            <Power power={power} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </Evaluation>
                ))}
              </Layer>
            ))}
          </Block>
        ))}
        <Block title={COMPLIANCE.disclosureLabel}>
          {disclosure && disclosureLevel ? (
            <Evaluation title={disclosureLevel.label}>
              {disclosureLevel.description} {disclosure.text}{' '}
              {COMPLIANCE.disclosureTool}{' '}
              <CustomLink href={disclosure.tool.url}>
                {disclosure.tool.name}
              </CustomLink>
              .{' '}
              {disclosure.verifiableWithoutOperator
                ? COMPLIANCE.verifiableWithoutOperator
                : COMPLIANCE.notVerifiableWithoutOperator}
              .{' '}
              {disclosure.singleVerifier
                ? COMPLIANCE.singleVerifier
                : COMPLIANCE.notSingleVerifier}
              . <Sources sources={disclosure.sources} />
            </Evaluation>
          ) : (
            <p className="text-paragraph-14 md:text-paragraph-15">
              {COMPLIANCE.noDisclosure}
            </p>
          )}
        </Block>
      </div>
    </ProjectSection>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="py-5 first:pt-0 last:pb-0">
      <Subsection
        title={
          <SubsectionHeading className="mb-2 font-semibold text-heading-16 leading-6 md:text-heading-18">
            {title}
          </SubsectionHeading>
        }
      >
        <div className="flex flex-col gap-4">{children}</div>
      </Subsection>
    </div>
  )
}

/** The items of a ladder by layer, so that each layer is named once. */
function getLayers(items: PrivacyComplianceLadderItem[]) {
  const layers = [...new Set(items.map((item) => item.layer))]
  return layers.map((layer) => ({
    layer,
    items: items.filter((item) => item.layer === layer),
  }))
}

function Layer({
  label,
  children,
}: {
  /** Named only where the protocol and the reference app stand apart. */
  label?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        label && 'border-divider border-l-2 pl-3',
      )}
    >
      {label && (
        <p className="-mb-2 font-medium text-paragraph-12 uppercase tracking-wide">
          {label}
        </p>
      )}
      {children}
    </div>
  )
}

/** One rung a layer reaches: its name, then what puts the layer there. */
function Evaluation({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div>
      <p className="font-bold text-paragraph-14 md:text-paragraph-15">
        {title}
      </p>
      <div className="mt-0.5 text-paragraph-14 md:text-paragraph-15">
        {children}
      </div>
    </div>
  )
}

function Power({ power }: { power: PrivacyCompliancePower }) {
  return (
    <>
      {power.text} <Sources sources={power.sources} />
    </>
  )
}

function Sources({ sources }: { sources: PrivacySource[] }) {
  const links = sources.flatMap((source) => ('url' in source ? [source] : []))
  return links.map((source, i) => (
    <span key={source.url}>
      {i > 0 && ', '}
      <CustomLink href={source.url}>{source.title}</CustomLink>
    </span>
  ))
}
