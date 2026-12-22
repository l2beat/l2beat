import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { DiscoUiLink } from '~/components/projects/links/DiscoUiLink'
import { MobileProjectLinks } from '~/components/projects/links/MobileProjectLinks'
import { AboutSection } from '~/components/projects/sections/AboutSection'
import {
  BadgesSection,
  MobileBadgesSection,
} from '~/components/projects/sections/BadgesSection'
import { LiquidStakingYieldAndExitSection } from '~/components/projects/sections/defi/LiquidStakingYieldAndExitSection'
import type { ProjectDefiEntry } from '~/server/features/defi/project/getDefiProjectEntry'
import { cn } from '~/utils/cn'
import { ProjectIntro } from '../../project/ProjectIntro'
import {
  ProjectPage,
  type ProjectPageCommonProps,
} from '../../project/ProjectPage'
import { LiquidStakingProjectSummary } from './components/LiquidStakingProjectSummary'

const PAGE_SECTIONS = { LiquidStakingYieldAndExitSection }

interface Props extends ProjectPageCommonProps {
  entry: ProjectDefiEntry
}

export function DefiProjectPage({ entry, ...props }: Props) {
  const badges = entry.badges.length > 0 ? entry.badges : undefined
  return (
    <ProjectPage
      {...props}
      project={entry}
      intro={
        <ProjectIntro
          status={{
            underReviewStatus: entry.isUnderReview ? 'config' : undefined,
            header: {
              warning: entry.warnings.yellow,
              redWarning: entry.warnings.red,
              emergencyWarning: entry.warnings.emergency,
            },
          }}
          versions={props.versionLinks}
          badges={badges && <MobileBadgesSection badges={badges} />}
          description={entry.description}
          links={entry.projectLinks}
          discoUiHref={entry.discoveryHref}
          withMobileSeparator={false}
        />
      }
      summary={
        <PrimaryCard
          id="summary"
          data-role="nav-section"
          className="scroll-mt-[100vh] border-divider max-md:rounded-none max-md:border-b max-md:py-0"
        >
          {/* Inside the card so the Summary tab, which needs a visible
              height, stays lit while About is on screen. */}
          <HorizontalSeparator
            className={cn(
              'max-md:-mx-4 mt-4 max-md:w-[calc(100%+2rem)] md:hidden',
              entry.liquidStaking && 'mb-4',
            )}
          />
          {entry.liquidStaking && (
            <>
              <LiquidStakingProjectSummary summary={entry.liquidStaking} />
              <HorizontalSeparator className="my-4 max-md:hidden" />
            </>
          )}
          {entry.discoveryHref && (
            <div className="md:hidden">
              {entry.liquidStaking && (
                <HorizontalSeparator className="-mx-4 mt-4 mb-2 w-[calc(100%+2rem)]" />
              )}
              <div
                className={cn(
                  'flex items-center justify-between',
                  !entry.liquidStaking && 'pt-2',
                )}
              >
                <a
                  className="text-link text-xs underline"
                  href={entry.discoveryHref}
                >
                  Explore more in Discovery UI
                </a>
                <DiscoUiLink href={entry.discoveryHref} />
              </div>
              <HorizontalSeparator className="-mx-4 mt-2 w-[calc(100%+2rem)]" />
            </div>
          )}
          {!entry.discoveryHref && entry.liquidStaking && (
            <HorizontalSeparator className="-mx-4 mt-4 w-[calc(100%+2rem)] md:hidden" />
          )}
          <div className="md:hidden">
            <MobileProjectLinks projectLinks={entry.projectLinks} />
          </div>
          <div className="max-md:hidden">
            <div className="flex flex-col gap-4 px-4 max-md:mt-2 md:px-0 lg:flex-row lg:gap-8">
              {badges && <BadgesSection badges={badges} withDialog />}
              {entry.description && (
                <AboutSection description={entry.description} />
              )}
            </div>
          </div>
        </PrimaryCard>
      }
      sections={entry.sections}
      pageSections={PAGE_SECTIONS}
    />
  )
}
