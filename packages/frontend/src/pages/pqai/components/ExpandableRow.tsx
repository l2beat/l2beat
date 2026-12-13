import { type MouseEvent, type ReactNode, useId, useState } from 'react'
import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'

/**
 * A row that opens to its details, with a dedicated toggle button at its end
 * so links inside the summary are never nested inside an interactive element.
 */
export function ExpandableRow({
  summary,
  label,
  children,
  className,
  detailsClassName,
}: {
  summary: ReactNode
  /** Row title for the toggle button's accessible name. */
  label: string
  children: ReactNode
  /** Grid columns of the summary, shared with the list's header. */
  className: string
  detailsClassName?: string
}) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  const handleRowClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest('a, button')) {
      return
    }
    if (window.getSelection()?.toString()) {
      return
    }
    setOpen((prev) => !prev)
  }

  return (
    <div className="border-divider border-b last:border-b-0">
      {/* On phones a row runs to several lines, so the toggle sits level
          with its title rather than in the middle of the row. */}
      <div
        onClick={handleRowClick}
        className="group/summary flex cursor-pointer items-start gap-3 py-3 md:items-center md:gap-4"
      >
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
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={
              open
                ? `Collapse details for ${label}`
                : `Expand details for ${label}`
            }
            onClick={() => setOpen((prev) => !prev)}
            className="flex size-7 cursor-pointer items-center justify-center rounded-md bg-surface-secondary transition-colors hover:bg-surface-tertiary group-hover/summary:bg-surface-tertiary"
          >
            <ChevronIcon
              className={cn(
                'size-3 fill-primary transition-transform',
                open && 'rotate-180',
              )}
            />
          </button>
        </span>
      </div>
      <div
        id={panelId}
        hidden={!open}
        className={cn('space-y-2 pb-4 text-paragraph-15', detailsClassName)}
      >
        {children}
      </div>
    </div>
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
