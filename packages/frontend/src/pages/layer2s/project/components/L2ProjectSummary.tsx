import { type HTMLAttributes, type ReactNode, useState } from 'react'
import {
  AdditionalTrustAssumptionsBanner,
  AdditionalTrustAssumptionsText,
} from '~/components/breakdown/AdditionalTrustAssumptions'
import {
  TokenBreakdown,
  TokenBreakdownTooltipContent,
} from '~/components/breakdown/TokenBreakdown'
import {
  ValueSecuredBreakdown,
  ValueSecuredBreakdownTooltipContent,
} from '~/components/breakdown/ValueSecuredBreakdown'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { TooltipFootnote } from '~/components/core/tooltip/TooltipParts'
import { VerticalSeparator } from '~/components/core/VerticalSeparator'
import { CustomLink } from '~/components/link/CustomLink'
import { PercentageChangeTooltipContent } from '~/components/PercentChange'
import { DiscoUiLink } from '~/components/projects/links/DiscoUiLink'
import { MobileProjectLinks } from '~/components/projects/links/MobileProjectLinks'
import { ProjectInteropMetrics } from '~/components/projects/ProjectInteropMetrics'
import { AboutSection } from '~/components/projects/sections/AboutSection'
import { BadgesSection } from '~/components/projects/sections/BadgesSection'
import { PizzaRosetteIcon } from '~/components/rosette/pizza/PizzaRosetteIcon'
import { ChevronIcon } from '~/icons/Chevron'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import type { ProjectL2Entry } from '~/server/features/layer2s/project/getL2ProjectEntry'
import { cn } from '~/utils/cn'
import { getProjectTvsBreakdownPath } from '~/utils/project/getProjectPath'
import { ProjectL2Rosette } from './L2ProjectRosette'
import { ProjectL2Stats } from './L2ProjectStats'

interface Props {
  project: ProjectL2Entry
  /** Another section's rows and rosette, for a page that merges sections. */
  merged?: MergedSummary
}

export interface MergedSummary {
  label: string
  /** Go after the L2 rows, so each section's fields stay together. */
  rows: (isRosetteSelected: boolean) => ReactNode
  rosette: ReactNode
}

export function ProjectL2Summary({ project, merged }: Props) {
  const [selectedRosette, setSelectedRosette] = useState('Scaling')
  const hasTokenWarnings =
    project.header.tvs && project.header.tvs?.tokens.warnings?.length > 0

  const anyBadWarnings = project.header.tvs?.tokens.warnings?.some(
    (w) => w.sentiment === 'bad',
  )
  const anyWarningWarnings = project.header.tvs?.tokens.warnings?.some(
    (w) => w.sentiment === 'warning',
  )
  const warningSentiment = anyBadWarnings
    ? 'bad'
    : anyWarningWarnings
      ? 'warning'
      : 'neutral'
  return (
    <section
      id="summary"
      data-role="nav-section"
      className="w-full scroll-mt-[100vh] border-divider px-4 max-md:border-b md:rounded-xl md:bg-surface-primary md:px-6 md:py-5"
    >
      <div className="flex">
        <div className="w-full">
          {merged && (
            <h2 className="mb-3 font-semibold text-primary text-subtitle-12 uppercase">
              Scaling
            </h2>
          )}
          <ProjectL2Stats project={project} columns={merged && 4} />
          <HorizontalSeparator className="mt-5 mb-4" />
          <div
            className={cn(
              'grid gap-x-10 gap-y-4',
              project.type === 'layer2' && 'md:grid-cols-2',
            )}
          >
            <div>
              <p
                className={cn(
                  'text-label-value-13 text-primary leading-4',
                  !hasTokenWarnings && 'mb-2',
                )}
              >
                Tokens breakdown
              </p>
              <Tooltip>
                <TooltipTrigger className="w-full cursor-pointer" asChild>
                  <ConditionalLink
                    className="flex items-center gap-1"
                    aria-label={
                      project.header.tvs ? 'View tokens breakdown' : undefined
                    }
                    href={
                      project.header.tvs
                        ? getProjectTvsBreakdownPath(project.slug)
                        : undefined
                    }
                  >
                    <TokenBreakdown
                      total={project.header.tvs?.tokens.breakdown?.total ?? 0}
                      ether={project.header.tvs?.tokens.breakdown?.ether ?? 0}
                      stablecoin={
                        project.header.tvs?.tokens.breakdown?.stablecoin ?? 0
                      }
                      btc={project.header.tvs?.tokens.breakdown?.btc ?? 0}
                      other={project.header.tvs?.tokens.breakdown?.other ?? 0}
                      rwaPublic={
                        project.header.tvs?.tokens.breakdown?.rwaPublic ?? 0
                      }
                      rwaRestricted={
                        project.header.tvs?.tokens.breakdown?.rwaRestricted ?? 0
                      }
                      className="h-1.5 w-full"
                    />
                    {hasTokenWarnings && (
                      <RoundedWarningIcon
                        sentiment={warningSentiment}
                        className="size-[22px]"
                      />
                    )}
                  </ConditionalLink>
                </TooltipTrigger>
                <TooltipContent>
                  <TokenBreakdownTooltipContent
                    total={project.header.tvs?.tokens.breakdown?.total ?? 0}
                    associated={
                      project.header.tvs?.tokens.breakdown?.associated ?? 0
                    }
                    ether={project.header.tvs?.tokens.breakdown?.ether ?? 0}
                    stablecoin={
                      project.header.tvs?.tokens.breakdown?.stablecoin ?? 0
                    }
                    btc={project.header.tvs?.tokens.breakdown?.btc ?? 0}
                    other={project.header.tvs?.tokens.breakdown?.other ?? 0}
                    rwaPublic={
                      project.header.tvs?.tokens.breakdown?.rwaPublic ?? 0
                    }
                    rwaRestricted={
                      project.header.tvs?.tokens.breakdown?.rwaRestricted ?? 0
                    }
                    associatedTokens={
                      project.header.tvs?.tokens.associatedTokens ?? []
                    }
                    tvsWarnings={project.header.tvs?.tokens.warnings ?? []}
                  />
                  {project.header.tvs && (
                    <TooltipFootnote className="mt-2 max-md:hidden">
                      Click to view TVS breakdown
                    </TooltipFootnote>
                  )}
                </TooltipContent>
              </Tooltip>
            </div>
            <div>
              <p className="mb-2 text-label-value-13 text-primary leading-4">
                Value secured breakdown
              </p>
              <Tooltip>
                <TooltipTrigger className="block w-full cursor-pointer" asChild>
                  <ConditionalLink
                    href={
                      project.header.tvs
                        ? getProjectTvsBreakdownPath(project.slug)
                        : undefined
                    }
                  >
                    <div className="flex w-full flex-col items-end gap-1">
                      <ValueSecuredBreakdown
                        canonical={
                          project.header.tvs?.breakdown?.canonical ?? 0
                        }
                        external={project.header.tvs?.breakdown?.external ?? 0}
                        native={project.header.tvs?.breakdown?.native ?? 0}
                        className="h-1.5 w-full"
                      />
                      {project.header.tvs
                        ?.additionalTrustAssumptionsPercentage !==
                        undefined && (
                        <AdditionalTrustAssumptionsText
                          percentage={
                            project.header.tvs
                              .additionalTrustAssumptionsPercentage
                          }
                          className="self-start"
                        />
                      )}
                    </div>
                  </ConditionalLink>
                </TooltipTrigger>
                <TooltipContent className="flex flex-col gap-2">
                  <ValueSecuredBreakdownTooltipContent
                    canonical={project.header.tvs?.breakdown?.canonical ?? 0}
                    external={project.header.tvs?.breakdown?.external ?? 0}
                    native={project.header.tvs?.breakdown?.native ?? 0}
                    change={project.header.tvs?.breakdown?.totalChange ?? 0}
                    syncWarning={undefined}
                    tvsWarnings={[]}
                  />
                  {project.header.tvs?.additionalTrustAssumptionsPercentage !==
                    undefined && (
                    <AdditionalTrustAssumptionsBanner
                      percentage={
                        project.header.tvs.additionalTrustAssumptionsPercentage
                      }
                    />
                  )}
                  {project.header.tvs && (
                    <TooltipFootnote className="max-md:hidden">
                      Click to view TVS breakdown
                    </TooltipFootnote>
                  )}
                  {project.header.tvs?.breakdown && (
                    <TooltipFootnote>
                      <PercentageChangeTooltipContent
                        period={project.header.tvs.breakdown.totalChangePeriod}
                      />
                    </TooltipFootnote>
                  )}
                </TooltipContent>
              </Tooltip>
              <CustomLink
                href={getProjectTvsBreakdownPath(project.slug)}
                className="mt-2 font-medium text-label-value-13 md:hidden"
              >
                View TVS breakdown
              </CustomLink>
            </div>
          </div>
          {project.header.interop && (
            <>
              <HorizontalSeparator className="mt-5 mb-4" />
              <ProjectInteropMetrics interop={project.header.interop} />
            </>
          )}
          {merged && (
            <a
              href="#risk-analysis"
              className="mt-4 flex items-center justify-between gap-2 border-divider border-t pt-3 lg:hidden"
            >
              <span className="text-label-value-13 text-primary">
                Scaling risks
              </span>
              <span className="flex items-center gap-2 font-bold text-label-value-16">
                <PizzaRosetteIcon
                  values={project.rosette.stacked ?? project.rosette.self}
                  isUnderReview={project.underReviewStatus === 'config'}
                  className="size-6 md:size-8"
                  background={false}
                  disableSectionLinking
                />
                View analysis
                <ChevronIcon className="-rotate-90 size-2.5 fill-secondary" />
              </span>
            </a>
          )}
          {merged?.rows(selectedRosette === merged.label)}
        </div>
        <VerticalSeparator className="mx-6 h-[unset] self-stretch max-lg:hidden" />

        {merged ? (
          <RosetteSwitch
            selected={selectedRosette}
            onSelect={setSelectedRosette}
            views={[
              {
                label: 'Scaling',
                rosette: <ProjectL2Rosette project={project} size="small" />,
              },
              { label: merged.label, rosette: merged.rosette },
            ]}
          />
        ) : (
          <ProjectL2Rosette project={project} size="small" />
        )}
      </div>

      {project.discoUiHref && (
        <div className="md:hidden">
          <HorizontalSeparator className="max-md:-mx-4 mt-4 mb-2 max-md:w-[calc(100%+2rem)] md:hidden" />
          <div className="flex items-center justify-between">
            <a
              className="text-link text-xs underline"
              href={project.discoUiHref}
            >
              Explore more in Discovery UI
            </a>
            <DiscoUiLink href={project.discoUiHref} />
          </div>
        </div>
      )}

      <HorizontalSeparator className="max-md:-mx-4 mt-2 max-md:w-[calc(100%+2rem)] md:my-4" />
      <div className="md:hidden">
        <MobileProjectLinks projectLinks={project.header.links} />
      </div>
      <div className="max-md:hidden">
        <div className="mt-6 flex flex-col gap-4 px-4 max-md:mt-2 md:px-0 lg:flex-row lg:gap-8">
          {project.header.badges && project.header.badges.length > 0 && (
            <BadgesSection badges={project.header.badges} withDialog />
          )}
          {project.header.description && (
            <AboutSection description={project.header.description} />
          )}
        </div>
      </div>
    </section>
  )
}

/** One rosette at a time, for a page that merges sections with one each. */
function RosetteSwitch({
  selected,
  onSelect,
  views,
}: {
  selected: string
  onSelect: (label: string) => void
  views: { label: string; rosette: ReactNode }[]
}) {
  return (
    <div className="my-auto flex flex-col items-center gap-3 max-lg:hidden">
      <RadioGroup
        name="summaryRosette"
        value={selected}
        onValueChange={onSelect}
      >
        {views.map((view) => (
          <RadioGroupItem key={view.label} value={view.label}>
            {view.label}
          </RadioGroupItem>
        ))}
      </RadioGroup>
      {views.find((view) => view.label === selected)?.rosette}
    </div>
  )
}

function ConditionalLink({
  children,
  href,
  ...props
}: HTMLAttributes<HTMLAnchorElement | HTMLDivElement> & {
  href: string | undefined
}) {
  return href ? (
    <a href={href} {...props}>
      {children}
    </a>
  ) : (
    <div {...props}>{children}</div>
  )
}
