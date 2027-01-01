import { expect } from 'earl'
import { renderToString } from 'react-dom/server'
import { DiscoUiBanner } from './DiscoUiBanner'

/**
 * Why: every page holds a desktop and a mobile banner far below the fold, and
 * shows only one. Loaded eagerly, both compete with what is on screen.
 * How: render as the server does. React adds a preload to the HTML for every
 * image that is not lazy, so its absence proves the browser is not told early.
 */
describe(DiscoUiBanner.name, () => {
  it('loads neither banner until the reader gets near', () => {
    const html = renderToString(
      <DiscoUiBanner
        href="https://disco.example"
        images={{ desktop: '/desktop.png', mobile: '/mobile.png' }}
      />,
    )

    const images = html.match(/<img[^>]*>/g) ?? []
    expect(images.map((tag) => tag.includes('loading="lazy"'))).toEqual([
      true,
      true,
    ])
    expect(html).not.toInclude('rel="preload"')
  })
})
