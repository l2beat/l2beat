import type MarkdownIt from 'markdown-it'
import type Token from 'markdown-it/lib/token.mjs'

/** Each name has an icon in `styles/link-icons`, wired up in `article.css`. */
const SITE_BY_HOST: Record<string, string> = {
  'github.com': 'github',
  'gist.github.com': 'github',
  'etherscan.io': 'etherscan',
  'x.com': 'x',
  'twitter.com': 'x',
  'discord.com': 'discord',
  'discord.gg': 'discord',
  't.me': 'telegram',
  'youtube.com': 'youtube',
  'youtu.be': 'youtube',
  'medium.com': 'medium',
  'en.wikipedia.org': 'wikipedia',
  'meet.google.com': 'google-meet',
  'docs.google.com': 'google-docs',
  'ethereum.org': 'ethereum',
  'eips.ethereum.org': 'ethereum',
  'blog.ethereum.org': 'ethereum',
}

/**
 * Marks links to well-known sites with `data-site`, so the stylesheet can hint
 * where a link leads. The icons are ours: a favicon service would learn what
 * our readers read.
 */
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

function getLinkSite(href: string | null): string | undefined {
  try {
    // Not URL.canParse: Safari 16 and Chrome below 120 lack it.
    return SITE_BY_HOST[new URL(href ?? '').hostname.replace(/^www\./, '')]
  } catch {
    return undefined // Relative links do not parse.
  }
}

function wrapsImage(tokens: Token[], linkOpenIndex: number): boolean {
  const linkClose = tokens.findIndex(
    (token, index) => index > linkOpenIndex && token.type === 'link_close',
  )
  return tokens
    .slice(linkOpenIndex, linkClose)
    .some((token) => token.type === 'image')
}
