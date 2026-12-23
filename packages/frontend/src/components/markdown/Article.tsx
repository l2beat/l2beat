import { useMemo } from 'react'
import { cn } from '~/utils/cn'
import { createMarkdown } from '~/utils/markdown/createMarkdown'
import { linkIconsPlugin } from '~/utils/markdown/linkIconsPlugin'
import { mathPlugin } from '~/utils/markdown/mathPlugin'
import { outLinksPlugin } from '~/utils/markdown/outlinksPlugin'

interface ArticleProps {
  children: string
  className?: string
}

const markdown = createMarkdown()
  .use(outLinksPlugin)
  .use(linkIconsPlugin)
  .use(mathPlugin)

export function Article({ children, className }: ArticleProps) {
  // React rewrites innerHTML whenever this object is new, which would load
  // the links' icons again on every render.
  const innerHtml = useMemo(
    () => ({ __html: markdown.render(children) }),
    [children],
  )

  return (
    <article
      className={cn('article', className)}
      dangerouslySetInnerHTML={innerHtml}
      // A link's icon removes itself if it fails to load, which can happen
      // before React compares the HTML
      suppressHydrationWarning
    />
  )
}
