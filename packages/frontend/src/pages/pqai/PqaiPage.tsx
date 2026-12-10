import type { DehydratedState } from '@tanstack/react-query'
import { HydrationBoundary } from '@tanstack/react-query'
import { MainPageHeader } from '~/components/MainPageHeader'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import type { PostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import type { CensusSnapshot } from './census/types'
import { GuidanceSection } from './components/GuidanceSection'
import { ArticleHeader, Hero } from './components/Hero'
import { ProjectPreviewsProvider } from './components/InlineProse'
import { MethodologySection } from './components/MethodologySection'
import { NewStackSection } from './components/NewStackSection'
import { ThreatMapSection } from './components/ThreatMapSection'
import { TrackerSection } from './components/TrackerSection'
import type { InternalProjectPreview } from './content/projectLinks'
import { PostQuantumDashboard } from './dashboard/components/PostQuantumDashboard'
import { ARTICLE_COLUMN } from './layout'

interface Props extends AppLayoutProps {
  census: CensusSnapshot
  dashboard: PostQuantumPageData
  queryState: DehydratedState
  projectPreviews: Record<string, InternalProjectPreview>
}

/**
 * The dashboard spans the page, as the other dashboards do. The article under
 * it is laid out as a publication: one card, its text in the reading column.
 */
export function PqaiPage({
  census,
  dashboard,
  queryState,
  projectPreviews,
  ...props
}: Props) {
  return (
    <AppLayout {...props}>
      <HydrationBoundary state={queryState}>
        <SideNavLayout>
          <MainPageHeader>PQAI</MainPageHeader>
          <PostQuantumDashboard data={dashboard} census={census} />
          <ProjectPreviewsProvider previews={projectPreviews}>
            <PrimaryCard
              asChild
              className="mt-4 [--accent:var(--color-brand-deep)] md:mt-6 md:p-8"
            >
              <main>
                <ArticleHeader />
                <div className={ARTICLE_COLUMN}>
                  <Hero census={census} />
                  <ThreatMapSection />
                  <GuidanceSection summary={dashboard.summary} />
                  <NewStackSection />
                  <TrackerSection />
                  <MethodologySection />
                </div>
              </main>
            </PrimaryCard>
          </ProjectPreviewsProvider>
        </SideNavLayout>
      </HydrationBoundary>
    </AppLayout>
  )
}
