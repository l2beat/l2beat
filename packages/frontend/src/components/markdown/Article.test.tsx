import { expect } from 'earl'
import { renderToStaticMarkup } from 'react-dom/server'
import { Article } from './Article'

// Why: every publication, changelog entry and framework page renders its text
// through this component, so its links must come out complete.
// How: render an article on the server and look at the HTML of its links.
describe(Article.name, () => {
  it('puts an icon in front of links and opens outside ones in a new tab', () => {
    const html = renderToStaticMarkup(
      <Article>
        {'[code](https://github.com/x), [stages](/stages), [top](#top)'}
      </Article>,
    )

    expect(html).toInclude(
      '<a href="https://github.com/x" target="_blank" rel="noreferrer noopener"><span class="article-link-icon" aria-hidden="true">&#8288;<svg',
    )
    expect(html).toInclude(
      '<a href="/stages"><span class="article-link-icon" aria-hidden="true">&#8288;<svg',
    )
    expect(html).toInclude('<a href="#top">top</a>')
  })
})
