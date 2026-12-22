import type { ReactNode } from 'react'
import { cn } from '~/utils/cn'

/** A small figure between two paragraphs, as wide as the text. */
export function ArticleFigure({
  title,
  caption,
  className,
  children,
}: {
  title: string
  caption?: string
  className?: string
  children: ReactNode
}) {
  return (
    <figure
      className={cn(
        '-mx-4 my-8 max-w-[720px] border-divider border-y bg-surface-secondary p-4 md:mx-auto md:rounded-lg md:border-x md:p-6',
        className,
      )}
    >
      <p className="mb-4 text-heading-18">{title}</p>
      {children}
      {caption && (
        <figcaption className="mt-4 text-paragraph-13 text-secondary">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
