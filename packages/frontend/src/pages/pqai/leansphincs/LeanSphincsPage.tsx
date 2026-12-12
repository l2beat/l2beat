import { CustomLink } from '~/components/link/CustomLink'
import { MainPageHeader } from '~/components/MainPageHeader'
import { Markdown } from '~/components/markdown/Markdown'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import { ArticleCard, ArticleHeader } from '../components/Article'
import { DepthMap } from './components/DepthMap'
import { InspectedProvider } from './components/Inspected'
import { LevelView } from './components/LevelView'
import { ProgressProvider } from './components/Progress'
import { HOW_IT_WORKS, INTRO, LEVELS, SPEC_LINK } from './content'

export function LeanSphincsPage(props: AppLayoutProps) {
  return (
    <AppLayout {...props}>
      <SideNavLayout>
        <main>
          <MainPageHeader>leanSPHINCS</MainPageHeader>
          <ArticleCard
            header={
              <ArticleHeader
                backToHub
                meta={`Guide • ${LEVELS.length} levels`}
                title="How leanSPHINCS works, level by level"
              />
            }
          >
            <ProgressProvider levels={LEVELS.length - 1}>
              <InspectedProvider>
                <Hero />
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
          </ArticleCard>
        </main>
      </SideNavLayout>
    </AppLayout>
  )
}

function Hero() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <Markdown
          ignoreGlossary
          className="text-pretty text-paragraph-16 md:text-paragraph-18"
        >
          {INTRO}
        </Markdown>
        <p className="mt-4 text-pretty text-paragraph-16 md:text-paragraph-18">
          {HOW_IT_WORKS}
        </p>
        <p className="mt-4 text-paragraph-14 text-secondary">
          <CustomLink href={SPEC_LINK.href}>{SPEC_LINK.label}</CustomLink>
        </p>
      </div>
      <DepthMap levels={LEVELS} />
    </div>
  )
}
