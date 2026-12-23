import { cn } from '~/utils/cn'
import { createMarkdown } from '~/utils/markdown/createMarkdown'
import { mathPlugin } from '~/utils/markdown/mathPlugin'
import { outLinksPlugin } from '~/utils/markdown/outlinksPlugin'
import { tableWrapperPlugin } from '~/utils/markdown/tableWrapperPlugin'

interface ArticleProps {
  children: string
  className?: string
}

const markdown = createMarkdown()
  .use(outLinksPlugin)
  .use(mathPlugin)
  .use(tableWrapperPlugin)

export function Article(props: ArticleProps) {
  return (
    <article
      className={cn('article', props.className)}
      dangerouslySetInnerHTML={{ __html: markdown.render(props.children) }}
    />
  )
}
