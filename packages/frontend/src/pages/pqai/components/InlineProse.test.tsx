import { expect } from 'earl'
import fs from 'fs'
import path from 'path'
import { renderToStaticMarkup } from 'react-dom/server'
import { TooltipProvider } from '~/components/core/tooltip/Tooltip'
import { getProjectPreviews } from '../content/getProjectPreviews'
import { INTERNAL_PROJECT_LINKS } from '../content/projectLinks'
import { InlineProse, ProjectPreviewsProvider } from './InlineProse'

describe(InlineProse.name, () => {
  it('references an existing static icon for every registered internal project', () => {
    const staticDir = path.resolve(__dirname, '../../../../static')
    for (const project of Object.values(INTERNAL_PROJECT_LINKS)) {
      const filePath = path.join(staticDir, project.iconPath)
      expect(fs.existsSync(filePath)).toEqual(true)
    }
  })

  it('builds live previews from ProjectService for every registered project', async () => {
    const previews = await getProjectPreviews({
      getUrl: (u) => u,
      getImage: () => ({ src: '', width: 0, height: 0 }),
    })

    for (const project of Object.values(INTERNAL_PROJECT_LINKS)) {
      const preview = previews[project.href]
      expect(preview).not.toBeNullish()
      expect(preview?.name.length ?? 0).toBeGreaterThan(0)
      expect(preview?.description?.length ?? 0).toBeGreaterThan(0)
      expect(preview?.section).toEqual(project.section)
    }
  })

  it('renders logos and tooltip triggers only for internal project links', () => {
    const html = renderToStaticMarkup(
      <TooltipProvider>
        <ProjectPreviewsProvider
          previews={{
            '/privacy/projects/tornado-cash': {
              href: '/privacy/projects/tornado-cash',
              name: 'Tornado Cash',
              iconUrl: '/static/tornado.hash.png',
              section: 'Privacy',
              description: 'An unconditional privacy pool.',
              meta: [{ label: 'Type', value: 'Pool' }],
            },
          }}
        >
          <InlineProse text="EF [warned](https://example.com) that [Tornado Cash](/privacy/projects/tornado-cash) and [Blobs](/blobs) differ." />
        </ProjectPreviewsProvider>
      </TooltipProvider>,
    )

    expect(html).toInclude(
      '<a target="_blank" rel="noreferrer noopener" class="font-medium transition-colors duration-300 ease-out text-link hover:text-blue-550 underline" href="https://example.com">warned</a>',
    )
    expect(html).toInclude('src="/static/tornado.hash.png"')
    expect(html).toInclude('<span class="underline">Tornado Cash</span>')
    expect(html).toInclude('data-state="closed"')
    expect(html).toInclude('href="/blobs">Blobs</a>')
    expect(html.match(/<img /g)?.length).toEqual(1)
  })
})
