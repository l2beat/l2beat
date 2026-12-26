import { expect } from 'earl'
import { renderToString } from 'react-dom/server'
import { DiagramImage } from './DiagramImage'

const LIGHT = { src: '/light.png', width: 1272, height: 1073 }
const DARK = { src: '/dark.png', width: 1272, height: 1073 }

/**
 * Why: diagrams weigh up to 1.7 MB and sit far down project pages, so they
 * must not compete with what the reader sees first.
 * How: render as the server does. React adds a preload to the HTML for every
 * image that is not lazy, so its absence proves the browser is not told early.
 */
describe(DiagramImage.name, () => {
  it('loads neither theme variant until the reader gets near', () => {
    const html = renderDiagram()

    expect(
      imageTags(html).map((tag) => tag.includes('loading="lazy"')),
    ).toEqual([true, true])
    expect(html).not.toInclude('rel="preload"')
  })

  // Without a size, a late image pushes down the text the reader is on.
  it('reserves the space of the image before it loads, or if it fails to', () => {
    for (const tag of imageTags(renderDiagram())) {
      expect(tag).toInclude(
        'width="1272"',
        'height="1073"',
        'aspect-ratio:1272 / 1073',
      )
    }
  })
})

function renderDiagram() {
  return renderToString(
    <DiagramImage
      diagram={{ caption: 'A diagram', src: { light: LIGHT, dark: DARK } }}
    />,
  )
}

function imageTags(html: string) {
  return html.match(/<img[^>]*>/g) ?? []
}
