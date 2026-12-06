import { VerticalSeparator } from '~/components/core/VerticalSeparator'
import { cn } from '~/utils/cn'

/**
 * "Show all" / "Hide all" before the legend items, on the legend's track;
 * pass as `legendLeading`. It acts and holds no state, so it never gets a
 * pill of its own.
 */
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
          'h-5 cursor-pointer select-none text-nowrap rounded px-1 font-medium text-2xs text-secondary leading-none tracking-[-0.2px] md:px-1.5',
          'outline-brand outline-offset-1 focus-visible:outline-2',
          'transition-colors duration-150 hover:bg-pure-white/50 hover:text-primary active:bg-pure-white motion-reduce:transition-none dark:active:bg-black dark:hover:bg-black/40',
          // Both labels share one cell, so the button keeps the wider one's
          // width and the legend doesn't shift when it flips.
          subject === 'all' ? 'w-13 md:w-14' : 'grid items-center',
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
      <VerticalSeparator className="mx-1 h-3" />
    </div>
  )
}
