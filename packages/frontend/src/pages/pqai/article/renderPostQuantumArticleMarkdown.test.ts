import { expect } from 'earl'
import type { PostQuantumSummary } from '~/server/features/post-quantum/getPostQuantumPageData'
import { PQ_TRANSFER_GAS, PQ_TRANSFER_TERMS } from './content/costs'
import { formatGuideDate } from './formatGuideDate'
import { renderPostQuantumArticleMarkdown } from './renderPostQuantumArticleMarkdown'

describe(renderPostQuantumArticleMarkdown.name, () => {
  const summary = {
    projectsByPrimitive: { ECDSA: 12, BN254: 1 },
    projectsNeedingRedeploy: 4,
  } as unknown as PostQuantumSummary
  const markdown = renderPostQuantumArticleMarkdown(
    summary,
    'https://ethbeat.org/pqai',
  )

  it('points site links at the site', () => {
    expect(markdown).toInclude(
      '[Tornado Cash](https://ethbeat.org/privacy/projects/tornado-cash)',
    )
    expect(markdown).not.toInclude('](/')
  })

  it("counts the dashboard's projects for the app patterns", () => {
    expect(markdown).toInclude(
      '**On the dashboard:** 12 affected projects relying on ECDSA',
    )
    expect(markdown).toInclude(
      '**On the dashboard:** 1 affected project relying on BN254',
    )
    // A primitive no affected project uses counts zero, not missing.
    expect(markdown).toInclude(
      '**On the dashboard:** 0 affected projects relying on P-256',
    )
    expect(markdown).toInclude(
      '**On the dashboard:** 4 affected projects needing user migration',
    )
  })
})

describe('post-quantum transfer cost', () => {
  it('adds up its terms at the 64 gas a byte floor', () => {
    expect(PQ_TRANSFER_TERMS.map((term) => term.gas)).toEqual([
      12_000, 368_064, 3_136,
    ])
    expect(PQ_TRANSFER_GAS).toEqual(383_200)
  })
})

describe(formatGuideDate.name, () => {
  it('keeps a date as precise as its source', () => {
    expect(formatGuideDate('2026-12-17')).toEqual('17 Dec 2026')
    expect(formatGuideDate('2027-01')).toEqual('Jan 2027')
    expect(formatGuideDate('2027')).toEqual('2027')
  })
})
