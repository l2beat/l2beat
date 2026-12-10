import type { DehydratedState } from '@tanstack/react-query'
import { HydrationBoundary } from '@tanstack/react-query'
import { MainPageHeader } from '~/components/MainPageHeader'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import type { PostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import type { CensusSnapshot } from './census/types'
import { GuidanceSection } from './components/GuidanceSection'
import { Hero } from './components/Hero'
import { ProjectPreviewsProvider } from './components/InlineProse'
import { MethodologySection } from './components/MethodologySection'
import { NewStackSection } from './components/NewStackSection'
import { ThreatMapSection } from './components/ThreatMapSection'
import { TrackerSection } from './components/TrackerSection'
import type { InternalProjectPreview } from './content/projectLinks'
import { PostQuantumDashboard } from './dashboard/components/PostQuantumDashboard'
import { PAGE_SURFACE, READING_COLUMN } from './layout'

interface Props extends AppLayoutProps {
  census: CensusSnapshot
  dashboard: PostQuantumPageData
  queryState: DehydratedState
  projectPreviews: Record<string, InternalProjectPreview>
}

/**
 * The dashboard spans the page, as the other dashboards do. The article under
 * it keeps the reading column.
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
          <div className={`${READING_COLUMN} mt-8 md:mt-12`}>
            <ProjectPreviewsProvider previews={projectPreviews}>
              <main className={PAGE_SURFACE}>
                <Hero census={census} />
                <ThreatMapSection />
                <GuidanceSection summary={dashboard.summary} />
                <NewStackSection />
                <TrackerSection />
                <MethodologySection />
              </main>
            </ProjectPreviewsProvider>
          </div>
        </SideNavLayout>
      </HydrationBoundary>
    </AppLayout>
  )
}
