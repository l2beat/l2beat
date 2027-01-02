import { expect } from 'earl'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { identityManifest as manifest } from '~/test/identityManifest'
import { getMetadata } from './getMetadata'
import { Head } from './Head'

// Method: build metadata the way page data fetchers do and render the real
// <Head> to static HTML, then read back what a crawler or agent looks for:
// the JSON-LD scripts and the alternate link to the markdown version.
describe(Head.name, () => {
  it('renders every structured data block as a JSON-LD script', () => {
    const metadata = getMetadata(manifest, {
      name: 'FAQ',
      url: '/faq',
      openGraph: { image: '/meta-images/og.png' },
      structuredData: () => [{ '@type': 'FAQPage' }],
    })

    const html = renderToStaticMarkup(
      createElement(Head, { manifest, metadata }),
    )

    expect(readJsonLd(html)).toEqual(
      metadata.structuredData.map((data) => ({
        '@context': 'https://schema.org',
        ...data,
      })),
    )
  })

  it('keeps text from closing the script tag early', () => {
    const metadata = getMetadata(manifest, {
      name: 'FAQ',
      url: '/faq',
      openGraph: { image: '/meta-images/og.png' },
      structuredData: () => [
        { '@type': 'Answer', text: '</script><script>alert(1)</script>' },
      ],
    })

    const html = renderToStaticMarkup(
      createElement(Head, { manifest, metadata }),
    )

    expect(html).not.toInclude('<script>alert(1)')
    expect(readJsonLd(html)[1]).toEqual({
      '@context': 'https://schema.org',
      ...metadata.structuredData[1],
    })
  })

  it('links the markdown alternate of project and list pages', () => {
    for (const url of ['/layer2s/projects/arbitrum', '/layer2s/summary']) {
      expect(renderHead(url)).toInclude(
        `<link rel="alternate" type="text/markdown" href="https://ethbeat.org${url}.md"/>`,
      )
    }
  })

  it('links the alternate of the page, whatever its query', () => {
    expect(renderHead('/layer2s/projects/arbitrum?update=1')).toInclude(
      'href="https://ethbeat.org/layer2s/projects/arbitrum.md"',
    )
  })

  it('has no markdown alternate on pages without a markdown version', () => {
    expect(renderHead('/faq')).not.toInclude('text/markdown')
  })

  // Every page pays for each preloaded file, and Chrome ignores the infinity
  // face unless it covers the same weights as the latin one.
  it('serves Roboto as one preloaded file, with a matching infinity face', () => {
    const html = renderHead('/faq')

    const preloads = [
      ...html.matchAll(/<link rel="preload" href="([^"]*roboto[^"]*)"/g),
    ].map(([, href]) => href)
    expect(preloads).toEqual(['/fonts/roboto/roboto-v51-latin.woff2'])

    const faces = [...html.matchAll(/@font-face \{[^}]*\}/g)]
      .map(([face]) => face)
      .filter((face) => face.includes("font-family: 'Roboto'"))
      .map((face) => ({
        file: face.match(/url\('([^']*)'\)/)?.[1],
        weight: face.match(/font-weight: ([^;]*);/)?.[1],
      }))
    expect(faces).toEqual([
      { file: '/fonts/roboto/roboto-v51-latin.woff2', weight: '100 900' },
      { file: '/fonts/roboto/roboto-v51-infinity.woff2', weight: '100 900' },
    ])
  })

  function renderHead(url: string) {
    const metadata = getMetadata(manifest, {
      url,
      openGraph: { image: '/meta-images/og.png' },
    })
    return renderToStaticMarkup(createElement(Head, { manifest, metadata }))
  }
})

function readJsonLd(html: string): unknown[] {
  const scripts = html.matchAll(
    /<script type="application\/ld\+json">(.*?)<\/script>/g,
  )
  return [...scripts].map(([, json]) => JSON.parse(json ?? ''))
}
