import type { DehydratedState } from '@tanstack/react-query'
import { HydrationBoundary } from '@tanstack/react-query'
import { MainPageHeader } from '~/components/MainPageHeader'
import type { AppLayoutProps } from '~/layouts/AppLayout'
import { AppLayout } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import {
  Bn254EvacuationTracker,
  type Bn254EvacuationTrackerProps,
} from './components/Bn254EvacuationTracker'

interface Props extends AppLayoutProps, Bn254EvacuationTrackerProps {
  queryState: DehydratedState
}

export function Bn254EvacuationPage({
  evacuation,
  defaultRange,
  queryState,
  ...props
}: Props) {
  return (
    <AppLayout {...props}>
      <HydrationBoundary state={queryState}>
        <SideNavLayout>
          <MainPageHeader description="Value held by privacy protocols that verify BN254 proofs, and what has left them since the advisory.">
            BN254 evacuation
          </MainPageHeader>
          <div className="max-md:mt-4">
            <Bn254EvacuationTracker
              evacuation={evacuation}
              defaultRange={defaultRange}
            />
          </div>
        </SideNavLayout>
      </HydrationBoundary>
    </AppLayout>
  )
}
