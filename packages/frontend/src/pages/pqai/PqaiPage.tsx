import type { DehydratedState } from '@tanstack/react-query'
import { HydrationBoundary } from '@tanstack/react-query'
import { MainPageHeader } from '~/components/MainPageHeader'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import type { PostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import type { ChartRange } from '~/utils/range/range'
import type { CensusSnapshot } from './census/types'
import { ArticleCard, ArticleHeader } from './components/Article'
import { GuidanceSection } from './components/GuidanceSection'
import { Hero } from './components/Hero'
import { ProjectPreviewsProvider } from './components/InlineProse'
import { MethodologySection } from './components/MethodologySection'
import { NewStackSection } from './components/NewStackSection'
import { ThreatMapSection } from './components/ThreatMapSection'
import { TrackerSection } from './components/TrackerSection'
import type { InternalProjectPreview } from './content/projectLinks'
import { PQAI_TOC } from './content/prose'
import { TRACKER_UPDATED_AT } from './content/tracker'
import { PostQuantumDashboard } from './dashboard/components/PostQuantumDashboard'
import { POST_QUANTUM_DESCRIPTION } from './dashboard/postQuantumConstants'
import { formatEventDate } from './format'

interface Props extends AppLayoutProps {
  census: CensusSnapshot
  dashboard: PostQuantumPageData
  tvsChartRange: ChartRange
  bn254Tracker: Bn254Tracker | undefined
  /** The BN254 flows page's default range, for the flows strip's line. */
  bn254Range: ChartRange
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
  tvsChartRange,
  bn254Tracker,
  bn254Range,
  queryState,
  projectPreviews,
  ...props
}: Props) {
  return (
    <AppLayout {...props}>
      <HydrationBoundary state={queryState}>
        <SideNavLayout>
          <main>
            <MainPageHeader description={POST_QUANTUM_DESCRIPTION}>
              PQAI
            </MainPageHeader>
            <PostQuantumDashboard
              data={dashboard}
              census={census}
              tvsChartRange={tvsChartRange}
              bn254Tracker={bn254Tracker}
              bn254Range={bn254Range}
            />
            <ProjectPreviewsProvider previews={projectPreviews}>
              <ArticleCard
                className="max-md:border-divider max-md:border-t md:mt-6"
                header={
                  <ArticleHeader
                    meta={`Guide • Updated ${formatEventDate(TRACKER_UPDATED_AT)}`}
                    title="Moving Ethereum off elliptic curves"
                    toc={PQAI_TOC}
                  />
                }
              >
                <Hero census={census} />
                <ThreatMapSection />
                <GuidanceSection summary={dashboard.summary} />
                <NewStackSection />
                <TrackerSection />
                <MethodologySection />
              </ArticleCard>
            </ProjectPreviewsProvider>
          </main>
        </SideNavLayout>
      </HydrationBoundary>
    </AppLayout>
  )
}
