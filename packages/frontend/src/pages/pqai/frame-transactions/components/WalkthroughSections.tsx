import { useState } from 'react'
import { Badge } from '~/components/badge/Badge'
import {
  ArticleSection,
  SourceLinks,
} from '../../article/components/ArticleParts'
import {
  BUILDER_INTRO,
  EOA_TRANSFER,
  EXAMPLE_GROUPS,
  EXAMPLE_SOURCES,
  EXAMPLES_INTRO,
  type FrameExample,
} from '../content/examples'
import { GUIDE_SECTIONS } from '../content/guide'
import { isRelayed } from '../frames'
import { FrameBuilder } from './FrameBuilder'
import { ChoiceButton, ExampleFrames, Paragraphs } from './FrameParts'

/**
 * The worked examples, then the builder. "Edit in the builder" loads the
 * shown example into it: a new key starts the builder afresh from it.
 */
export function WalkthroughSections() {
  const [shown, setShown] = useState(EOA_TRANSFER)
  const [builderSeed, setBuilderSeed] = useState({
    example: EOA_TRANSFER,
    count: 0,
  })

  const editInBuilder = () => {
    setBuilderSeed((seed) => ({ example: shown, count: seed.count + 1 }))
    document
      .getElementById(GUIDE_SECTIONS.builder.id)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <ArticleSection
        id={GUIDE_SECTIONS.examples.id}
        title={GUIDE_SECTIONS.examples.heading}
      >
        <div className="flex flex-col gap-5">
          <Paragraphs>{EXAMPLES_INTRO}</Paragraphs>
          <div className="flex flex-col gap-3 rounded-lg bg-surface-secondary p-3 md:p-4">
            {EXAMPLE_GROUPS.map((group) => (
              // Phones put the category over its examples, wider screens
              // beside them, where wrapped examples stay in their column.
              <div
                key={group.label}
                className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline"
              >
                <span className="shrink-0 font-semibold text-label-value-12 uppercase sm:w-28">
                  {group.label}
                </span>
                <div className="flex min-w-0 flex-wrap gap-1.5">
                  {group.examples.map((example) => (
                    <ChoiceButton
                      key={example.id}
                      selected={example === shown}
                      onClick={() => setShown(example)}
                      className="bg-surface-primary"
                    >
                      {example.short}
                    </ChoiceButton>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Walkthrough example={shown} onEdit={editInBuilder} />
          <SourceLinks sources={EXAMPLE_SOURCES} />
        </div>
      </ArticleSection>
      <ArticleSection
        id={GUIDE_SECTIONS.builder.id}
        title={GUIDE_SECTIONS.builder.heading}
      >
        <div className="flex flex-col gap-5">
          <Paragraphs>{BUILDER_INTRO}</Paragraphs>
          <FrameBuilder key={builderSeed.count} initial={builderSeed.example} />
        </div>
      </ArticleSection>
    </>
  )
}

function Walkthrough({
  example,
  onEdit,
}: {
  example: FrameExample
  onEdit: () => void
}) {
  const relayed = isRelayed(example.frames)
  return (
    <div className="space-y-3">
      {/* Phones put the badge under the title, wider screens beside it. */}
      <div className="flex flex-col items-start gap-1.5 md:flex-row md:items-center md:justify-between md:gap-3">
        <h4 className="font-semibold text-label-value-16 md:text-label-value-18">
          {example.title}
        </h4>
        <Badge
          type={relayed ? 'green' : 'warning'}
          padding="regular"
          className="shrink-0 whitespace-nowrap uppercase"
        >
          {relayed ? 'Public mempool' : 'Private mempool only'}
        </Badge>
      </div>
      <ExampleFrames frames={example.frames} />
      <Paragraphs className="md:text-paragraph-15">
        {example.explanation}
      </Paragraphs>
      <p className="text-paragraph-14">
        <span className="mr-1.5 font-semibold text-brand-deep text-subtitle-12 uppercase">
          Mempool
        </span>
        {example.mempool}
      </p>
      <button
        type="button"
        onClick={onEdit}
        className="h-8 rounded-md bg-brand px-3 font-medium text-label-value-13 text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        Edit this example in the builder
      </button>
    </div>
  )
}
