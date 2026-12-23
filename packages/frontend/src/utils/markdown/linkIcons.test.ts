import { expect } from 'earl'
import linkFavicons from './linkFavicons.json'
import { getLinkHostname, renderLinkIcon } from './linkIcons'

// Why: an icon tells readers where a link goes, so it must never be another
// site's, and showing it must not tell anyone else what they are reading.
// How: compare the icons of sites that should and should not share one.
describe(renderLinkIcon.name, () => {
  const globe = renderLinkIcon('no-such-site.example')
  const favicon = (domain: string) =>
    `<image href="/link-favicons/${domain}.png" width="16" height="16"/>`

  it('draws the marks in the colour of the link', () => {
    const marks = [
      'ethbeat.org',
      'github.com',
      'etherscan.io',
      'x.com',
      'medium.com',
      'notion.so',
    ].map(renderLinkIcon)

    expect(new Set([...marks, globe]).size).toEqual(marks.length + 1)
    for (const mark of marks) expect(mark).toInclude('fill="currentColor"')
  })

  it('gives a mark to all domains of its site', () => {
    for (const [hostname, site] of [
      ['l2beat.com', 'ethbeat.org'],
      ['forum.ethbeat.org', 'ethbeat.org'],
      ['gist.github.com', 'github.com'],
      ['optimistic.etherscan.io', 'etherscan.io'],
      ['mobile.twitter.com', 'x.com'],
      ['team-303.notion.site', 'notion.so'],
    ] as const) {
      expect(renderLinkIcon(hostname)).toEqual(renderLinkIcon(site))
    }
  })

  it('gives no mark to sites with a similar name', () => {
    for (const hostname of [
      'notgithub.com',
      'github.com.example',
      'netflix.com',
      'com',
    ]) {
      expect(renderLinkIcon(hostname)).toEqual(globe)
    }
  })

  it('uses the favicon we saved, else that of the domain above', () => {
    expect(renderLinkIcon('gov.uniswap.org')).toInclude(
      favicon('gov.uniswap.org'),
    )
    expect(renderLinkIcon('forum.lisk.com')).toInclude(favicon('lisk.com'))
  })

  it('falls back to a globe in the colour of the link', () => {
    expect(globe).toInclude('stroke="currentColor"')
    expect(globe).not.toInclude('<image')
  })

  it('never makes readers contact another site', () => {
    const sites = linkFavicons.map((file) => file.replace(/\.\w+$/, ''))
    for (const hostname of [...sites, 'no-such-site.example']) {
      expect(renderLinkIcon(hostname)).not.toInclude('//')
    }
  })
})

describe(getLinkHostname.name, () => {
  it('reads the site from any form of link', () => {
    expect(getLinkHostname('https://a.org/x?y=https://b.org#z')).toEqual(
      'a.org',
    )
    expect(getLinkHostname('http://user:secret@A.org:8080/')).toEqual('a.org')
    expect(getLinkHostname('//a.org/x')).toEqual('a.org')
    expect(getLinkHostname('https://a.org./')).toEqual('a.org')
  })

  it('takes relative links as links to ETHBEAT', () => {
    expect(getLinkHostname('/stages')).toEqual('ethbeat.org')
    expect(getLinkHostname('../stages#top')).toEqual('ethbeat.org')
  })

  it('returns nothing for links that lead to no page', () => {
    for (const href of ['#a', 'mailto:a@b.org', 'tel:1', '', null, 'https://'])
      expect(getLinkHostname(href)).toEqual(undefined)
  })
})
