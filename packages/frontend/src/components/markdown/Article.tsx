import { cn } from '~/utils/cn'
import { createMarkdown } from '~/utils/markdown/createMarkdown'
import { linkSitePlugin } from '~/utils/markdown/linkSitePlugin'
import { mathPlugin } from '~/utils/markdown/mathPlugin'
import { outLinksPlugin } from '~/utils/markdown/outlinksPlugin'

interface ArticleProps {
  children: string
  className?: string
}

const markdown = createMarkdown()
  .use(outLinksPlugin)
  .use(linkSitePlugin)
  .use(mathPlugin)

export function Article(props: ArticleProps) {
  return (
    <article
      className={cn('article', props.className)}
      dangerouslySetInnerHTML={{ __html: markdown.render(props.children) }}
    />
  )
}
