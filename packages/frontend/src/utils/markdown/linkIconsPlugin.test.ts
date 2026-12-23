import { expect } from 'earl'
import { createMarkdown } from './createMarkdown'
import { glossaryPlugin } from './glossaryPlugin'
import { linkIconsPlugin } from './linkIconsPlugin'
import { outLinksPlugin } from './outlinksPlugin'

// Why: articles don't underline links, so the icon has to be on every link that
// leads to another page, and on no other. A favicon's address is built from
// content, so nothing but a hostname may get into it.
// How: render links the way articles do and compare what is in front of them.
describe(linkIconsPlugin.name, () => {
  const markdown = createMarkdown().use(outLinksPlugin).use(linkIconsPlugin)
  const render = (text: string) => markdown.renderInline(text)

  describe('marks', () => {
    const ETHBEAT = iconOf('https://ethbeat.org')
    const GITHUB = iconOf('https://github.com')
    const X = iconOf('https://x.com')
    const MEDIUM = iconOf('https://medium.com')
    const NOTION = iconOf('https://notion.so')

    it('take the colour of the link', () => {
      const marks = [ETHBEAT, GITHUB, X, MEDIUM, NOTION]
      expect(new Set(marks).size).toEqual(marks.length)
      for (const mark of marks) {
        expect(mark).toInclude('<svg width="16" height="16"')
        expect(mark).toInclude('fill="currentColor"')
      }
    })

    it('cover the other domains of a site and its subdomains', () => {
      expect(iconOf('https://www.github.com/l2beat')).toEqual(GITHUB)
      expect(iconOf('https://gist.github.com/x/1')).toEqual(GITHUB)
      expect(iconOf('https://twitter.com/ethbeat')).toEqual(X)
      expect(iconOf('https://mobile.twitter.com/ethbeat')).toEqual(X)
      expect(iconOf('https://blog.medium.com/x')).toEqual(MEDIUM)
      expect(iconOf('https://team-303.notion.site/x')).toEqual(NOTION)
      expect(iconOf('https://l2beat.com/stages')).toEqual(ETHBEAT)
      expect(iconOf('https://forum.ethbeat.org/t/x')).toEqual(ETHBEAT)
    })

    it('are not given to sites with a similar name', () => {
      for (const hostname of [
        'notgithub.com',
        'github.com.example.org',
        'l2beat.github.io',
        'netflix.com',
      ]) {
        expect(iconOf(`https://${hostname}/`)).toEqual(favicon(hostname))
      }
    })

    it('are the same for relative and full links to ETHBEAT', () => {
      expect(iconOf('/publications/stages')).toEqual(ETHBEAT)
      expect(iconOf('/scaling/summary?tab=rollups#top')).toEqual(ETHBEAT)
      expect(iconOf('../stages')).toEqual(ETHBEAT)
    })
  })

  describe('favicons', () => {
    it('are used for any other site, each subdomain having its own', () => {
      expect(iconOf('https://etherscan.io/tx/0x1')).toEqual(
        favicon('etherscan.io'),
      )
      expect(iconOf('http://www.uniswap.org/')).toEqual(
        favicon('www.uniswap.org'),
      )
      expect(iconOf('https://gov.uniswap.org')).toEqual(
        favicon('gov.uniswap.org'),
      )
      expect(iconOf('//example.org/x')).toEqual(favicon('example.org'))
      expect(iconOf('https://éxample.org')).toEqual(
        favicon('xn--xample-9ua.org'),
      )
    })

    it('are asked for by hostname alone', () => {
      expect(
        iconOf('https://user:secret@ETHERSCAN.io:8443/address?a=0x1&b=2#code'),
      ).toEqual(favicon('etherscan.io'))
    })

    it('keep what a hostname smuggles in inside the address', () => {
      // URL accepts both as hostnames
      expect(iconOf('https://a.org"onload="alert(1)')).toEqual(
        favicon('a.org%22onload%3D%22alert%281%29'),
      )
      expect(iconOf('https://a.org&domain=b.org')).toEqual(
        favicon('a.org%26domain%3Db.org'),
      )
    })
  })

  it('goes inside the link, in front of whatever its text starts with', () => {
    const link = `<a href="https://a.org" target="_blank" rel="noreferrer noopener"><span class="article-link-icon" aria-hidden="true">&#8288;${favicon('a.org')}&#8288;</span>`

    expect(render('see [two words](https://a.org).')).toEqual(
      `see ${link}two words</a>.`,
    )
    expect(render('[`code` first](https://a.org)')).toEqual(
      `${link}<code>code</code> first</a>`,
    )
    expect(render('**[bold](https://a.org)**')).toEqual(
      `<strong>${link}bold</a></strong>`,
    )
    expect(render('<https://a.org>')).toEqual(`${link}https://a.org</a>`)
  })

  it('goes after a space that the link starts with', () => {
    expect(render('Karma[ published a post](https://github.com), and')).toEqual(
      `Karma ${render('[published a post](https://github.com)')}, and`,
    )
  })

  it('skips links that lead to no other page', () => {
    for (const href of [
      '#section',
      'mailto:hello@ethbeat.org',
      'tel:+48123456789',
      '',
      'https://',
      'https://a.org<script>',
    ]) {
      expect(render(`[text](${href})`)).toInclude('>text</a>')
      expect(render(`[text](${href})`)).not.toInclude('article-link-icon')
    }
  })

  it('skips linked images', () => {
    for (const content of [
      '![alt](/a.png)',
      '<img src="/a.png">',
      'text and ![alt](/a.png)',
    ]) {
      const html = render(`[${content}](https://a.org)`)
      expect(html).toInclude('<img src="/a.png"')
      expect(html).not.toInclude('article-link-icon')
    }
    // but not the links after them
    expect(
      render('[![alt](/a.png)](https://a.org) [text](https://a.org)'),
    ).toInclude(`${favicon('a.org')}&#8288;</span>text</a>`)
  })

  it('skips glossary terms, whichever plugin comes first', () => {
    for (const md of [
      createMarkdown().use(linkIconsPlugin).use(glossaryPlugin),
      createMarkdown().use(glossaryPlugin).use(linkIconsPlugin),
    ]) {
      const html = md.renderInline('[blob](/glossary#blob?description=Data)')
      expect(html).toInclude('data-link-role="glossary"')
      expect(html).not.toInclude('article-link-icon')
    }
  })

  function iconOf(href: string) {
    const html = render(`[text](${href})`)
    const icon =
      /<span class="article-link-icon" aria-hidden="true">&#8288;(.*)&#8288;<\/span>text/
    return icon.exec(html)?.[1] ?? `no icon in ${html}`
  }
})

function favicon(domain: string) {
  return `<img class="article-link-favicon" src="https://www.google.com/s2/favicons?domain=${domain}&amp;sz=64" width="16" height="16" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="if(this.naturalWidth<=16)this.remove()" onerror="this.remove()">`
}
