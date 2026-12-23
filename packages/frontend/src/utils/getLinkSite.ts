/** Each name has an icon in `styles/link-icons`, wired up in `link-icons.css`. */
const SITE_BY_DOMAIN = new Map([
  ['ethbeat.org', 'ethbeat'],
  ['l2beat.com', 'ethbeat'],
  ['github.com', 'github'],
  ['etherscan.io', 'etherscan'],
  ['x.com', 'x'],
  ['twitter.com', 'x'],
  ['discord.com', 'discord'],
  ['discord.gg', 'discord'],
  ['t.me', 'telegram'],
  ['youtube.com', 'youtube'],
  ['youtu.be', 'youtube'],
  ['medium.com', 'medium'],
  ['wikipedia.org', 'wikipedia'],
  ['meet.google.com', 'google-meet'],
  ['docs.google.com', 'google-docs'],
  ['ethereum.org', 'ethereum'],
])

/**
 * The well-known site a link leads to, subdomains included. Set it as the
 * link's `data-site`, and the stylesheet hints at the site with an icon. The
 * icons are ours: a favicon service would learn what our readers read.
 */
export function getLinkSite(href: string | null): string | undefined {
  for (let domain = getHostname(href); domain; domain = getParent(domain)) {
    const site = SITE_BY_DOMAIN.get(domain)
    if (site) return site
  }
}

function getHostname(href: string | null): string | undefined {
  try {
    // Not URL.canParse: Safari 16 and Chrome below 120 lack it.
    return new URL(href ?? '').hostname
  } catch {
    return undefined // Relative links do not parse.
  }
}

/** `metisdao.medium.com` gives `medium.com`. */
function getParent(domain: string): string {
  return domain.split('.').slice(1).join('.')
}
