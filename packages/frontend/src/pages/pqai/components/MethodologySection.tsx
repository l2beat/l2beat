import { Markdown } from '~/components/markdown/Markdown'
import { ChevronIcon } from '~/icons/Chevron'
import { METHODOLOGY } from '../content/prose'
import { GuideCard } from './GuideSection'

export function MethodologySection() {
  return (
    <GuideCard id="methodology" className="p-0 md:p-0">
      <div>
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 marker:hidden md:p-6 [&::-webkit-details-marker]:hidden">
            <h2 className="font-semibold text-heading-20 md:text-heading-24">
              How we measure
            </h2>
            <ChevronIcon className="size-4 shrink-0 fill-secondary transition-transform group-open:rotate-180" />
          </summary>
          <div className="grid gap-6 px-4 pb-5 md:px-6 md:pb-6 lg:grid-cols-2">
            {METHODOLOGY.map((block) => (
              <div key={block.title}>
                <h3 className="font-semibold text-label-value-16">
                  {block.title}
                </h3>
                <Markdown
                  ignoreGlossary
                  className="mt-2 text-paragraph-15 md:text-paragraph-16"
                >
                  {block.body}
                </Markdown>
              </div>
            ))}
          </div>
        </details>
      </div>
    </GuideCard>
  )
}
