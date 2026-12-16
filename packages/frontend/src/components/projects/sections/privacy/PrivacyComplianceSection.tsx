import type {
  PrivacyComplianceRung,
  PrivacySource,
  ProjectPrivacyCompliance,
} from '@l2beat/config'
import type { ReactNode } from 'react'
import { CustomLink } from '~/components/link/CustomLink'
import { Markdown } from '~/components/markdown/Markdown'
import {
  COMPLIANCE,
  getComplianceLayerLabel,
  getDisclosureChecks,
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
  const { disclosure } = compliance
  return (
    <ProjectSection {...sectionProps}>
      <Markdown className="text-paragraph-15 md:text-paragraph-16">
        {compliance.description}
      </Markdown>
      {/* Each block says where the project stands, without the scale it stands on. */}
      <div className="mt-6 flex flex-col divide-y divide-divider">
        {compliance.ladders.map((ladder) => (
          <Block key={ladder.label} title={ladder.label}>
            {ladder.layers.map((layer) => (
              // Named only where the protocol and the reference app stand apart.
              <div
                key={layer.id ?? 'all'}
                className={cn(
                  'flex flex-col gap-3',
                  layer.id && 'border-divider border-l-2 pl-3',
                )}
              >
                {layer.id && (
                  <p className="-mb-2 font-medium text-paragraph-12 uppercase tracking-wide">
                    {getComplianceLayerLabel(layer.id, referenceAppLabel)}
                  </p>
                )}
                {layer.rungs.map((rung) => (
                  <Standing key={rung.label} title={rung.label}>
                    {rung.description}
                    <Powers powers={rung.powers} />
                  </Standing>
                ))}
              </div>
            ))}
          </Block>
        ))}
        <Block title={COMPLIANCE.disclosureLabel}>
          {disclosure ? (
            <Standing title={disclosure.label}>
              {disclosure.description} {disclosure.text}{' '}
              {COMPLIANCE.disclosureTool}{' '}
              <CustomLink href={disclosure.tool.url}>
                {disclosure.tool.name}
              </CustomLink>
              . {getDisclosureChecks(disclosure).join('. ')}.{' '}
              <SourceLink source={disclosure.source} />
            </Standing>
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

/** Where the project stands: the name of a rung or level, then why. */
function Standing({ title, children }: { title: string; children: ReactNode }) {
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

/** A single power continues the rung's sentence, several make a list. */
function Powers({ powers }: Pick<PrivacyComplianceRung, 'powers'>) {
  const [first, ...rest] = powers
  if (!first) return null
  if (rest.length === 0) {
    return (
      <>
        {' '}
        <Power {...first} />
      </>
    )
  }
  return (
    <ul className="mt-1 ml-5 list-disc">
      {powers.map((power) => (
        <li key={power.text}>
          <Power {...power} />
        </li>
      ))}
    </ul>
  )
}

function Power({ text, source }: PrivacyComplianceRung['powers'][number]) {
  return (
    <>
      {text} <SourceLink source={source} />
    </>
  )
}

/** A section source stays unresolved, and unlinked, when the page lacks that section. */
function SourceLink({ source }: { source: PrivacySource }) {
  if (!('url' in source)) return null
  return <CustomLink href={source.url}>{source.title}</CustomLink>
}
