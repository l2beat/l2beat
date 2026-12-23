import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'
import type { MapColumn, TripMap } from '../trips/compareTrips'
import type { Selection } from './mapState'

/** Walks the stops from the detail, without going back up to the map. */
export function StopStepper({
  map,
  stop,
  onSelect,
}: {
  map: TripMap
  stop: string
  onSelect: (target: Selection) => void
}) {
  const index = map.columns.findIndex(({ key }) => key === stop)
  return (
    <div className="mb-4 flex gap-2">
      <StepButton to={map.columns[index - 1]} onSelect={onSelect}>
        <ChevronIcon className="size-3 rotate-90" />
        Previous
      </StepButton>
      <StepButton to={map.columns[index + 1]} onSelect={onSelect}>
        Next
        <ChevronIcon className="-rotate-90 size-3" />
      </StepButton>
    </div>
  )
}

function StepButton({
  to,
  onSelect,
  children,
}: {
  to: MapColumn | undefined
  onSelect: (target: Selection) => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      // `disabled` would drop the focus of a reader who steps to the end.
      aria-disabled={!to}
      onClick={() =>
        to && onSelect({ type: 'stop', id: to.key, ghost: to.ghost })
      }
      className={cn(
        'flex h-10 items-center gap-2 rounded-lg border border-divider bg-surface-primary px-3 font-medium text-label-value-13 focus-visible:outline-2 focus-visible:outline-brand',
        to
          ? 'can-hover:hover:bg-surface-tertiary'
          : 'cursor-default opacity-40',
      )}
    >
      {children}
    </button>
  )
}
