import type { DehydratedState } from '@tanstack/react-query'
import { HydrationBoundary } from '@tanstack/react-query'
import { MainPageHeader } from '~/components/MainPageHeader'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import type { CurveVerifyingTxs } from '~/server/features/post-quantum/getCurveVerifyingTxs'
import type { PostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import type { ChartRange } from '~/utils/range/range'
import { PostQuantumArticle } from './article/components/PostQuantumArticle'
import { PostQuantumDashboard } from './dashboard/components/PostQuantumDashboard'
import { PostQuantumMethodology } from './dashboard/components/PostQuantumMethodology'
import { POST_QUANTUM_DESCRIPTION } from './dashboard/postQuantumConstants'
import { PQAI_GUIDES } from './guides'
import { PqaiGuides } from './PqaiGuides'

interface Props extends AppLayoutProps {
  dashboard: PostQuantumPageData
  activity: CurveVerifyingTxs | undefined
  tvsChartRange: ChartRange
  bn254Tracker: Bn254Tracker | undefined
  /** The BN254 flows page's default range, for the flows strip's line. */
  bn254Range: ChartRange
  queryState: DehydratedState
}

export function PqaiPage({
  dashboard,
  activity,
  tvsChartRange,
  bn254Tracker,
  bn254Range,
  queryState,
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
            {/* Above the charts: the article's links to the guides are near
                the end of the page. */}
            <PrimaryCard className="max-md:border-divider max-md:border-b md:mb-4">
              <PqaiGuides title="Guides" guides={PQAI_GUIDES} />
            </PrimaryCard>
            <PostQuantumDashboard
              data={dashboard}
              activity={activity}
              tvsChartRange={tvsChartRange}
              bn254Tracker={bn254Tracker}
              bn254Range={bn254Range}
            />
            <PrimaryCard className="max-md:border-divider max-md:border-t md:mt-4">
              <PostQuantumArticle
                summary={dashboard.summary}
                activity={activity}
              />
            </PrimaryCard>
            <PrimaryCard className="max-md:border-divider max-md:border-t md:mt-4">
              <PostQuantumMethodology />
            </PrimaryCard>
          </main>
        </SideNavLayout>
      </HydrationBoundary>
    </AppLayout>
  )
}
