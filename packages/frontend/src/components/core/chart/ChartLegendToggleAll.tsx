import { VerticalSeparator } from '~/components/core/VerticalSeparator'
import { cn } from '~/utils/cn'

/** "Show all" / "Hide all" before the legend items; pass as `legendLeading`. */
export function ChartLegendToggleAll({
  showAllSelected,
  onToggleAll,
  subject = 'all',
}: {
  showAllSelected: boolean
  onToggleAll: () => void
  /** What the button shows and hides, for a chart where some items stay. */
  subject?: string
}) {
  return (
    <div className="flex shrink-0 items-center">
      <button
        type="button"
        className={cn(
          'cursor-pointer select-none text-nowrap font-medium text-2xs text-secondary leading-none tracking-[-0.2px] transition-opacity hover:opacity-50',
          // Both labels share one cell, so the button keeps the wider one's
          // width and the legend doesn't shift when it flips.
          subject === 'all' ? 'w-11' : 'grid',
        )}
        onClick={onToggleAll}
      >
        {subject === 'all' ? (
          `${showAllSelected ? 'Hide' : 'Show'} all`
        ) : (
          <>
            <span
              className={cn(
                'col-start-1 row-start-1',
                !showAllSelected && 'invisible',
              )}
            >
              Hide {subject}
            </span>
            <span
              className={cn(
                'col-start-1 row-start-1',
                showAllSelected && 'invisible',
              )}
            >
              Show {subject}
            </span>
          </>
        )}
      </button>
      <VerticalSeparator className="mx-2 h-3" />
    </div>
  )
}
