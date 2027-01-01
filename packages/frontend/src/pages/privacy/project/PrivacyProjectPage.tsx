import type { DehydratedState } from '@tanstack/react-query'
import { HydrationBoundary } from '@tanstack/react-query'
import lowerFirst from 'lodash/lowerFirst'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import { VerticalSeparator } from '~/components/core/VerticalSeparator'
import { CustomLink } from '~/components/link/CustomLink'
import { HighlightableLinkContextProvider } from '~/components/link/highlightable/HighlightableLinkContext'
import { PrivacyAttributeTag } from '~/components/PrivacyAttributeTag'
import { ProjectIconList } from '~/components/ProjectIconList'
import { PartiesCell } from '~/components/parties/PartiesCell'
import { PARTIES } from '~/components/parties/partiesUi'
import type { PartyRosetteValue } from '~/components/parties/partyDetails'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { DesktopProjectLinks } from '~/components/projects/links/DesktopProjectLinks'
import { MobileProjectLinks } from '~/components/projects/links/MobileProjectLinks'
import { DesktopProjectNavigation } from '~/components/projects/navigation/DesktopProjectNavigation'
import { projectDetailsToNavigationSections } from '~/components/projects/navigation/types'
import { ProjectDetails } from '~/components/projects/ProjectDetails'
import { ProjectHeader } from '~/components/projects/ProjectHeader'
import { ProjectSummaryBars } from '~/components/projects/ProjectSummaryBars'
import { ProjectSummaryStat } from '~/components/projects/ProjectSummaryStat'
import { AboutSection } from '~/components/projects/sections/AboutSection'
import { BadgesSection } from '~/components/projects/sections/BadgesSection'
import { BigPizzaRosette } from '~/components/rosette/pizza/BigPizzaRosette'
import { StickyMobileSectionNavigation } from '~/components/section-navigation/StickyMobileSectionNavigation'
import type { AppLayoutProps } from '~/layouts/AppLayout'
import { AppLayout } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import type { ProjectPrivacyEntry } from '~/server/features/privacy/project/getPrivacyProjectEntry'
import type { ProjectSectionLink } from '~/server/features/projects/getProjectSectionLinks'
import type { ProjectVersionLinks } from '~/server/features/projects/getProjectVersionLinks'
import { cn } from '~/utils/cn'
import { sentimentToOpaqueBgColor } from '~/utils/sentiment'
import { ADVICE } from '../adviceUi'
import {
  MOBILE_SUMMARY_ROWS,
  PrivacyProjectStats,
} from './components/PrivacyProjectStats'
import { PrivacyReferenceAppStat } from './components/PrivacyReferenceAppStat'

interface Props extends AppLayoutProps {
  entry: ProjectPrivacyEntry
  sectionLinks: ProjectSectionLink[]
  versionLinks?: ProjectVersionLinks
  queryState: DehydratedState
  selectedUpdateId?: string
}

export function PrivacyProjectPage({
  entry,
  sectionLinks,
  versionLinks,
  queryState,
  selectedUpdateId,
  ...props
}: Props) {
  const navigationSections = projectDetailsToNavigationSections(entry.sections)
  const isNavigationEmpty = navigationSections.length === 0

  return (
    <AppLayout {...props}>
      <HydrationBoundary state={queryState}>
        <SideNavLayout childrenWrapperClassName="md:pt-0">
          <div
            className="smooth-scroll group/section-wrapper relative z-0 max-md:bg-surface-primary"
            data-project-page
          >
            {!isNavigationEmpty && (
              <StickyMobileSectionNavigation
                sections={navigationSections}
                project={{
                  name: entry.shortName ?? entry.name,
                  icon: entry.icon,
                }}
              />
            )}
            <div className="relative z-0 max-md:bg-surface-primary">
              <div className="grid-cols-[minmax(0,_1fr)_180px] gap-x-6 lg:grid">
                <div className="pt-6 max-md:px-4 lg:pt-4">
                  <ProjectHeader
                    project={entry}
                    section="privacy"
                    sectionLinks={sectionLinks}
                    versions={versionLinks}
                    recentUpdatesCount={entry.recentUpdatesCount}
                  />
                  <ProjectSummaryBars
                    project={{
                      archivedAt: entry.archivedAt,
                      underReviewStatus: entry.isUnderReview
                        ? 'config'
                        : undefined,
                      header: {
                        warning: entry.warnings.yellow,
                        redWarning: entry.warnings.red,
                        emergencyWarning: entry.warnings.emergency,
                      },
                    }}
                    versions={versionLinks}
                  />
                  {entry.badges && entry.badges.length > 0 && (
                    <BadgesSection
                      badges={entry.badges}
                      className="mb-4 md:hidden"
                      withDialog
                    />
                  )}
                  {entry.description && (
                    <AboutSection
                      description={entry.description}
                      className="md:hidden"
                    />
                  )}
                  <HorizontalSeparator className="my-4 md:hidden" />
                  <div className="mb-3 max-md:hidden">
                    <DesktopProjectLinks
                      projectLinks={entry.projectLinks}
                      discoUiHref={entry.discoveryHref}
                    />
                  </div>
                </div>

                <div className="row-start-2 w-full">
                  <HighlightableLinkContextProvider>
                    <PrimaryCard
                      id="summary"
                      data-role="nav-section"
                      className="scroll-mt-[100vh] border-divider max-md:rounded-none max-md:border-b max-md:pt-0"
                    >
                      <div className="flex">
                        <div className="w-full min-w-0">
                          {/* Who can do harm comes before the numbers. */}
                          <div className="flex items-start gap-4">
                            <div className="xl:hidden">
                              <PartiesCell
                                projectName={entry.name}
                                values={entry.sovereignty}
                                href=""
                                isUnderReview={entry.isUnderReview}
                                iconClassName="size-12 md:size-14"
                              />
                            </div>
                            <div>
                              <a
                                href={`#${PARTIES.sectionId}`}
                                className="font-bold text-label-value-15 hover:underline"
                              >
                                {PARTIES.title}
                              </a>
                              <p className="mt-1 text-paragraph-14">
                                {entry.promise}
                              </p>
                              <RedSlices
                                values={entry.sovereignty}
                                isUnderReview={entry.isUnderReview}
                              />
                              {entry.sections.some(
                                ({ type }) => type === 'PrivacyAdviceSection',
                              ) && (
                                <CustomLink
                                  href={`#${ADVICE.sectionId}`}
                                  className="mt-2 inline-block text-paragraph-14"
                                >
                                  {ADVICE.title}
                                </CustomLink>
                              )}
                            </div>
                          </div>

                          <HorizontalSeparator className="max-md:my-2 md:my-4" />
                          <PrivacyProjectStats
                            totalValueLockedUsd={
                              entry.summary.totalValueLockedUsd
                            }
                            totalValueLockedChange7d={
                              entry.summary.totalValueLockedChange7d
                            }
                            hasTvl={entry.hasTvl}
                            assetsCount={entry.assetsCount}
                            bucketsCount={entry.bucketCount}
                            deposits={entry.summary.deposits}
                            anonymitySet={entry.summary.anonymitySet}
                            anonymitySetType={entry.summary.anonymitySetType}
                            relayerStat={entry.summary.relayerStat}
                          />

                          <HorizontalSeparator className="max-md:my-2 md:mt-4" />
                          <div
                            className={cn(
                              'flex flex-col md:mt-4 md:flex-row md:gap-8',
                              MOBILE_SUMMARY_ROWS,
                            )}
                          >
                            <ProjectSummaryStat
                              title="Tracked on"
                              tooltip="Chains on which the protocol deployment is tracked by ETHBEAT."
                              value={
                                <ProjectIconList
                                  projects={entry.trackedOn}
                                  title="Tracked on"
                                />
                              }
                            />
                            {entry.scalingProjects.length > 0 && (
                              <ProjectSummaryStat
                                title="Runs on"
                                tooltip="Scaling projects the protocol runs on."
                                value={
                                  <ProjectIconList
                                    projects={entry.scalingProjects}
                                    title={`${entry.name} runs on`}
                                  />
                                }
                              />
                            )}
                            {entry.attributes.length > 0 && (
                              <ProjectSummaryStat
                                title="Attributes"
                                tooltip="Protocol attributes and capabilities."
                                valueClassName="flex flex-wrap justify-end gap-1 md:justify-start"
                                value={entry.attributes.map((attribute) => (
                                  <PrivacyAttributeTag
                                    key={attribute.id}
                                    attribute={attribute}
                                  />
                                ))}
                              />
                            )}
                            {/* Links into the section that a review hides. */}
                            {entry.referenceApp && !entry.isUnderReview && (
                              <PrivacyReferenceAppStat
                                app={entry.referenceApp}
                              />
                            )}
                          </div>
                        </div>
                        <VerticalSeparator className="mr-8 ml-12 h-[unset] self-stretch max-xl:hidden" />
                        <BigPizzaRosette
                          values={entry.sovereignty}
                          isUnderReview={entry.isUnderReview}
                          size="small"
                          className="my-auto max-xl:hidden"
                        />
                      </div>

                      <HorizontalSeparator className="my-2 md:hidden" />
                      <MobileProjectLinks
                        projectLinks={entry.projectLinks}
                        className="md:hidden"
                      />

                      <HorizontalSeparator className="my-4 max-md:hidden" />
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

                    <ProjectDetails
                      items={entry.sections}
                      selectedUpdateId={selectedUpdateId}
                    />
                  </HighlightableLinkContextProvider>
                </div>

                {!isNavigationEmpty && (
                  <div className="row-start-2 mt-2 hidden shrink-0 lg:block">
                    <DesktopProjectNavigation
                      project={{
                        title: entry.shortName ?? entry.name,
                        slug: entry.slug,
                        isUnderReview: entry.isUnderReview,
                        icon: entry.icon,
                      }}
                      sections={navigationSections}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </SideNavLayout>
      </HydrationBoundary>
    </AppLayout>
  )
}

/** Each red slice in words. The rosette explains its colours only on hover. */
export function RedSlices({
  values,
  isUnderReview,
}: {
  values: PartyRosetteValue[]
  isUnderReview: boolean
}) {
  const red = values.filter(({ sentiment }) => sentiment === 'bad')
  if (isUnderReview || red.length === 0) return null
  return (
    <ul className="mt-2 flex flex-col gap-1 text-paragraph-14">
      {red.map(({ id, name, value, href }) => (
        <li key={id}>
          <a href={href} className="flex items-baseline gap-2 hover:underline">
            <span
              aria-hidden="true"
              className={cn(
                'size-2.5 shrink-0 rounded-xs',
                sentimentToOpaqueBgColor('bad'),
              )}
            />
            <span>
              <span className="font-bold">{name}</span> {lowerFirst(value)}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
