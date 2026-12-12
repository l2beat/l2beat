import type { ReactNode } from 'react'
import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'

/**
 * A row that opens to its details, with a toggle at its end. Native <details>,
 * so it works before hydration and without JavaScript.
 */
export function ExpandableRow({
  summary,
  children,
  className,
  detailsClassName,
}: {
  summary: ReactNode
  children: ReactNode
  /** Grid columns of the summary, shared with the list's header. */
  className: string
  detailsClassName?: string
}) {
  return (
    <details className="group border-divider border-b last:border-b-0">
      {/* On phones a row runs to several lines, so the toggle sits level
          with its title rather than in the middle of the row. */}
      <summary className="group/summary flex cursor-pointer list-none items-start gap-3 py-3 marker:hidden md:items-center md:gap-4 [&::-webkit-details-marker]:hidden">
        <div
          className={cn(
            'grid min-w-0 flex-1 items-start gap-x-4 gap-y-1 md:items-center',
            className,
          )}
        >
          {summary}
        </div>
        {/* Sticky so it stays in view when a list scrolls sideways. */}
        <span className="max-md:-mt-1 sticky right-0 shrink-0 bg-surface-primary">
          <span className="flex size-7 items-center justify-center rounded-md bg-surface-secondary transition-colors group-hover/summary:bg-surface-tertiary">
            <ChevronIcon className="size-3 fill-primary transition-transform group-open:rotate-180" />
          </span>
        </span>
      </summary>
      <div className={cn('space-y-2 pb-4 text-paragraph-15', detailsClassName)}>
        {children}
      </div>
    </details>
  )
}

/** Column headers for a list of ExpandableRows, with room for the toggle. */
export function ExpandableHeader({
  columns,
  labels,
  className,
}: {
  columns: string
  labels: ReactNode[]
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex gap-3 border-divider border-b pb-2 font-medium text-[13px] text-primary uppercase md:gap-4',
        className,
      )}
    >
      <div className={cn('grid flex-1 gap-x-4', columns)}>
        {labels.map((label, i) => (
          <span key={i}>{label}</span>
        ))}
      </div>
      <span className="w-7 shrink-0" />
    </div>
  )
}
