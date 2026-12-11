import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import type { CropsAttestationsMeta } from '~/server/features/garden/getAttestationsMeta'
import { GardenBackground } from './assets/GardenBackground'
import { AttestationNotice } from './components/AttestationNotice'
import { CalloutCard } from './components/CalloutCard'
import { CropsSection } from './components/CropsSection'
import { GardenPageHeader } from './components/GardenPageHeader'
import { GardenTable } from './components/GardenTable'
import { PlantLegendSection } from './components/PlantLegendSection'
import type { GardenEntry } from './getGardenData'
import { INTEGRATE_CROPS_PATH, SUBMIT_PROTOCOL_PATH } from './paths'

interface Props extends AppLayoutProps {
  entries: GardenEntry[]
  /** Null until the set has been attested for the first time. */
  attestation: CropsAttestationsMeta['current']
}

export function GardenPage({ entries, attestation, ...props }: Props) {
  return (
    <AppLayout {...props}>
      <SideNavLayout backdrop={<GardenBackground />}>
        <div className="flex grow flex-col pb-24">
          <GardenPageHeader
            title="The CROPS guide"
            description="A curated list of distinguished projects that follow the CROPS values: censorship resistance, open source, privacy and security."
          />
          <main>
            {/* Inset on both sides on phones: the table's mobile bleed fills the right padding, so its row rules stop 16 px from either edge. */}
            <div className="mt-4 overflow-clip rounded-xl bg-surface-primary max-md:mx-4 max-md:px-4 md:px-5">
              <GardenTable entries={entries} />
            </div>
            <AttestationNotice attestation={attestation} />
            <CalloutCard
              tone="brand"
              title="Show CROPS ratings in your app"
              description="A keyless JSON API and a badge for reviewed protocols."
              cta="Integrate CROPS"
              href={INTEGRATE_CROPS_PATH}
              className="mt-4 md:mt-6"
            />
            <PlantLegendSection />
            <CropsSection />
            {/* After the criteria, so a reader sees them before the way in. */}
            <CalloutCard
              tone="garden"
              title="Get your protocol reviewed"
              description="What a review needs and how it works."
              cta="How to submit"
              href={SUBMIT_PROTOCOL_PATH}
              className="mt-8 md:mt-12"
            />
          </main>
        </div>
      </SideNavLayout>
    </AppLayout>
  )
}
