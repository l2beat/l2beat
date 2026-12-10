import { useState } from 'react'
import { Badge } from '~/components/badge/Badge'
import { CustomLink } from '~/components/link/CustomLink'
import { Markdown } from '~/components/markdown/Markdown'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { cn } from '~/utils/cn'
import { SectionHeading } from '../../components/SectionHeading'
import { SourceLinks } from '../../components/SourceLinks'
import {
  BUILDER_INTRO,
  EXAMPLE_SOURCES,
  EXAMPLES,
  EXAMPLES_INTRO,
  type FrameExample,
} from '../content'
import { FrameBuilder } from './FrameBuilder'
import { ExampleFrames } from './Tables'

const GROUPS: { label: string; ids: string[] }[] = [
  { label: 'Basics', ids: ['eoa-transfer', 'pq-transfer'] },
  { label: 'Smart accounts', ids: ['deploy', 'batch', 'sponsor'] },
  { label: 'Advanced', ids: ['pay-after', 'app-proof'] },
]

export function ExamplesAndBuilder() {
  const [selectedId, setSelectedId] = useState(EXAMPLES[0]?.id ?? '')
  const [builderSeed, setBuilderSeed] = useState<{
    id: string
    nonce: number
  }>({ id: EXAMPLES[0]?.id ?? '', nonce: 0 })

  const active: FrameExample =
    EXAMPLES.find((e) => e.id === selectedId) ?? (EXAMPLES[0] as FrameExample)
  const isRelayed = active.mempool.startsWith('Relayed')

  const loadIntoBuilder = (id: string) => {
    setBuilderSeed((prev) => ({ id, nonce: prev.nonce + 1 }))
    document
      .getElementById('builder')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <section id="examples" className="mt-8 md:mt-12">
        <SectionHeading title="Walkthroughs" />
        <PrimaryCard className="flex flex-col gap-5">
          <Markdown
            ignoreGlossary
            className="text-paragraph-15 md:text-paragraph-16"
          >
            {EXAMPLES_INTRO}
          </Markdown>

          <div className="flex flex-col gap-3 rounded-lg bg-surface-secondary p-3 md:p-4">
            {GROUPS.map((group) => (
              <div
                key={group.label}
                className="flex flex-wrap items-center gap-1.5"
              >
                <span className="w-28 shrink-0 font-semibold text-label-value-12 text-primary uppercase">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {group.ids.map((id) => {
                    const example = EXAMPLES.find((e) => e.id === id)
                    if (!example) return null
                    const selected = example.id === active.id
                    return (
                      <button
                        key={example.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedId(example.id)}
                        className={cn(
                          'h-8 cursor-pointer rounded-md px-2.5 font-medium text-label-value-13 transition-colors',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                          selected
                            ? 'bg-brand text-white'
                            : 'bg-surface-primary hover:bg-surface-tertiary',
                        )}
                      >
                        {example.short}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div id={active.id} className="space-y-3">
            {/* Phones always put the badge under the title, wider screens
                always beside it, whatever the title's length */}
            <div className="flex flex-col items-start gap-1.5 md:flex-row md:items-center md:justify-between md:gap-3">
              <h3 className="font-semibold text-label-value-16 md:min-w-0 md:text-label-value-18">
                {active.title}
              </h3>
              <Badge
                type={isRelayed ? 'green' : 'warning'}
                padding="regular"
                className="shrink-0 whitespace-nowrap uppercase"
              >
                {isRelayed ? 'Public mempool' : 'Private mempool only'}
              </Badge>
            </div>
            <ExampleFrames example={active} />
            <Markdown
              ignoreGlossary
              className="text-paragraph-15 [&_code]:text-[0.875em]"
            >
              {active.explanation}
            </Markdown>
            <p className="text-paragraph-14">
              <span className="mr-1.5 font-semibold text-(--accent) text-subtitle-12 uppercase">
                Mempool
              </span>
              {active.mempool}{' '}
              <CustomLink href="#mempool">See rules below</CustomLink>
            </p>
            <div>
              <button
                type="button"
                onClick={() => loadIntoBuilder(active.id)}
                className="h-8 cursor-pointer rounded-md bg-brand px-3 font-medium text-label-value-13 text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                Edit this example in the builder
              </button>
            </div>
          </div>

          <SourceLinks sources={EXAMPLE_SOURCES} />
        </PrimaryCard>
      </section>

      <section id="builder" className="mt-8 scroll-mt-4 md:mt-12">
        <SectionHeading title="Build your own" />
        <PrimaryCard className="flex flex-col gap-5">
          <Markdown
            ignoreGlossary
            className="text-paragraph-15 md:text-paragraph-16"
          >
            {BUILDER_INTRO}
          </Markdown>
          <FrameBuilder
            key={`${builderSeed.id}-${builderSeed.nonce}`}
            examples={EXAMPLES}
            initialId={builderSeed.id}
          />
        </PrimaryCard>
      </section>
    </>
  )
}
