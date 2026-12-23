import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import { GLOBE_ICON_PATH } from '~/icons/Globe'
import { GITHUB_ICON_PATH } from '~/icons/products/Github'
import { MEDIUM_ICON_PATH } from '~/icons/products/Medium'
import { X_ICON_PATH } from '~/icons/products/X'
import linkFavicons from './linkFavicons.json'

/**
 * ETHBEAT, and the few sites whose favicon looks poor on a dark page or, as
 * for Notion's workspaces, is missing. They are drawn in the link's colour.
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
    domains: ['etherscan.io'],
    viewBox: '0 0 123 123',
    path: 'M25.8 58.4C25.8 57.7 25.9 57.1 26.2 56.4C26.4 55.8 26.8 55.2 27.3 54.8C27.8 54.3 28.4 53.9 29 53.6C29.6 53.4 30.3 53.2 31 53.2L39.5 53.3C40.9 53.3 42.2 53.8 43.2 54.8C44.2 55.8 44.7 57.1 44.7 58.4V90.9C45.7 90.6 46.9 90.3 48.3 90C49.2 89.7 50 89.2 50.7 88.5C51.3 87.7 51.6 86.8 51.6 85.8V45.5C51.6 44.2 52.1 42.9 53.1 41.9C54.1 40.9 55.4 40.4 56.7 40.4H65.3C66.7 40.4 68 40.9 69 41.9C70 42.9 70.5 44.2 70.5 45.5V82.9C70.5 82.9 72.7 82 74.8 81.1C75.5 80.8 76.2 80.3 76.7 79.5C77.1 78.8 77.4 78 77.4 77.2V32.7C77.4 31.3 77.9 30 78.9 29C79.9 28 81.2 27.5 82.6 27.5H91.2C92.5 27.5 93.8 28 94.8 29C95.8 30 96.3 31.3 96.3 32.7V69.3C103.8 63.9 111.3 57.4 117.3 49.6C118.2 48.5 118.8 47.1 119 45.7C119.2 44.3 119.1 42.9 118.7 41.5C115.9 33.5 111.5 26.2 105.7 20.1C100 13.9 93 9 85.3 5.6C77.6 2.3 69.2 0.6 60.8 0.7C52.4 0.8 44.1 2.7 36.5 6.2C28.8 9.7 22 14.7 16.3 21C10.7 27.3 6.4 34.7 3.8 42.8C1.2 50.8 0.3 59.3 1.1 67.7C1.9 76.1 4.5 84.3 8.6 91.6C9.3 92.9 10.4 93.9 11.7 94.5C12.9 95.2 14.4 95.5 15.8 95.3C17.4 95.2 19.4 95 21.8 94.7C22.8 94.6 23.7 94.1 24.4 93.3C25.1 92.6 25.5 91.6 25.5 90.5L25.8 58.4ZM25.6 110.1C34.7 116.7 45.4 120.6 56.6 121.5C67.8 122.4 79 120.1 89 115C99 109.9 107.4 102.1 113.2 92.6C119.1 83 122.2 72 122.2 60.7C122.2 59.3 122.1 58 122 56.6C99.8 89.7 58.8 105.2 25.6 110.1',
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

/** Files in static/link-favicons by site, see scripts/link-favicons. */
const FAVICONS: ReadonlyMap<string, string> = new Map(
  linkFavicons.map((file) => [file.replace(/\.\w+$/, ''), file]),
)

/**
 * The icon of a site, as HTML: its mark, else its favicon, else a globe. A
 * subdomain without one of its own gets that of the domain it belongs to.
 *
 * Favicons are ours to serve: asking a third party for them would tell it who
 * reads what. They are drawn in an svg, like the rest, since Chrome's search
 * in page finds no phrase that has an img in the middle.
 */
export function renderLinkIcon(hostname: string): string {
  const mark = findMark(hostname)
  if (mark) {
    return svg(
      mark.viewBox,
      `<path fill="currentColor" fill-rule="evenodd" d="${mark.path}"/>`,
    )
  }
  const domain = getDomains(hostname).find((domain) => FAVICONS.has(domain))
  if (domain) {
    return svg(
      '0 0 16 16',
      `<image href="/link-favicons/${FAVICONS.get(domain)}" width="16" height="16"/>`,
      'article-link-favicon',
    )
  }
  return svg(
    '0 0 16 16',
    `<path fill="none" stroke="currentColor" d="${GLOBE_ICON_PATH}"/>`,
  )
}

export function findMark(hostname: string) {
  const domains = getDomains(hostname)
  return MARKS.find((mark) => mark.domains.some((d) => domains.includes(d)))
}

/** A site and the domains it belongs to: forum.lisk.com, lisk.com. */
export function getDomains(hostname: string): string[] {
  const labels = hostname.split('.')
  return labels.slice(0, -1).map((_, i) => labels.slice(i).join('.'))
}

/** The site a link leads to, unless it stays on the page or opens an app. */
export function getLinkHostname(href: string | null | undefined) {
  if (!href || href.startsWith('#')) return undefined
  try {
    const url = new URL(href, PRODUCTION_ORIGIN)
    if (!/^https?:$/.test(url.protocol)) return undefined
    return url.hostname.replace(/\.$/, '')
  } catch {
    return undefined
  }
}

function svg(viewBox: string, content: string, className = '') {
  return `<svg class="${`article-link-icon ${className}`.trim()}" width="16" height="16" viewBox="${viewBox}" aria-hidden="true">${content}</svg>`
}
