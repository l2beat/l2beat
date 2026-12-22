import { expect } from 'earl'
import { EXAMPLES } from './content/examples'
import { GUIDE_SECTIONS } from './content/guide'
import { renderFrameTransactionsMarkdown } from './renderFrameTransactionsMarkdown'

describe(renderFrameTransactionsMarkdown.name, () => {
  const markdown = renderFrameTransactionsMarkdown(
    'https://ethbeat.org/pqai/frame-transactions',
  )

  it('points site links at the site', () => {
    expect(markdown).toInclude('](https://ethbeat.org/pqai#new-stack)')
    expect(markdown).not.toInclude('](/')
  })

  it('has every section but the builder, and every example', () => {
    for (const [key, section] of Object.entries(GUIDE_SECTIONS)) {
      if (key === 'builder') {
        expect(markdown).not.toInclude(`## ${section.heading}\n`)
      } else {
        expect(markdown).toInclude(`## ${section.heading}\n`)
      }
    }
    for (const example of EXAMPLES) {
      expect(markdown).toInclude(`### ${example.title}\n`)
    }
  })

  it('links the other PQAI guide', () => {
    expect(markdown).toInclude('## More PQAI guides\n\n- [')
    expect(markdown).toInclude('](https://ethbeat.org/pqai/leansphincs.md)')
    expect(markdown).not.toInclude(
      '](https://ethbeat.org/pqai/frame-transactions.md)',
    )
  })
})
