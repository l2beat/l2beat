import { getCollection } from '~/content/getCollection'
import { env } from '~/env'
import type { GlossaryTerm } from '~/utils/markdown/glossaryMatcher'

let cachedTerms: GlossaryTerm[] | undefined

export function getGlossaryTerms(): GlossaryTerm[] {
  // Production ships the glossary with the server. In development edits should
  // appear on the next render without restarting the server.
  if (env.NODE_ENV !== 'production') return readGlossaryTerms()

  cachedTerms ??= readGlossaryTerms()
  return cachedTerms
}

function readGlossaryTerms(): GlossaryTerm[] {
  return getCollection('glossary').map((term) => ({
    id: term.id,
    matches: [term.data.term, ...(term.data.match ?? [])],
    description: term.data.definition,
  }))
}
