import { MainPageHeader } from '~/components/MainPageHeader'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import type { PageCensus } from './census/getCensus'
import type { ExposureSnapshot } from './census/types'
import { CensusSection } from './components/CensusSection'
import { GuidanceSection } from './components/GuidanceSection'
import { Hero } from './components/Hero'
import { ProjectPreviewsProvider } from './components/InlineProse'
import { MethodologySection } from './components/MethodologySection'
import { NewStackSection } from './components/NewStackSection'
import { ThreatMapSection } from './components/ThreatMapSection'
import { TrackerSection } from './components/TrackerSection'
import type { InternalProjectPreview } from './content/projectLinks'
import { PAGE_SURFACE, READING_COLUMN } from './layout'

interface Props extends AppLayoutProps {
  census: PageCensus
  exposure: ExposureSnapshot
  projectPreviews: Record<string, InternalProjectPreview>
}

export function PqaiPage({
  census,
  exposure,
  projectPreviews,
  ...props
}: Props) {
  return (
    <AppLayout {...props}>
      <SideNavLayout>
        <div className={READING_COLUMN}>
          <MainPageHeader>Post-quantum, post-AI</MainPageHeader>
          <ProjectPreviewsProvider previews={projectPreviews}>
            <main className={PAGE_SURFACE}>
              <Hero census={census} />
              <ThreatMapSection />
              <GuidanceSection census={census} />
              <NewStackSection />
              <TrackerSection />
              <CensusSection census={census} exposure={exposure} />
              <MethodologySection />
            </main>
          </ProjectPreviewsProvider>
        </div>
      </SideNavLayout>
    </AppLayout>
  )
}
