import { Markdown } from '~/components/markdown/Markdown'
import type { CurveVerifyingTxs } from '~/server/features/post-quantum/getCurveVerifyingTxs'
import type { PostQuantumSummary } from '~/server/features/post-quantum/getPostQuantumPageData'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import {
  ARTICLE_SECTIONS,
  ARTICLE_TITLE,
  FURTHER_READING,
} from '../content/prose'
import { TRACKER_UPDATED_AT } from '../content/tracker'
import { formatGuideDate } from '../formatGuideDate'
import { ArticleIntro } from './ArticleIntro'
import { ArticleSection, GuideHeader } from './ArticleParts'
import { GuidanceSection } from './GuidanceSection'
import { NewStackSection } from './NewStackSection'
import { RoadmapSection } from './RoadmapSection'
import { ThreatMapSection } from './ThreatMapSection'

/**
 * Research's guide to the move off elliptic curves, under the dashboard: what
 * breaks, what accounts and apps can do, the replacement stack and where core
 * development stands. Its counts come from the dashboard's data.
 */
export function PostQuantumArticle({
  summary,
  activity,
}: {
  summary: PostQuantumSummary
  activity: CurveVerifyingTxs | undefined
}) {
  return (
    <article aria-labelledby="pqai-guide-title">
      <GuideHeader
        id="pqai-guide-title"
        eyebrow={`Guide${DOT_SEPARATOR}Updated ${formatGuideDate(TRACKER_UPDATED_AT)}`}
        title={ARTICLE_TITLE}
        sections={Object.values(ARTICLE_SECTIONS)}
      />
      <div className="mt-6 border-divider border-t pt-6">
        <ArticleIntro activity={activity} />
        <ThreatMapSection />
        <GuidanceSection summary={summary} />
        <NewStackSection />
        <RoadmapSection />
        <ArticleSection
          id={ARTICLE_SECTIONS.reading.id}
          title={ARTICLE_SECTIONS.reading.title}
        >
          <Markdown ignoreGlossary className="text-paragraph-15">
            {FURTHER_READING.map((item) => `- ${item}`).join('\n')}
          </Markdown>
        </ArticleSection>
      </div>
    </article>
  )
}
