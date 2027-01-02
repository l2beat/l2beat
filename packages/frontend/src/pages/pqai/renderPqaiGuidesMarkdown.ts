import { toProductionUrl } from '~/consts/productionOrigin'
import {
  bulletList,
  heading,
  joinBlocks,
  link,
} from '~/server/markdown/markdown'
import type { PqaiGuide } from './guides'

/** The guides' section for the markdown pages, linking their markdown
 *  versions. Apart from `guides.ts`, which the sidebar loads. */
export function renderPqaiGuidesMarkdown(title: string, guides: PqaiGuide[]) {
  return joinBlocks([
    heading(2, title),
    bulletList(
      guides.map(
        (guide) =>
          `${link(guide.title, toProductionUrl(`${guide.href}.md`))}: ${lowerAfterColon(guide.pitch)}`,
      ),
    ),
  ])
}

function lowerAfterColon(text: string) {
  return text.charAt(0).toLowerCase() + text.slice(1)
}
