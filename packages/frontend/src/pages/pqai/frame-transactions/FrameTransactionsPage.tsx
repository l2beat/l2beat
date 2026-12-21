import { CustomLink } from '~/components/link/CustomLink'
import { MainPageHeader } from '~/components/MainPageHeader'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { GuideHeader } from '../article/components/ArticleParts'
import { EIP_8141_SPEC } from '../article/content/sources'
import { getOtherPqaiGuides } from '../guides'
import { PqaiGuides } from '../PqaiGuides'
import { FRAME_TRANSACTIONS_PATH, PQAI_PATH } from '../pqaiPaths'
import { DeveloperSections } from './components/DeveloperSections'
import { Paragraphs } from './components/FrameParts'
import { LifecycleSection } from './components/LifecycleSection'
import { ProofsSection } from './components/ProofsSection'
import { ProtocolSections } from './components/ProtocolSections'
import { WalkthroughSections } from './components/WalkthroughSections'
import {
  GUIDE_DESCRIPTION,
  GUIDE_SECTIONS,
  GUIDE_TITLE,
  INTRO,
  STATUS,
} from './content/guide'

/** Research's guide to EIP-8141 frame transactions, linked from /pqai. */
export function FrameTransactionsPage(props: AppLayoutProps) {
  return (
    <AppLayout {...props}>
      <SideNavLayout>
        <main>
          <MainPageHeader description={GUIDE_DESCRIPTION}>
            Frame transactions
          </MainPageHeader>
          <PrimaryCard className="max-md:border-divider max-md:border-t">
            <article aria-labelledby="frame-transactions-title">
              <GuideHeader
                id="frame-transactions-title"
                eyebrow={`Guide${DOT_SEPARATOR}${EIP_8141_SPEC.label}`}
                title={GUIDE_TITLE}
                sections={Object.values(GUIDE_SECTIONS)}
              >
                <p className="mt-3 text-label-value-14">
                  Part of <CustomLink href={PQAI_PATH}>PQAI</CustomLink>, the
                  post-quantum readiness dashboard.
                </p>
              </GuideHeader>
              <div className="mt-6 border-divider border-t pt-6">
                <Paragraphs className="text-pretty md:text-paragraph-18">
                  {INTRO}
                </Paragraphs>
                <p className="mt-4 text-paragraph-14 text-secondary">
                  {STATUS}{' '}
                  <CustomLink href={EIP_8141_SPEC.href}>
                    {EIP_8141_SPEC.label}
                  </CustomLink>
                </p>
                <LifecycleSection />
                <WalkthroughSections />
                <ProofsSection />
                <DeveloperSections />
                <ProtocolSections />
              </div>
            </article>
          </PrimaryCard>
          <PrimaryCard className="max-md:border-divider max-md:border-t md:mt-4">
            <PqaiGuides
              title="More PQAI guides"
              guides={getOtherPqaiGuides(FRAME_TRANSACTIONS_PATH)}
            />
          </PrimaryCard>
        </main>
      </SideNavLayout>
    </AppLayout>
  )
}
