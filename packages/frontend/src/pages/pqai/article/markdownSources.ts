import { link, table } from '~/server/markdown/markdown'
import type { Source } from './content/sources'
import type { TableData } from './content/table'

/** A "Sources:" line for the guides' markdown, empty without sources. */
export function sources(list: Source[]) {
  return list.length === 0 ? '' : `Sources: ${linkList(list)}`
}

export function linkList(list: Source[]) {
  return list.map((source) => link(source.label, source.href)).join(', ')
}

export function tableOf({ headers, rows }: TableData) {
  return table(headers, rows)
}
