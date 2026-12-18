import { cn } from '~/utils/cn'

/** Beside a page's name. `selected`: on the solid pink row of the current page. */
export function NewBadge({ selected }: { selected?: boolean }) {
  return (
    <span
      className={cn(
        'shrink-0 rounded-sm bg-brand px-1.5 py-[3px] font-bold text-[10px] text-white uppercase leading-none tracking-wide',
        // Not `brand-deep`: in the dark theme it is too light for the white fill.
        selected && 'bg-white text-[#ca0055]',
      )}
    >
      New
    </span>
  )
}

/** Beside a folded group: a page inside it is new, not the group. */
export function NewDot() {
  return (
    <span className="size-1.5 shrink-0 rounded-full bg-brand">
      <span className="sr-only">Has new pages</span>
    </span>
  )
}
