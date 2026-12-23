import type MarkdownIt from 'markdown-it'
import type Token from 'markdown-it/lib/token.mjs'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import { GITHUB_ICON_PATH } from '~/icons/products/Github'
import { MEDIUM_ICON_PATH } from '~/icons/products/Medium'
import { X_ICON_PATH } from '~/icons/products/X'

/**
 * Puts the icon of the site a link leads to in front of its text: one of the
 * MARKS in the link's own colour, or else the site's favicon.
 *
 * Links within ETHBEAT get its mark too, relative or not. Articles don't
 * underline links, so without an icon only the colour would tell them apart.
 * Links that lead to no other page (#section, mailto:, tel:) get none, and
 * neither do glossary terms or linked images.
 */
export function linkIconsPlugin(md: MarkdownIt) {
  const defaultRender =
    md.renderer.rules.link_open ??
    ((tokens, index, options, _env, self) =>
      self.renderToken(tokens, index, options))

  md.renderer.rules.link_open = (tokens, index, options, env, self) => {
    // First, since the glossary plugin marks its links while rendering them
    const link = defaultRender(tokens, index, options, env, self)
    const token = tokens[index]
    if (
      token?.attrGet('data-link-role') === 'glossary' ||
      wrapsImage(tokens, index)
    ) {
      return link
    }
    const hostname = getHostname(token?.attrGet('href'))
    if (!hostname) return link

    const space = takeLeadingSpace(tokens[index + 1])
    const icon = renderMark(hostname) ?? renderFavicon(hostname, md)
    // Browsers may end a line on either side of an image. The word joiners
    // prevent that, so lines break where they would without the icon: not
    // between it and the link's first word, nor after a bracket before it.
    return `${space}${link}<span class="article-link-icon" aria-hidden="true">&#8288;${icon}&#8288;</span>`
  }
}

/**
 * Some links start with a space, as in "Karma[ published a post](…)". It has to
 * go before the icon, which would otherwise stick to the word before the link.
 */
function takeLeadingSpace(token: Token | undefined) {
  if (token?.type !== 'text') return ''
  const text = token.content.trimStart()
  const space = token.content.slice(0, token.content.length - text.length)
  token.content = text
  return space
}

/**
 * ETHBEAT, and the few sites whose favicon looks poor on a dark page or, as
 * for Notion's workspaces, is missing. Subdomains count too. Any other site
 * works without being listed.
 */
const MARKS = [
  {
    domains: ['ethbeat.org', 'l2beat.com'],
    viewBox: '0 -29.5 501 501',
    // The logo's heart minus its letters. They reach past the heart's edge, so
    // drawing both as one even-odd path would paint the parts outside it.
    path: 'M399 293C361 338 327 372 327 372C304 394 271 430 243 442C216 418 179 386 142 350C151 349 158 347 163 346C170 344 189 336 181 326C171 312 138 324 123 320C118 310 117 265 118 252C129 245 174 245 178 230C181 213 126 221 117 220C113 209 111 131 118 124C128 115 164 118 169 103C170 98 163 94 159 93C141 88 93 98 77 108C71 112 64 118 62 125C53 151 58 219 62 265C31 227 8 190 2 157C-15 68 95 11 171 27C215 37 215 51 243 77C249 71 253 63 259 56C280 33 307 14 337 6C421 -19 506 38 501 130C499 157 475 197 445 237C447 188 449 121 447 107C446 89 447 61 425 54C410 50 399 62 396 75C394 107 401 176 397 192C383 195 369 194 355 196C354 170 360 120 355 99C352 89 342 79 331 82C308 88 308 113 306 132C303 156 304 179 303 202C302 230 292 287 303 312C316 342 346 325 350 289C351 270 352 250 354 231C364 228 375 228 397 228C399 250 394 270 397 287C397 289 398 291 399 293ZM201 160C187 157 158 170 150 155C143 142 167 138 174 136C203 128 245 113 274 111C302 109 292 131 275 139C267 143 258 144 250 149C245 174 252 210 253 236C254 262 254 286 255 311C256 341 265 388 232 388C200 388 206 338 204 315C203 290 204 172 201 160Z',
  },
  {
    domains: ['github.com'],
    viewBox: '0 0 24 24',
    path: GITHUB_ICON_PATH,
  },
  {
    domains: ['x.com', 'twitter.com'],
    viewBox: '0 0 24 24',
    path: X_ICON_PATH,
  },
  {
    domains: ['medium.com'],
    viewBox: '0 0 24 15',
    path: MEDIUM_ICON_PATH,
  },
  {
    domains: ['notion.so', 'notion.site'],
    viewBox: '0 0 24 24',
    path: 'M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z',
  },
]

function renderMark(hostname: string) {
  const mark = MARKS.find(({ domains }) =>
    domains.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
    ),
  )
  if (!mark) return undefined
  return `<svg width="16" height="16" viewBox="${mark.viewBox}" fill="currentColor"><path fill-rule="evenodd" d="${mark.path}"/></svg>`
}

/**
 * Google serves the favicon of any site. It sees the reader's IP address and
 * the hostname, but no referrer, so not which page they are on.
 *
 * For a site it has no favicon of, it sends a 404 with a 16px globe, which
 * browsers draw like any other image. So an icon that small is removed, as one
 * that fails to load is. A real one would look blurry at this size anyway.
 *
 * The handlers are inline because icons load, and fail, before React does.
 */
function renderFavicon(hostname: string, md: MarkdownIt) {
  // Shown at 16 to 28px, so 64 keeps it sharp on high-density screens
  const params = new URLSearchParams({ domain: hostname, sz: '64' })
  const src = `https://www.google.com/s2/favicons?${params}`
  return `<img class="article-link-favicon" src="${md.utils.escapeHtml(src)}" width="16" height="16" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="if(this.naturalWidth<=16)this.remove()" onerror="this.remove()">`
}

/** The site a link leads to, unless it stays on the page or opens an app. */
function getHostname(href: string | null | undefined) {
  if (!href || href.startsWith('#')) return undefined
  try {
    const url = new URL(href, PRODUCTION_ORIGIN)
    return /^https?:$/.test(url.protocol) ? url.hostname : undefined
  } catch {
    return undefined
  }
}

function wrapsImage(tokens: Token[], openIndex: number) {
  const closeIndex = tokens.findIndex(
    (token, index) => index > openIndex && token.type === 'link_close',
  )
  return tokens
    .slice(openIndex, closeIndex)
    .some(
      (token) =>
        token.type === 'image' ||
        (token.type === 'html_inline' && /^<img\b/i.test(token.content)),
    )
}
