import { expect } from 'earl'
import { PQAI_GUIDES } from './guides'
import { LEVELS } from './leansphincs/content'
import { LEANSPHINCS_PATH } from './pqaiPaths'

describe('PQAI_GUIDES', () => {
  it('gives leanSPHINCS its level count', () => {
    const guide = PQAI_GUIDES.find((g) => g.href === LEANSPHINCS_PATH)
    expect(guide?.tag).toEqual(`${LEVELS.length} levels`)
  })
})
