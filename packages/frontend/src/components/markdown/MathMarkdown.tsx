import { useMemo } from 'react'
import { cn } from '~/utils/cn'
import { createMarkdown } from '~/utils/markdown/createMarkdown'
import { identifierBreaksPlugin } from '~/utils/markdown/identifierBreaksPlugin'
import { linkSitePlugin } from '~/utils/markdown/linkSitePlugin'
import { mathPlugin } from '~/utils/markdown/mathPlugin'
import { outLinksPlugin } from '~/utils/markdown/outlinksPlugin'

interface MathMarkdownProps {
  children: string
  inline?: boolean
  className?: string
}

const markdown = createMarkdown()
  .use(outLinksPlugin)
  .use(linkSitePlugin)
  .use(identifierBreaksPlugin)
  .use(mathPlugin)

/**
 * Markdown renderer with KaTeX math support, kept separate from `Markdown` so
 * pages without math do not bundle KaTeX.
 */
export function MathMarkdown({
  children,
  inline,
  className,
}: MathMarkdownProps) {
  const Comp = inline ? 'span' : 'div'
  const innerHtml = useMemo(
    () => ({
      __html: inline
        ? markdown.renderInline(children)
        : markdown.render(children),
    }),
    [children, inline],
  )

  return (
    <Comp
      className={cn('mdc', className)}
      dangerouslySetInnerHTML={innerHtml}
    />
  )
}
