import { useId } from 'react'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import type { PqaiGuide } from './guides'

/**
 * Links to the PQAI guides as tiles: at the top of /pqai, where the article's
 * own links to them are far down, and at the end of each guide, to the other.
 */
export function PqaiGuides({
  title,
  guides,
  className,
}: {
  /** The section's label, e.g. "Guides". */
  title: string
  guides: PqaiGuide[]
  className?: string
}) {
  const titleId = useId()
  return (
    <section aria-labelledby={titleId} className={className}>
      <h2
        id={titleId}
        className="font-semibold text-label-value-12 text-primary uppercase"
      >
        {title}
      </h2>
      <ul className="mt-2 grid gap-2 md:grid-cols-2 md:gap-4">
        {guides.map((guide) => (
          <li key={guide.href} className="flex">
            <a
              href={guide.href}
              className="group flex w-full items-center gap-3 rounded-lg bg-surface-secondary p-3 transition-colors hover:bg-surface-tertiary md:px-4"
            >
              <span className="flex flex-1 flex-col">
                <span className="font-semibold text-brand-deep text-label-value-12 uppercase">
                  {`Guide${DOT_SEPARATOR}${guide.tag}`}
                </span>
                <span className="mt-1 font-bold text-label-value-16 text-link group-hover:underline">
                  {guide.title}
                </span>
                {/* Phones get the guides in the section tabs too, so the tiles
                    keep to their titles there and the charts stay near the top. */}
                <span className="mt-0.5 text-paragraph-13 text-secondary max-md:hidden">
                  {guide.pitch}
                </span>
              </span>
              <ArrowRightIcon
                className={cn(
                  'size-4 shrink-0 fill-link transition-transform',
                  'group-hover:translate-x-0.5',
                )}
                aria-hidden
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
