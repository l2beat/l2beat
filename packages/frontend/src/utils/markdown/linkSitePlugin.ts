import type MarkdownIt from 'markdown-it'
import type Token from 'markdown-it/lib/token.mjs'
import { getLinkSite } from '../getLinkSite'

/** Marks links to well-known sites, so they get the site's icon. */
export function linkSitePlugin(md: MarkdownIt) {
  md.core.ruler.push('link_site', (state) => {
    for (const { children } of state.tokens) {
      children?.forEach((token, index) => {
        if (token.type !== 'link_open' || wrapsImage(children, index)) return
        const site = getLinkSite(token.attrGet('href'))
        if (site) token.attrSet('data-site', site)
      })
    }
  })
}

function wrapsImage(tokens: Token[], linkOpenIndex: number): boolean {
  const linkClose = tokens.findIndex(
    (token, index) => index > linkOpenIndex && token.type === 'link_close',
  )
  return tokens
    .slice(linkOpenIndex, linkClose)
    .some((token) => token.type === 'image')
}
