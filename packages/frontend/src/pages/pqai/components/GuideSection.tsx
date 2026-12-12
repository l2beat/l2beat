import type { ReactNode } from 'react'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { cn } from '~/utils/cn'

/**
 * One part of the guide under the dashboard, as a card of the dashboard's
 * width: cards stack like the dashboard's, divided on phones.
 */
export function GuideCard({
  id,
  className,
  children,
}: {
  id: string
  className?: string
  children: ReactNode
}) {
  return (
    <PrimaryCard
      asChild
      className={cn(
        'scroll-mt-4 max-md:border-divider max-md:border-t md:mt-4',
        className,
      )}
    >
      <section id={id}>{children}</section>
    </PrimaryCard>
  )
}

/** A guide card that opens with its heading and a lead paragraph. */
export function GuideSection({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <GuideCard id={id}>
      <div className="mb-5 md:mb-6">
        <h2 className="text-balance font-semibold text-heading-20 md:text-heading-24">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-pretty text-paragraph-15 md:text-paragraph-16">
            {description}
          </p>
        )}
      </div>
      {children}
    </GuideCard>
  )
}
