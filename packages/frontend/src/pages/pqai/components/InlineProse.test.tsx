import { expect } from 'earl'
import fs from 'fs'
import path from 'path'
import { renderToStaticMarkup } from 'react-dom/server'
import { INTERNAL_PROJECT_LINKS } from '../content/projectLinks'
import { InlineProse, ProjectIconsProvider } from './InlineProse'

describe(InlineProse.name, () => {
  it('references an existing static icon for every registered internal project', () => {
    const staticDir = path.resolve(__dirname, '../../../../static')
    for (const project of Object.values(INTERNAL_PROJECT_LINKS)) {
      const filePath = path.join(staticDir, project.iconPath)
      expect(fs.existsSync(filePath)).toEqual(true)
    }
  })

  it('renders logos only for internal project links and not external links', () => {
    const html = renderToStaticMarkup(
      <ProjectIconsProvider
        icons={{ '/privacy/projects/tornado-cash': '/static/tornado.hash.png' }}
      >
        <InlineProse text="EF [warned](https://example.com) that [Tornado Cash](/privacy/projects/tornado-cash) and [Blobs](/blobs) differ." />
      </ProjectIconsProvider>,
    )

    expect(html).toInclude(
      '<a target="_blank" rel="noreferrer noopener" class="font-medium transition-colors duration-300 ease-out text-link hover:text-blue-550 underline" href="https://example.com">warned</a>',
    )
    expect(html).toInclude('src="/static/tornado.hash.png"')
    expect(html).toInclude('<span class="underline">Tornado Cash</span>')
    expect(html).toInclude('href="/blobs">Blobs</a>')
    expect(html.match(/<img /g)?.length).toEqual(1)
  })
})
