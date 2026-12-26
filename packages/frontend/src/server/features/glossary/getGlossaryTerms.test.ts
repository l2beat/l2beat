import { expect } from 'earl'
import { env } from '~/env'
import { getGlossaryTerms } from './getGlossaryTerms'

describe(getGlossaryTerms.name, () => {
  it('reuses the parsed glossary only in production so local edits stay visible', () => {
    const original = env.NODE_ENV
    try {
      env.NODE_ENV = 'production'
      const terms = getGlossaryTerms()
      expect(getGlossaryTerms()).toExactlyEqual(terms)

      env.NODE_ENV = 'development'
      expect(getGlossaryTerms()).toEqual(terms)
      expect(getGlossaryTerms()).not.toExactlyEqual(terms)
    } finally {
      env.NODE_ENV = original
    }
  })
})
