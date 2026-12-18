import { Markdown } from '~/components/markdown/Markdown'
import {
  ArticleSection,
  GuideTable,
  Prose,
  SourceLinks,
} from '../../article/components/ArticleParts'
import { GUIDE_SECTIONS } from '../content/guide'
import {
  CONTRACT_VERIFIERS,
  PROOF_RATIONALE,
  PROOF_SOURCES,
  PROOFS_INTRO,
  PROTOCOL_VERIFIERS_NOTE,
  PROTOCOL_VERIFIERS_TABLE,
} from '../content/proofs'
import { Paragraphs } from './FrameParts'

export function ProofsSection() {
  const section = GUIDE_SECTIONS.proofs
  return (
    <ArticleSection id={section.id} title={section.heading}>
      <div className="flex flex-col gap-5">
        <Paragraphs>{PROOFS_INTRO}</Paragraphs>
        <div>
          <GuideTable
            {...PROTOCOL_VERIFIERS_TABLE}
            minWidth="min-w-[640px]"
            numericFrom={4}
          />
          <div className="mt-2 text-paragraph-14 text-secondary">
            <Prose>{PROTOCOL_VERIFIERS_NOTE}</Prose>
          </div>
        </div>
        <Paragraphs>{CONTRACT_VERIFIERS}</Paragraphs>
        <div>
          <h4 className="mb-3 font-semibold text-label-value-16">
            Design rationale
          </h4>
          <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
            {PROOF_RATIONALE.map((item) => (
              <li key={item.title}>
                <h5 className="font-semibold text-label-value-15">
                  {item.title}
                </h5>
                <Markdown
                  ignoreGlossary
                  className="mt-1 text-paragraph-14 [&_code]:text-[0.875em]"
                >
                  {item.body}
                </Markdown>
              </li>
            ))}
          </ul>
        </div>
        <SourceLinks sources={PROOF_SOURCES} />
      </div>
    </ArticleSection>
  )
}
