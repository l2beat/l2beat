import { expect } from 'earl'
import { getCollectionEntry } from '~/content/getCollection'
import { RIDING_THE_PRIVATE_LINE_ID } from './paths'
import { FIGURE_IDS, splitArticle } from './splitArticle'

describe(splitArticle.name, () => {
  it('cuts the text at the figure markers', () => {
    expect(
      splitArticle('One.\n\n<!-- figure: scoreboard -->\n\n## Two\n\nThree.\n'),
    ).toEqual([
      { type: 'text', content: 'One.' },
      { type: 'figure', id: 'scoreboard' },
      { type: 'text', content: '## Two\n\nThree.' },
    ])
  })

  it('throws on an unknown figure', () => {
    expect(() => splitArticle('<!-- figure: nope -->')).toThrow(
      'Unknown figure in the article: nope',
    )
  })

  it('finds every figure once in the article', () => {
    const entry = getCollectionEntry(
      'other-publications',
      RIDING_THE_PRIVATE_LINE_ID,
    )
    const figures = splitArticle(entry?.content ?? '').flatMap((part) =>
      part.type === 'figure' ? [part.id] : [],
    )
    expect(figures).toEqual([...FIGURE_IDS])
  })
})
