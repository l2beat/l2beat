import type { DehydratedState } from '@tanstack/react-query'
import { HydrationBoundary } from '@tanstack/react-query'
import { MainPageHeader } from '~/components/MainPageHeader'
import type { AppLayoutProps } from '~/layouts/AppLayout'
import { AppLayout } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import {
  Bn254FlowsTracker,
  type Bn254FlowsTrackerProps,
} from './components/Bn254FlowsTracker'

interface Props extends AppLayoutProps, Bn254FlowsTrackerProps {
  queryState: DehydratedState
}

export function Bn254FlowsPage({
  tracker,
  defaultRange,
  initialLive,
  queryState,
  ...props
}: Props) {
  return (
    <AppLayout {...props}>
      <HydrationBoundary state={queryState}>
        <SideNavLayout>
          <MainPageHeader description="Value held by privacy protocols that verify BN254 proofs, and what has moved in and out since the advisory.">
            BN254 flows
          </MainPageHeader>
          <div className="max-md:mt-4">
            <Bn254FlowsTracker
              tracker={tracker}
              defaultRange={defaultRange}
              initialLive={initialLive}
            />
          </div>
        </SideNavLayout>
      </HydrationBoundary>
    </AppLayout>
  )
}
