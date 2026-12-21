import compact from 'lodash/compact'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import { VerticalSeparator } from '~/components/core/VerticalSeparator'
import { PrivacyAttributeTag } from '~/components/PrivacyAttributeTag'
import { ProjectIconList } from '~/components/ProjectIconList'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { DiscoUiLink } from '~/components/projects/links/DiscoUiLink'
import { MobileProjectLinks } from '~/components/projects/links/MobileProjectLinks'
import { ProjectSummaryStat } from '~/components/projects/ProjectSummaryStat'
import { AboutSection } from '~/components/projects/sections/AboutSection'
import { BadgesSection } from '~/components/projects/sections/BadgesSection'
import { BigPizzaRosette } from '~/components/rosette/pizza/BigPizzaRosette'
import {
  ProofSystemTags,
  TechStackTags,
  VerifierCounts,
  type ZkCatalogSummary,
} from '~/pages/zk-catalog/v2/project/components/header/ZkCatalogProjectSummary'
import type { ProjectPrivacyEntry } from '~/server/features/privacy/project/getPrivacyProjectEntry'
import type { PrivacyAdversariesSummary } from '~/server/features/privacy/types'
import { getPrivacyAdversariesSummary } from '~/server/features/privacy/utils/toPrivacyAdversariesSummary'
import { cn } from '~/utils/cn'
import {
  getPrivacyAdversaryRosetteValues,
  PRIVACY_ADVERSARIES_SECTION_ID,
} from '../../adversaries/privacyAdversaryUi'
import {
  PrivacyProjectRiskProfile,
  PrivacyTrustedSetupStat,
} from './PrivacyProjectRiskProfile'
import { MOBILE_SUMMARY_ROWS, PrivacyProjectStats } from './PrivacyProjectStats'
import { PrivacyReferenceAppStat } from './PrivacyReferenceAppStat'

interface Props {
  entry: ProjectPrivacyEntry
  /** For a privacy protocol that is also in the ZK Catalog. */
  zkCatalog?: ZkCatalogSummary
}

/** Stats, risk profile and adversary rosette at the top of a privacy page. */
export function PrivacyProjectSummaryCard({ entry, zkCatalog }: Props) {
  const adversaries = getPrivacyAdversariesSummary(entry.sections)
  return (
    <PrimaryCard
      id="summary"
      data-role="nav-section"
      className="scroll-mt-[100vh] border-divider max-md:rounded-none max-md:border-b max-md:py-0"
    >
      <div className="flex">
        <div className="w-full min-w-0">
          <PrivacyProjectStats
            totalValueLockedUsd={entry.summary.totalValueLockedUsd}
            totalValueLockedChange7d={entry.summary.totalValueLockedChange7d}
            hasTvl={entry.hasTvl}
            assetsCount={entry.assetsCount}
            bucketsCount={entry.bucketCount}
            deposits={entry.summary.deposits}
            anonymitySet={entry.summary.anonymitySet}
            anonymitySetType={entry.summary.anonymitySetType}
            relayerStat={entry.summary.relayerStat}
          />

          <HorizontalSeparator className="max-md:my-2 md:mt-4" />
          <PrivacyProjectRiskProfile
            trustedSetup={zkCatalog ? undefined : entry.trustedSetup}
            exitWindow={entry.exitWindow}
            adversaries={adversaries}
            href={entry.href}
            isUnderReview={entry.isUnderReview}
            reproducibility={entry.reproducibility}
            className="md:mt-4"
          />

          <HorizontalSeparator className="max-md:my-2 md:mt-4" />
          <ul
            className={cn(
              'flex flex-col md:mt-4 md:flex-row md:gap-8',
              MOBILE_SUMMARY_ROWS,
            )}
          >
            {getPrivacySummaryStats(entry)}
          </ul>
        </div>
        <VerticalSeparator className="mr-8 ml-12 h-[unset] self-stretch max-xl:hidden" />
        <PrivacySummaryRosette
          adversaries={adversaries}
          isUnderReview={entry.isUnderReview}
          className="my-auto max-xl:hidden"
        />
      </div>

      {zkCatalog && (
        <>
          <HorizontalSeparator className="max-md:my-2 md:mt-4" />
          <ProofStats entry={entry} zkCatalog={zkCatalog} />
        </>
      )}
      {entry.discoveryHref && (
        <div className="md:hidden">
          <HorizontalSeparator className="-mx-4 mt-4 mb-2 w-[calc(100%+2rem)]" />
          <div className="flex items-center justify-between">
            <a
              className="text-link text-xs underline"
              href={entry.discoveryHref}
            >
              Explore more in Discovery UI
            </a>
            <DiscoUiLink href={entry.discoveryHref} />
          </div>
        </div>
      )}
      <HorizontalSeparator className="max-md:-mx-4 mt-2 max-md:w-[calc(100%+2rem)] md:my-4" />
      <div className="md:hidden">
        <MobileProjectLinks projectLinks={entry.projectLinks} />
      </div>
      <div className="max-md:hidden">
        <div className="flex flex-col gap-4 px-4 max-md:mt-2 md:px-0 lg:flex-row lg:gap-8">
          {entry.badges && entry.badges.length > 0 && (
            <BadgesSection badges={entry.badges} withDialog />
          )}
          {entry.description && (
            <AboutSection description={entry.description} />
          )}
        </div>
      </div>
    </PrimaryCard>
  )
}

/** What the privacy rests on: the proofs, their trusted setup and verifiers. */
function ProofStats({ entry, zkCatalog }: Required<Props>) {
  const { trustedSetupsByProofSystem, techStack } = zkCatalog
  return (
    <ul
      className={cn(
        'grid md:mt-4 md:grid-cols-[repeat(4,auto)] md:justify-between md:gap-6',
        MOBILE_SUMMARY_ROWS,
      )}
    >
      <ProjectSummaryStat
        title="Proof system"
        value={
          <ProofSystemTags
            trustedSetupsByProofSystem={trustedSetupsByProofSystem}
          />
        }
      />
      <PrivacyTrustedSetupStat
        trustedSetup={entry.trustedSetup}
        href={entry.href}
      />
      <ProjectSummaryStat
        title="Verifiers"
        value={
          <VerifierCounts
            trustedSetupsByProofSystem={trustedSetupsByProofSystem}
          />
        }
      />
      <ProjectSummaryStat
        title="Proving stack"
        value={<TechStackTags techStack={techStack} />}
      />
    </ul>
  )
}

/** Where the protocol runs, its attributes and reference app. */
export function getPrivacySummaryStats(
  entry: Pick<
    ProjectPrivacyEntry,
    'name' | 'trackedOn' | 'scalingProjects' | 'attributes' | 'referenceApp'
  >,
) {
  const trackedOn = (
    <ProjectSummaryStat
      key="tracked-on"
      title="Tracked on"
      tooltip="Chains on which the protocol deployment is tracked by ETHBEAT."
      value={<ProjectIconList projects={entry.trackedOn} title="Tracked on" />}
    />
  )
  const runsOn = entry.scalingProjects.length > 0 && (
    <ProjectSummaryStat
      key="runs-on"
      title="Runs on"
      tooltip="Scaling projects the protocol runs on."
      value={
        <ProjectIconList
          projects={entry.scalingProjects}
          title={`${entry.name} runs on`}
        />
      }
    />
  )
  const attributes = entry.attributes.length > 0 && (
    <ProjectSummaryStat
      key="attributes"
      title="Attributes"
      tooltip="Protocol attributes and capabilities."
      valueClassName="flex flex-wrap justify-end gap-1 md:justify-start"
      value={entry.attributes.map((attribute) => (
        <PrivacyAttributeTag key={attribute.id} attribute={attribute} />
      ))}
    />
  )
  const referenceApp = entry.referenceApp && (
    <PrivacyReferenceAppStat
      key="reference-app"
      app={entry.referenceApp}
      href={`#${PRIVACY_ADVERSARIES_SECTION_ID}`}
    />
  )
  return compact([trackedOn, runsOn, attributes, referenceApp])
}

/** The adversaries as a rosette, beside the summary. */
export function PrivacySummaryRosette({
  adversaries,
  isUnderReview,
  className,
}: {
  adversaries: PrivacyAdversariesSummary
  isUnderReview: boolean
  className?: string
}) {
  return (
    <BigPizzaRosette
      values={getPrivacyAdversaryRosetteValues(adversaries)}
      isUnderReview={isUnderReview}
      size="small"
      className={className}
    />
  )
}
