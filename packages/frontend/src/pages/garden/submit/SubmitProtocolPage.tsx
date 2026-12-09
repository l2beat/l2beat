import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import { GardenPageHeader } from '../components/GardenPageHeader'
import { PlotBackground } from './assets/PlotBackground'
import { ProcessSection } from './components/ProcessSection'
import { SubmitLead } from './components/SubmitLead'
import { SubmitSection } from './components/SubmitSection'

export function SubmitProtocolPage(props: AppLayoutProps) {
  return (
    <AppLayout {...props}>
      <SideNavLayout backdrop={<PlotBackground />}>
        <div className="flex grow flex-col pb-24">
          <GardenPageHeader title="Submit your protocol" />
          <main>
            <SubmitLead />
            <ProcessSection />
            <SubmitSection />
          </main>
        </div>
      </SideNavLayout>
    </AppLayout>
  )
}
