import type { DehydratedState } from '@tanstack/react-query'
import { HydrationBoundary } from '@tanstack/react-query'
import { MainPageHeader } from '~/components/MainPageHeader'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import type { AppLayoutProps } from '~/layouts/AppLayout'
import { AppLayout } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import type { PostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import { optionToRange } from '~/utils/range/range'
import { PostQuantumHeadline } from './components/PostQuantumHeadline'
import { PostQuantumMigrated } from './components/PostQuantumMigrated'
import { PostQuantumTables } from './components/PostQuantumTables'
import { PostQuantumTvsChart } from './components/PostQuantumTvsChart'
import {
  POST_QUANTUM_DESCRIPTION,
  POST_QUANTUM_TVS_CHART_RANGE_ARGS,
} from './postQuantumConstants'

interface Props extends AppLayoutProps {
  data: PostQuantumPageData
  queryState: DehydratedState
}

export function PostQuantumPage({ data, queryState, ...props }: Props) {
  return (
    <AppLayout {...props}>
      <HydrationBoundary state={queryState}>
        <SideNavLayout>
          <MainPageHeader description={POST_QUANTUM_DESCRIPTION}>
            PQ smart contract readiness
          </MainPageHeader>
          <div className="flex flex-col gap-4">
            <div className="grid gap-4 lg:grid-cols-3">
              <PrimaryCard className="lg:col-span-2">
                <PostQuantumTvsChart
                  range={optionToRange(...POST_QUANTUM_TVS_CHART_RANGE_ARGS)}
                  rangeLabel={POST_QUANTUM_TVS_CHART_RANGE_ARGS[0]}
                />
              </PrimaryCard>
              <PrimaryCard>
                <PostQuantumHeadline summary={data.summary} />
              </PrimaryCard>
            </div>
            <PostQuantumMigrated
              migrated={data.migrated}
              summary={data.summary}
            />
          </div>
          <PostQuantumTables entries={data.entries} />
        </SideNavLayout>
      </HydrationBoundary>
    </AppLayout>
  )
}
