import { expect } from 'earl'
import MarkdownIt from 'markdown-it'
import { linkSitePlugin } from './linkSitePlugin'

// Why: the icon tells readers which site a link opens, so a wrong one is worse
// than none.
// How: render single links and read the site each one is marked with.
describe(linkSitePlugin.name, () => {
  const markdown = MarkdownIt().use(linkSitePlugin)
  const siteOf = (text: string) =>
    /data-site="([^"]*)"/.exec(markdown.render(text))?.[1]

  it('marks links to known sites', () => {
    expect(siteOf('[code](https://github.com/l2beat/l2beat)')).toEqual('github')
    expect(siteOf('[tx](https://www.etherscan.io/tx/0x1)')).toEqual('etherscan')
    expect(siteOf('[post](https://metisdao.medium.com/x)')).toEqual('medium')
  })

  it('does not mistake other hosts for a known site', () => {
    expect(siteOf('[a](https://github.com.evil.org/x)')).toEqual(undefined)
  })

  it('leaves internal and relative links alone', () => {
    expect(siteOf('[a](/layer2s)')).toEqual(undefined)
    expect(siteOf('[a](#section)')).toEqual(undefined)
  })

  it('leaves linked images alone', () => {
    expect(siteOf('[![alt](/a.png)](https://github.com)')).toEqual(undefined)
  })
})
