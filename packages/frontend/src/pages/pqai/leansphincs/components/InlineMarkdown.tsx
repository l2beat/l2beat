import { MathMarkdown } from '~/components/markdown/MathMarkdown'
import { cn } from '~/utils/cn'

/** The guide's text within a line: links, emphasis, code and KaTeX math. */
export function InlineMarkdown({
  children,
  className,
}: {
  children: string
  className?: string
}) {
  return (
    <MathMarkdown inline className={cn('[&_code]:text-[0.875em]', className)}>
      {children}
    </MathMarkdown>
  )
}
