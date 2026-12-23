import { Resvg } from '@resvg/resvg-js'
import { imageSize } from 'image-size'
import { contrastRatio } from '~/utils/color'

/** --surface-primary in the dark theme, which articles are on. */
const DARK_PAGE = '#1b1e2a'
/** What WCAG asks of graphics that carry meaning. */
const MIN_CONTRAST = 3
/** Icons that can be made out have 7% and up, those that can't about 1%. */
const MIN_VISIBLE_SHARE = 0.05

const EXTENSIONS = { 'image/png': 'png', 'image/jpeg': 'jpg' } as const

export interface Favicon {
  data: Buffer
  extension: string
}

/** The favicon of exactly this domain, if it has one that we can use. */
export async function fetchFavicon(
  domain: string,
): Promise<Favicon | undefined> {
  const params = new URLSearchParams({ domain, sz: '64' })
  const response = await fetch(`https://www.google.com/s2/favicons?${params}`)
  // Comes with a picture of a globe when Google knows no favicon
  if (response.status === 404) return undefined
  if (!response.ok) {
    throw new Error(`No answer about ${domain}: HTTP ${response.status}`)
  }
  const type = response.headers.get('content-type')
  if (type !== 'image/png' && type !== 'image/jpeg') return undefined
  const data = Buffer.from(await response.arrayBuffer())
  return isVisibleOnDark(data, type)
    ? { data, extension: EXTENSIONS[type] }
    : undefined
}

/**
 * On a dark page only its icon sets a link apart from the text, so one that
 * can't be seen there, like a black shape on nothing, is as good as none.
 */
export function isVisibleOnDark(image: Buffer, type: string): boolean {
  const { width, height } = imageSize(image)
  const href = `data:${type};base64,${image.toString('base64')}`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${DARK_PAGE}"/><image href="${href}" width="${width}" height="${height}"/></svg>`
  const options = { font: { loadSystemFonts: false } }
  const { pixels } = new Resvg(svg, options).render()

  let visible = 0
  for (let i = 0; i < pixels.length; i += 4) {
    const color = `rgb(${pixels[i]}, ${pixels[i + 1]}, ${pixels[i + 2]})`
    if (contrastRatio(color, DARK_PAGE) >= MIN_CONTRAST) visible++
  }
  return visible / (pixels.length / 4) >= MIN_VISIBLE_SHARE
}
