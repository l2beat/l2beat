import { Markdown } from '~/components/markdown/Markdown'
import { ChevronIcon } from '~/icons/Chevron'
import { POST_QUANTUM_METHODOLOGY } from '../postQuantumMethodology'

/**
 * Where every figure on the page comes from, so each one can be checked.
 * Closed until asked for, at the page's foot. A <details>, as in the guide,
 * so the page loads no collapsible of its own (see `ExpandableList`).
 */
export function PostQuantumMethodology() {
  return (
    <details className="group">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-details-marker]:hidden">
        <h2
          id="pqai-methodology"
          className="font-semibold text-heading-20 leading-6 tracking-[-0.01em]"
        >
          Methodology
        </h2>
        <ChevronIcon className="group-open:-rotate-180 size-4 shrink-0 fill-secondary transition-transform duration-200" />
      </summary>
      <section
        aria-labelledby="pqai-methodology"
        className="mt-4 flex flex-col gap-4"
      >
        {POST_QUANTUM_METHODOLOGY.map((block) => (
          <div key={block.title}>
            <h3 className="font-semibold text-label-value-16">{block.title}</h3>
            <Markdown ignoreGlossary className="mt-2 text-paragraph-15">
              {block.body}
            </Markdown>
          </div>
        ))}
      </section>
    </details>
  )
}
