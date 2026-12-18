import { VerticalSeparator } from '~/components/core/VerticalSeparator'
import { cn } from '~/utils/cn'
import { legendButtonClassName } from './ChartLegend'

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
        className={cn(legendButtonClassName, 'grid')}
        onClick={onToggleAll}
      >
        {/* Sharing a cell reserves the wider label's space when the action flips. */}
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
      </button>
      <VerticalSeparator className="mx-2 h-3" />
    </div>
  )
}
