import type { ReactNode } from 'react'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { cn } from '~/utils/cn'
import { ARTICLE_COLUMN } from '../layout'

/**
 * The post-quantum articles in the publications' form: one card that spans
 * the page, the head across it, and the text in the 720px column (DESIGN.md).
 */
export function ArticleCard({
  header,
  children,
  className,
}: {
  header: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <PrimaryCard
      asChild
      className={cn('[--accent:var(--color-brand-deep)] md:p-8', className)}
    >
      <article>
        <div className={ARTICLE_COLUMN}>
          {header}
          <div className="mt-6 border-divider border-t pt-6 md:mt-8 md:pt-8">
            {children}
          </div>
        </div>
      </article>
    </PrimaryCard>
  )
}

/** Meta line, title, then the sections the article holds. */
export function ArticleHeader({
  meta,
  title,
  toc,
  backToHub,
}: {
  /** What it is and how current, e.g. "Guide • Updated Dec 10, 2026". */
  meta: string
  title: string
  toc?: { id: string; title: string }[]
  /** For the guides under /pqai, which the hub links to. */
  backToHub?: boolean
}) {
  return (
    <header>
      {backToHub && (
        <a
          href="/pqai"
          className="mb-3 inline-flex items-center gap-1.5 font-semibold text-label-value-13 text-link hover:underline"
        >
          <ArrowRightIcon className="size-3.5 rotate-180 fill-current" />
          Back to PQAI
        </a>
      )}
      <p className="text-brand-deep text-subtitle-12 uppercase">{meta}</p>
      <h2 className="mt-2 text-balance text-heading-24 md:text-heading-32">
        {title}
      </h2>
      {toc && (
        <nav aria-label="In this article" className="mt-4">
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {toc.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-label-value-14 text-link hover:underline"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
