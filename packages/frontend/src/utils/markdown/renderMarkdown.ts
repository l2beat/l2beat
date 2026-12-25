import { createMarkdown } from './createMarkdown'
import { type GlossaryRenderEnv, glossaryPlugin } from './glossaryPlugin'
import { type HeadingLevelEnv, headingLevelPlugin } from './headingLevelPlugin'
import { identifierBreaksPlugin } from './identifierBreaksPlugin'
import { outLinksPlugin } from './outlinksPlugin'

const markdown = createMarkdown()
  .use(outLinksPlugin)
  .use(glossaryPlugin)
  .use(headingLevelPlugin)
  .use(identifierBreaksPlugin)

/** `idPrefix` keeps ids unique when a page renders several markdown blocks. */
export function renderMarkdown(
  text: string,
  {
    inline,
    idPrefix,
    parentHeadingLevel,
  }: { inline?: boolean; idPrefix: string; parentHeadingLevel: number },
): string {
  const env: GlossaryRenderEnv & HeadingLevelEnv = {
    glossaryDescriptionIdPrefix: idPrefix,
    parentHeadingLevel,
  }
  const rendered = inline
    ? markdown.renderInline(text, env)
    : markdown.render(text, env)
  return processCollapsibleText(rendered, `${idPrefix}collapsible`)
}

/**
 * Processes custom markdown syntax for collapsible text using HTML with Tailwind CSS
 * Format: [label: hidden content]
 * Uses the native <details> and <summary> elements with Tailwind classes
 */
function processCollapsibleText(markdown: string, idPrefix: string): string {
  const collapsiblePattern = /\[([^:]+):\s*(.*?)\]/g

  let index = 0
  return markdown.replace(collapsiblePattern, (_match, label, content) => {
    const uniqueId = `${idPrefix}-${index}`
    index++
    return `<button class="inline whitespace-nowrap text-secondary bg-surface-secondary rounded px-1 text-sm cursor-pointer select-none hover:bg-surface-tertiary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-divider" onclick="document.getElementById('${uniqueId}').classList.toggle('hidden')">${label}</button><span id="${uniqueId}" class="hidden ml-1">${content}</span>`
  })
}
