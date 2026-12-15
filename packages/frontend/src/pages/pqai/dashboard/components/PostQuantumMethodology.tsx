import { Markdown } from '~/components/markdown/Markdown'
import { POST_QUANTUM_METHODOLOGY } from '../postQuantumMethodology'

/** Where every figure above comes from, so each one can be checked. */
export function PostQuantumMethodology() {
  return (
    <section aria-labelledby="pqai-methodology" className="flex flex-col gap-4">
      <h2
        id="pqai-methodology"
        className="font-semibold text-heading-20 leading-6 tracking-[-0.01em]"
      >
        Methodology
      </h2>
      {POST_QUANTUM_METHODOLOGY.map((block) => (
        <div key={block.title}>
          <h3 className="font-semibold text-label-value-16">{block.title}</h3>
          <Markdown ignoreGlossary className="mt-2 text-paragraph-15">
            {block.body}
          </Markdown>
        </div>
      ))}
    </section>
  )
}
