import { expect } from 'earl'
import { getOtherPqaiGuides, PQAI_GUIDES } from './guides'
import { LEVELS } from './leansphincs/content'
import { FRAME_TRANSACTIONS_PATH, LEANSPHINCS_PATH } from './pqaiPaths'

describe('PQAI_GUIDES', () => {
  it('gives leanSPHINCS its level count', () => {
    const guide = PQAI_GUIDES.find((g) => g.href === LEANSPHINCS_PATH)
    expect(guide?.tag).toEqual(`${LEVELS.length} levels`)
  })
})

describe(getOtherPqaiGuides.name, () => {
  it('leaves out the guide being read', () => {
    expect(
      getOtherPqaiGuides(FRAME_TRANSACTIONS_PATH).map((g) => g.href),
    ).toEqual([LEANSPHINCS_PATH])
  })
})
