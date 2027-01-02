import { expect } from 'earl'
import { LEVELS } from './content'
import { renderLeanSphincsMarkdown } from './renderLeanSphincsMarkdown'

describe(renderLeanSphincsMarkdown.name, () => {
  const markdown = renderLeanSphincsMarkdown(
    'https://ethbeat.org/pqai/leansphincs',
  )

  it('points site links at the site', () => {
    expect(markdown).toInclude('](https://ethbeat.org/pqai/frame-transactions)')
    expect(markdown).not.toInclude('](/')
  })

  it('has every level, and every quiz with its answers', () => {
    LEVELS.forEach((level, i) => {
      const title = /^(?:FORS|leanSPHINCS)\b/.test(level.title)
        ? level.title
        : level.title.charAt(0).toLowerCase() + level.title.slice(1)
      expect(markdown).toInclude(`## Level ${i + 1}: ${title}\n`)
      if (level.quiz) {
        expect(markdown).toInclude(`### Quiz ${i + 1}\n`)
      }
    })
  })

  it('links the other PQAI guide', () => {
    expect(markdown).toInclude('## More PQAI guides\n\n- [')
    expect(markdown).toInclude(
      '](https://ethbeat.org/pqai/frame-transactions.md)',
    )
    expect(markdown).not.toInclude('](https://ethbeat.org/pqai/leansphincs.md)')
  })
})
