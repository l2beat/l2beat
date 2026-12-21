import { CustomLink } from '~/components/link/CustomLink'
import { MainPageHeader } from '~/components/MainPageHeader'
import { MathMarkdown } from '~/components/markdown/MathMarkdown'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { GuideHeader } from '../article/components/ArticleParts'
import { getOtherPqaiGuides } from '../guides'
import { PqaiGuides } from '../PqaiGuides'
import { LEANSPHINCS_PATH, PQAI_PATH } from '../pqaiPaths'
import { DepthMap } from './components/DepthMap'
import { InspectedProvider } from './components/Inspected'
import { LevelView } from './components/LevelView'
import { ProgressProvider } from './components/Progress'
import {
  GUIDE_DESCRIPTION,
  GUIDE_TITLE,
  HOW_IT_WORKS,
  INTRO,
  LEVELS,
} from './content'

/** Research's leanSPHINCS guide, level by level, linked from /pqai. */
export function LeanSphincsPage(props: AppLayoutProps) {
  return (
    <AppLayout {...props}>
      <SideNavLayout>
        <main>
          <MainPageHeader description={GUIDE_DESCRIPTION}>
            leanSPHINCS
          </MainPageHeader>
          <PrimaryCard className="max-md:border-divider max-md:border-t">
            <article aria-labelledby="leansphincs-title">
              <GuideHeader
                id="leansphincs-title"
                eyebrow={`Guide${DOT_SEPARATOR}${LEVELS.length} levels`}
                title={GUIDE_TITLE}
              >
                <p className="mt-3 text-label-value-14">
                  Part of <CustomLink href={PQAI_PATH}>PQAI</CustomLink>, the
                  post-quantum readiness dashboard.
                </p>
              </GuideHeader>
              <div className="mt-6 border-divider border-t pt-6">
                <ProgressProvider>
                  <InspectedProvider>
                    <div className="flex flex-col gap-8">
                      <div className="space-y-4 text-pretty text-paragraph-16 md:text-paragraph-18">
                        <MathMarkdown>{INTRO}</MathMarkdown>
                        <p>{HOW_IT_WORKS}</p>
                      </div>
                      <DepthMap levels={LEVELS} />
                    </div>
                    {LEVELS.map((level, i) => (
                      <LevelView
                        key={level.id}
                        level={level}
                        number={i + 1}
                        total={LEVELS.length}
                        next={LEVELS[i + 1]}
                      />
                    ))}
                  </InspectedProvider>
                </ProgressProvider>
              </div>
            </article>
          </PrimaryCard>
          <PrimaryCard className="max-md:border-divider max-md:border-t md:mt-4">
            <PqaiGuides
              title="More PQAI guides"
              guides={getOtherPqaiGuides(LEANSPHINCS_PATH)}
            />
          </PrimaryCard>
        </main>
      </SideNavLayout>
    </AppLayout>
  )
}
