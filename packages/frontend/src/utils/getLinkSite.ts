/** Each name has an icon in `styles/link-icons`, wired up in `link-icons.css`. */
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
 * The well-known site a link leads to. Set it as the link's `data-site`, and
 * the stylesheet hints at the site with an icon. The icons are ours: a favicon
 * service would learn what our readers read.
 */
export function getLinkSite(href: string | null): string | undefined {
  try {
    // Not URL.canParse: Safari 16 and Chrome below 120 lack it.
    return SITE_BY_HOST[new URL(href ?? '').hostname.replace(/^www\./, '')]
  } catch {
    return undefined // Relative links do not parse.
  }
}
