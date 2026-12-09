import { CustomLink } from '~/components/link/CustomLink'
import { MainPageHeader } from '~/components/MainPageHeader'
import { Markdown } from '~/components/markdown/Markdown'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import { READING_COLUMN } from '../layout'
import { DepthMap } from './components/DepthMap'
import { InspectedProvider } from './components/Inspected'
import { LevelView } from './components/LevelView'
import { ProgressProvider } from './components/Progress'
import { HOW_IT_WORKS, INTRO, LEVELS, SPEC_LINK } from './content'

export function LeanSphincsPage(props: AppLayoutProps) {
  return (
    <AppLayout {...props}>
      <SideNavLayout>
        <div className={READING_COLUMN}>
          <MainPageHeader>leanSPHINCS</MainPageHeader>
          <main className="[--accent:var(--color-brand-deep)]">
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
          </main>
        </div>
      </SideNavLayout>
    </AppLayout>
  )
}

function Hero() {
  return (
    <PrimaryCard className="flex flex-col gap-8 md:p-8">
      <div>
        <a
          href="/pqai"
          className="inline-flex items-center gap-1.5 font-semibold text-label-value-13 text-link hover:underline"
        >
          <ArrowRightIcon className="size-3.5 rotate-180 fill-current" />
          Back to Post-quantum, post-AI
        </a>
        <h2 className="mt-2 text-balance font-semibold text-heading-28 md:text-heading-36">
          How leanSPHINCS works, level by level
        </h2>
        <Markdown
          ignoreGlossary
          className="mt-3 text-pretty text-paragraph-16 md:text-paragraph-18"
        >
          {INTRO}
        </Markdown>
        <p className="mt-3 text-paragraph-15 md:text-paragraph-16">
          {HOW_IT_WORKS}
        </p>
        <p className="mt-3 text-paragraph-14 text-secondary">
          <CustomLink href={SPEC_LINK.href}>{SPEC_LINK.label}</CustomLink>
        </p>
      </div>
      <DepthMap levels={LEVELS} />
    </PrimaryCard>
  )
}
