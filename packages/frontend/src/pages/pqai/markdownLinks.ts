import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import { link } from '~/server/markdown/markdown'
import type { Source } from './content/sources'

export function sources(list: Source[]) {
  return list.length === 0 ? '' : `Sources: ${linkList(list)}`
}

export function linkList(list: Source[]) {
  return list.map((s) => link(s.label, absoluteLinks(s.href))).join(', ')
}

/** Site-relative links in the shared prose point at production in the markdown. */
export function absoluteLinks(text: string) {
  return text
    .replaceAll('](/', `](${PRODUCTION_ORIGIN}/`)
    .replace(/^\/(?!\/)/, `${PRODUCTION_ORIGIN}/`)
}
