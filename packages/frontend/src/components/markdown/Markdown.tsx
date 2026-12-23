import { useId, useMemo } from 'react'
import { cn } from '~/utils/cn'
import { createMarkdown } from '~/utils/markdown/createMarkdown'
import {
  type GlossaryRenderEnv,
  glossaryPlugin,
} from '~/utils/markdown/glossaryPlugin'
import {
  type HeadingLevelEnv,
  headingLevelPlugin,
} from '~/utils/markdown/headingLevelPlugin'
import { identifierBreaksPlugin } from '~/utils/markdown/identifierBreaksPlugin'
import { linkSitePlugin } from '~/utils/markdown/linkSitePlugin'
import { outLinksPlugin } from '~/utils/markdown/outlinksPlugin'
import { useGlossaryContext } from './GlossaryContext'
import { GlossaryTooltipWrapper } from './GlossaryTooltipWrapper'
import { useParentHeadingLevel } from './ParentHeadingLevelContext'

interface MarkdownProps {
  children: string
  inline?: boolean
  className?: string
  ignoreGlossary?: boolean
}

const markdown = createMarkdown()
  .use(outLinksPlugin)
  .use(linkSitePlugin)
  .use(glossaryPlugin)
  .use(headingLevelPlugin)
  .use(identifierBreaksPlugin)

export function Markdown(props: MarkdownProps) {
  const linkTerms = useGlossaryContext()
  const parentHeadingLevel = useParentHeadingLevel()
  const glossaryDescriptionIdPrefix = useId()
  const Comp = props.inline ? 'span' : 'div'
  const render = (text: string) => {
    const env: GlossaryRenderEnv & HeadingLevelEnv = {
      glossaryDescriptionIdPrefix,
      parentHeadingLevel,
    }
    return props.inline
      ? markdown.renderInline(text, env)
      : markdown.render(text, env)
  }

  // Markdown-it does not support pre-render hooks and token rerendering so
  // we have to the do linking of glossary terms here explicitly.
  const rendered = render(
    props.ignoreGlossary ? props.children : linkTerms(props.children),
  )
  const collapsed = processCollapsibleText(
    rendered,
    `${glossaryDescriptionIdPrefix}collapsible`,
  )
  // React rewrites innerHTML whenever this object is new, which would wipe
  // the glossary tooltips on every render.
  const innerHtml = useMemo(() => ({ __html: collapsed }), [collapsed])

  return (
    <GlossaryTooltipWrapper html={collapsed}>
      <Comp
        className={cn('mdc', props.className)}
        dangerouslySetInnerHTML={innerHtml}
      />
    </GlossaryTooltipWrapper>
  )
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
