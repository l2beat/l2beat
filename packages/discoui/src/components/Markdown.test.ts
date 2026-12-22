import { expect } from 'earl'
import { renderMarkdown } from './Markdown'

describe('renderMarkdown', () => {
  it('escapes raw HTML when HTML is disabled', () => {
    const rendered = renderMarkdown(
      'hello <img src=x onerror=alert(1)> **world**',
      { allowHtml: false },
    )

    expect(rendered).toEqual(
      '<p>hello &lt;img src=x onerror=alert(1)&gt; <strong>world</strong></p>\n',
    )
  })

  it('unwraps file:// links to their label while keeping https links and code spans intact', () => {
    const rendered = renderMarkdown(
      'Calls `deposit` on [TacitBlocksV2.sol](file:///Users/me/TacitBlocksV2.sol#L10-L20), [source](file:///project/Token.sol), [`fn()`](file:///tmp/a.sol), [docs](https://example.com), and `[raw](file:///x)`.',
      { allowHtml: false },
    )

    expect(rendered).toEqual(
      '<p>Calls <code>deposit</code> on TacitBlocksV2.sol, source (<code>Token.sol</code>), <code>fn()</code> (<code>a.sol</code>), <a href="https://example.com" target="_blank" rel="noopener noreferrer">docs</a>, and <code>[raw](file:///x)</code>.</p>\n',
    )
  })
})
