import { MainPageHeader } from '~/components/MainPageHeader'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import type { PageCensus } from './census/getCensus'
import type { ExposureSnapshot } from './census/types'
import { CensusSection } from './components/CensusSection'
import { GuidanceSection } from './components/GuidanceSection'
import { Hero } from './components/Hero'
import { MethodologySection } from './components/MethodologySection'
import { NewStackSection } from './components/NewStackSection'
import { ThreatMapSection } from './components/ThreatMapSection'
import { TrackerSection } from './components/TrackerSection'
import { READING_COLUMN } from './layout'

interface Props extends AppLayoutProps {
  census: PageCensus
  exposure: ExposureSnapshot
}

export function PqaiPage({ census, exposure, ...props }: Props) {
  return (
    <AppLayout {...props}>
      <SideNavLayout>
        <div className={READING_COLUMN}>
          <MainPageHeader>Post-quantum, post-AI</MainPageHeader>
          <main className="[--accent:var(--color-brand-deep)]">
            <Hero census={census} />
            <ThreatMapSection />
            <GuidanceSection census={census} />
            <NewStackSection />
            <TrackerSection />
            <CensusSection census={census} exposure={exposure} />
            <MethodologySection />
          </main>
        </div>
      </SideNavLayout>
    </AppLayout>
  )
}
