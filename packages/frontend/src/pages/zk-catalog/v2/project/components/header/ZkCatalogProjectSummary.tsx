import type { ProjectZkCatalogInfo } from '@l2beat/config'
import { formatCurrency } from '@l2beat/shared-pure'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { CustomLink } from '~/components/link/CustomLink'
import { ProjectsUsedIn } from '~/components/ProjectsUsedIn'
import { MobileProjectLinks } from '~/components/projects/links/MobileProjectLinks'
import { ProjectSummaryStat } from '~/components/projects/ProjectSummaryStat'
import { AboutSection } from '~/components/projects/sections/AboutSection'
import { ValueWithPercentageChange } from '~/components/table/cells/ValueWithPercentageChange'
import { FilledArrowIcon } from '~/icons/FilledArrow'
import { InfoIcon } from '~/icons/Info'
import type { ProjectZkCatalogEntry } from '~/server/features/zk-catalog/project/getZkCatalogProjectEntry'
import type { TrustedSetupsByProofSystem } from '~/server/features/zk-catalog/utils/getTrustedSetupsWithVerifiersAndAttesters'
import type { PercentageChangePeriod } from '~/utils/calculatePercentageChange'
import { cn } from '~/utils/cn'
import { TechStackCell } from '../../../components/TechStackCell'
import { TechStackTag } from '../../../components/TechStackTag'
import { TrustedSetupCell } from '../../../components/TrustedSetupCell'
import { VerifiedCountWithDetails } from '../../../components/VerifiedCountWithDetails'
import { VERIFIER_STATUS_ORDER } from '../../../components/zkCatalogUi'

interface Props {
  project: ProjectZkCatalogEntry
}

export function ProjectZkCatalogSummary({ project }: Props) {
  return (
    <section
      id="summary"
      data-role="nav-section"
      className="w-full scroll-mt-[100vh] border-divider px-4 max-md:border-b md:rounded-lg md:bg-surface-primary md:p-6"
    >
      <div className="md:hidden">
        <TvsStat {...project.header.tvs} />
        <HorizontalSeparator className="my-4" />
      </div>
      <TrustedSetupsByProofSystemSection
        trustedSetupsByProofSystem={project.header.trustedSetupsByProofSystem}
      />
      <HorizontalSeparator className="my-4 md:hidden" />
      <TechStackSection techStack={project.header.techStack} />
      {/* One label row and one value row shared by both columns, each on a
          common baseline, so "Value secured" lines up with "About". */}
      <div className="grid grid-cols-[auto_1fr] grid-rows-[auto_auto] gap-x-6 gap-y-2 max-md:hidden md:mt-4">
        <div className="row-span-2 grid grid-rows-subgrid items-baseline [&>*]:contents">
          <TvsStat {...project.header.tvs} />
        </div>
        {project.header.description && (
          <div className="row-span-2 grid grid-rows-subgrid items-baseline [&>*]:contents">
            <AboutSection description={project.header.description} />
          </div>
        )}
      </div>
      <HorizontalSeparator className="-mx-4 mt-4 w-[calc(100%+2rem)] md:hidden" />
      <div className="md:hidden">
        <MobileProjectLinks projectLinks={project.header.links} />
      </div>
    </section>
  )
}

export type ZkCatalogSummary = Pick<
  ProjectZkCatalogEntry['header'],
  'trustedSetupsByProofSystem' | 'techStack'
>

/** What a page built on another section shows of the ZK Catalog summary. */
export interface ZkCatalogMergedSummary extends ZkCatalogSummary {
  /** One per trusted setup that rests on a single participant. */
  trustedSetupWarnings: string[]
  /** Left out when the project is its own creator. */
  creator?: string
}

/** The kinds of proofs, like Groth16. */
export function ProofSystemTags({
  trustedSetupsByProofSystem,
}: Pick<ZkCatalogSummary, 'trustedSetupsByProofSystem'>) {
  return (
    <span className="flex flex-wrap items-center gap-1 max-md:justify-end">
      {Object.entries(trustedSetupsByProofSystem).map(
        ([key, { trustedSetups }]) =>
          trustedSetups[0] && (
            <TechStackTag
              key={key}
              tag={trustedSetups[0].proofSystem}
              displayType="type"
            />
          ),
      )}
    </span>
  )
}

/** How many verifiers there are and who reproduced them. */
export function VerifierCounts({
  trustedSetupsByProofSystem,
}: Pick<ZkCatalogSummary, 'trustedSetupsByProofSystem'>) {
  return Object.entries(trustedSetupsByProofSystem).map(
    ([key, { verifiers }]) => {
      const total = verifierTotalCount(verifiers)
      if (total === 0) return null
      const statuses = VERIFIER_STATUS_ORDER.filter(
        (status) => verifiers[status]?.count,
      )
      return (
        <span key={key} className="flex items-center gap-1.5 whitespace-nowrap">
          <CustomLink href="#verifiers">
            {total} {total === 1 ? 'verifier' : 'verifiers'}
          </CustomLink>
          <VerifiedCountWithDetails
            data={verifiers}
            horizontal
            hideCount={statuses.length === 1}
          />
        </span>
      )
    },
  )
}

/** The zkVM and SNARK tags, then the final wrap's, in one line. */
export function TechStackTags({
  techStack,
}: Pick<ZkCatalogSummary, 'techStack'>) {
  const tags = [...(techStack.zkVM ?? []), ...(techStack.snark ?? [])]
  const finalWrap = techStack.finalWrap ?? []
  return (
    <span className="flex flex-wrap items-center gap-1 max-md:justify-end">
      {tags.map((tag, i) => (
        <TechStackTag key={`${tag.name}-${i}`} tag={tag} />
      ))}
      {tags.length > 0 && finalWrap.length > 0 && (
        <FilledArrowIcon className="fill-secondary" />
      )}
      {finalWrap.map((tag, i) => (
        <TechStackTag key={`${tag.name}-${i}`} tag={tag} />
      ))}
    </span>
  )
}

export function TrustedSetupsByProofSystemSection({
  trustedSetupsByProofSystem,
  variant = 'zkCatalog',
}: {
  trustedSetupsByProofSystem: TrustedSetupsByProofSystem
  variant?: 'zkCatalog' | 'l2'
}) {
  return (
    <div className="flex flex-col gap-2 md:gap-3">
      <h2 className="font-semibold text-subtitle-12 uppercase">
        Trusted setups
      </h2>
      {/* Mobile */}
      <div className="space-y-6 md:hidden">
        {Object.entries(trustedSetupsByProofSystem).map(
          ([
            key,
            { trustedSetups, projectsUsedIn, verifiers, onchainVerifiers },
          ]) => {
            const proofSystem = trustedSetups[0]?.proofSystem
            if (trustedSetups.length === 0 || !proofSystem) return null

            return (
              <div key={key} className="flex flex-col gap-3">
                <TrustedSetupCell
                  trustedSetups={trustedSetups}
                  dotSize="lg"
                  displayType={variant === 'l2' ? 'typeAndName' : undefined}
                />
                <MobileTrustedSetupsDetails
                  variant={variant}
                  onchainVerifiers={onchainVerifiers}
                  projectsUsedIn={projectsUsedIn}
                  verifiers={verifiers}
                />
              </div>
            )
          },
        )}
      </div>
      {/* Desktop */}
      <div className="rounded-sm border border-divider px-4 max-md:hidden">
        {/* The L2 variant spreads its two wide cells across the card. The ZK
            catalog's short cells pack left, so they sit at the same x on
            every project page. */}
        <table
          className={cn(
            'border-separate border-spacing-y-4',
            variant === 'l2' ? 'w-full' : 'w-auto',
          )}
        >
          <tbody>
            {Object.entries(trustedSetupsByProofSystem).map(
              ([
                key,
                { trustedSetups, projectsUsedIn, verifiers, onchainVerifiers },
              ]) => {
                const proofSystem = trustedSetups[0]?.proofSystem
                if (trustedSetups.length === 0 || !proofSystem) return null

                return (
                  <tr
                    key={key}
                    className={
                      variant === 'l2' ? 'align-top' : 'h-8 align-middle'
                    }
                  >
                    <td className={variant === 'l2' ? 'align-top' : 'pr-10'}>
                      <TrustedSetupCell
                        trustedSetups={trustedSetups}
                        dotSize="lg"
                        displayType={
                          variant === 'l2' ? 'typeAndName' : undefined
                        }
                      />
                    </td>
                    <DesktopTrustedSetupsCells
                      variant={variant}
                      onchainVerifiers={onchainVerifiers}
                      projectsUsedIn={projectsUsedIn}
                      verifiers={verifiers}
                    />
                  </tr>
                )
              },
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function MobileTrustedSetupsDetails({
  variant,
  onchainVerifiers,
  projectsUsedIn,
  verifiers,
}: {
  variant: 'zkCatalog' | 'l2'
  onchainVerifiers: TrustedSetupsByProofSystem[string]['onchainVerifiers']
  projectsUsedIn: TrustedSetupsByProofSystem[string]['projectsUsedIn']
  verifiers: TrustedSetupsByProofSystem[string]['verifiers']
}) {
  if (variant === 'l2') {
    return (
      <>
        <MergedOnchainVerifierBlock
          onchainVerifiers={onchainVerifiers}
          verifiers={verifiers}
        />
        <UsedInBlock projectsUsedIn={projectsUsedIn} />
      </>
    )
  }

  return (
    <div className="flex flex-wrap items-start gap-x-8 gap-y-4">
      <OnchainVerifierBlock onchainVerifiers={onchainVerifiers} mobile />
      <VerifierStatusBlock verifiers={verifiers} mobile />
      <UsedInBlock projectsUsedIn={projectsUsedIn} mobile />
    </div>
  )
}

function DesktopTrustedSetupsCells({
  variant,
  onchainVerifiers,
  projectsUsedIn,
  verifiers,
}: {
  variant: 'zkCatalog' | 'l2'
  onchainVerifiers: TrustedSetupsByProofSystem[string]['onchainVerifiers']
  projectsUsedIn: TrustedSetupsByProofSystem[string]['projectsUsedIn']
  verifiers: TrustedSetupsByProofSystem[string]['verifiers']
}) {
  if (variant === 'l2') {
    return (
      <>
        <td className="min-w-0 align-top">
          <MergedOnchainVerifierBlock
            onchainVerifiers={onchainVerifiers}
            verifiers={verifiers}
          />
        </td>
        <td className="align-top">
          <UsedInBlock projectsUsedIn={projectsUsedIn} stacked />
        </td>
      </>
    )
  }

  return (
    <>
      <td>
        {onchainVerifiers?.length ? (
          <div className="mr-10">
            <OnchainVerifierBlock onchainVerifiers={onchainVerifiers} />
          </div>
        ) : null}
      </td>
      <td className="pr-10">
        <VerifierStatusBlock verifiers={verifiers} />
      </td>
      <td>
        <UsedInBlock projectsUsedIn={projectsUsedIn} />
      </td>
    </>
  )
}

function OnchainVerifierBlock({
  onchainVerifiers,
  mobile = false,
}: {
  onchainVerifiers: TrustedSetupsByProofSystem[string]['onchainVerifiers']
  mobile?: boolean
}) {
  if (!onchainVerifiers?.length) return null

  return (
    <div
      className={mobile ? 'flex flex-col gap-1.5' : 'flex items-center gap-2'}
    >
      <p className="text-label-value-13 leading-4">Onchain verifier</p>
      <OnchainVerifiers onchainVerifiers={onchainVerifiers} />
    </div>
  )
}

function UsedInBlock({
  projectsUsedIn,
  mobile = false,
  stacked = false,
}: {
  projectsUsedIn: TrustedSetupsByProofSystem[string]['projectsUsedIn']
  mobile?: boolean
  stacked?: boolean
}) {
  return (
    <div
      className={
        stacked
          ? 'flex flex-col gap-2'
          : mobile
            ? 'flex flex-col gap-1.5'
            : 'flex items-center gap-1.5'
      }
    >
      <p className="text-label-value-13 leading-4">Used in</p>
      {mobile && !stacked ? (
        // A 20px line like the verifier figures. On touch the icon list is a
        // 44px tap target, which centres in it and overflows both ways.
        <div className="flex h-5 items-center">
          <ProjectsUsedIn
            usedIn={projectsUsedIn}
            emptyClassName="text-label-value-13"
          />
        </div>
      ) : (
        <ProjectsUsedIn
          usedIn={projectsUsedIn}
          emptyClassName="text-label-value-13"
        />
      )}
    </div>
  )
}

function VerifierStatusBlock({
  verifiers,
  mobile = false,
}: {
  verifiers: TrustedSetupsByProofSystem[string]['verifiers']
  mobile?: boolean
}) {
  return (
    <div
      className={mobile ? 'flex flex-col gap-1.5' : 'flex items-center gap-2'}
    >
      <a
        href="#verifiers"
        className="text-label-value-13 text-primary leading-4 hover:underline"
      >
        Verifiers
      </a>
      <VerifiedCountWithDetails data={verifiers} horizontal />
    </div>
  )
}

function verifierTotalCount(
  verifiers: TrustedSetupsByProofSystem[string]['verifiers'],
) {
  return (
    (verifiers.successful?.count ?? 0) +
    (verifiers.unsuccessful?.count ?? 0) +
    (verifiers.notVerified?.count ?? 0)
  )
}

function MergedOnchainVerifierBlock({
  onchainVerifiers,
  verifiers,
}: {
  onchainVerifiers: TrustedSetupsByProofSystem[string]['onchainVerifiers']
  verifiers: TrustedSetupsByProofSystem[string]['verifiers']
}) {
  const hasOnchain = !!onchainVerifiers?.length
  const totalVerifiers = verifierTotalCount(verifiers)

  if (!hasOnchain && totalVerifiers === 0) {
    return null
  }

  const title = hasOnchain ? 'Onchain verifier' : 'Verifiers'

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <div className="flex items-center gap-1">
        <p className="text-label-value-13 leading-4">{title}</p>
        <Tooltip>
          <TooltipTrigger
            type="button"
            className="text-secondary"
            aria-label={`About ${title.toLowerCase()}`}
          >
            <InfoIcon className="size-3.5" variant="gray" />
          </TooltipTrigger>
          <TooltipContent className="max-w-xs">
            {hasOnchain
              ? 'Onchain verifier contract links and attestation status for reported verifier hashes.'
              : 'Attestation status for reported verifier hashes.'}
          </TooltipContent>
        </Tooltip>
      </div>
      {hasOnchain && onchainVerifiers ? (
        <div className="flex min-w-0 flex-col gap-1.5">
          {onchainVerifiers.map((verifier) => (
            <div
              key={verifier.href}
              className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-label-value-14"
            >
              <CustomLink href={verifier.href}>{verifier.name}</CustomLink>
              <VerifiedCountWithDetails
                data={verifier.verifiers}
                horizontal
                hideCount
              />
            </div>
          ))}
        </div>
      ) : (
        totalVerifiers > 0 && (
          <VerifiedCountWithDetails data={verifiers} horizontal hideCount />
        )
      )}
    </div>
  )
}

function OnchainVerifiers({
  onchainVerifiers,
}: {
  onchainVerifiers: NonNullable<
    TrustedSetupsByProofSystem[string]['onchainVerifiers']
  >
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-label-value-14">
      {onchainVerifiers.map((verifier, index) => (
        <span key={verifier.href}>
          <CustomLink href={verifier.href}>{verifier.name}</CustomLink>
          {index < onchainVerifiers.length - 1 && (
            <span className="text-secondary">,</span>
          )}
        </span>
      ))}
    </div>
  )
}

function TechStackSection({
  techStack,
}: {
  techStack: ProjectZkCatalogInfo['techStack']
}) {
  const { finalWrap, zkVM, snark } = techStack

  const leftSideEmpty = !(zkVM?.length || snark?.length)
  const rightSideEmpty = !finalWrap?.length

  return (
    <div className="mt-3 flex flex-col gap-2 md:gap-3">
      <h2 className="font-semibold text-subtitle-12 uppercase">Tech stack</h2>
      <div className="flex gap-2 rounded-sm border-divider max-md:flex-col max-md:gap-4 md:items-end md:border md:p-4">
        {leftSideEmpty && rightSideEmpty && <NoDataBadge />}
        {!leftSideEmpty && (
          <div className="flex flex-col">
            <span className="font-normal text-label-value-13 text-primary">
              Main prover
            </span>
            <TechStackCell
              tags={[...(techStack.zkVM ?? []), ...(techStack.snark ?? [])]}
              className="flex-wrap pb-0 md:min-w-fit"
            />
          </div>
        )}
        {!leftSideEmpty && !rightSideEmpty && (
          <FilledArrowIcon className="mb-px fill-secondary max-md:hidden" />
        )}
        {!rightSideEmpty && (
          <div className="flex flex-col">
            <span className="font-normal text-label-value-13 text-primary">
              Final wrap
            </span>
            <TechStackCell
              tags={techStack.finalWrap ?? []}
              className="flex-wrap pb-0"
              emptyText="No final wrap"
            />
          </div>
        )}
      </div>
    </div>
  )
}

function TvsStat({
  value,
  change,
  changePeriod,
}: {
  value: number
  change: number
  changePeriod: PercentageChangePeriod
}) {
  return (
    <ProjectSummaryStat
      titleAsChild
      title={<div>Value secured</div>}
      className="w-full md:gap-2"
      value={
        value ? (
          <span className="mb-0.5 flex items-center gap-2">
            <ValueWithPercentageChange
              showPeriod
              containerClassName="max-md:justify-end gap-y-1"
              className="text-nowrap font-semibold text-label-value-20! tabular-nums leading-6!"
              changeClassName="text-label-value-14 font-bold"
              change={change}
              changePeriod={changePeriod}
            >
              {formatCurrency(value, 'usd')}
            </ValueWithPercentageChange>
          </span>
        ) : (
          <NoDataBadge />
        )
      }
    />
  )
}
