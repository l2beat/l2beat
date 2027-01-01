import { cn } from '~/utils/cn'

function shade(d: number) {
  if (d === 0) return 'bg-surface-tertiary text-primary'
  if (d <= 4) return 'bg-brand/15 text-primary'
  if (d <= 8) return 'bg-brand/30 text-primary'
  if (d <= 11) return 'bg-brand/45 text-primary'
  return 'bg-brand/60 font-semibold text-primary'
}

/** The 40 base-16 digits (0..15) of a WOTS+C encoding, darker for higher digits. */
export function DigitStrip({
  digits,
  selected,
  onSelect,
}: {
  digits: number[]
  selected?: number
  onSelect?: (index: number) => void
}) {
  return (
    <span className="flex flex-col gap-1">
      <span className="grid grid-cols-[repeat(10,minmax(0,1fr))] gap-0.5 sm:grid-cols-[repeat(20,minmax(0,1fr))] min-[768px]:grid-cols-[repeat(40,minmax(0,1fr))]">
        {digits.map((d, i) => {
          const isSelected = selected === i
          const cellClass = cn(
            'flex h-5 items-center justify-center rounded-[2px] font-mono text-[10px] tabular-nums leading-none',
            isSelected ? 'bg-brand font-semibold text-white' : shade(d),
            onSelect &&
              'cursor-pointer transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
            onSelect && !isSelected && 'hover:opacity-85',
          )
          if (onSelect) {
            return (
              <button
                key={i}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Chain ${i}, digit ${d}`}
                title={`Chain ${i}: digit ${d}`}
                onClick={() => onSelect(i)}
                className={cellClass}
              >
                {d}
              </button>
            )
          }
          return (
            <span
              key={i}
              title={`Chain ${i}: digit ${d}`}
              className={cellClass}
            >
              {d}
            </span>
          )
        })}
      </span>
    </span>
  )
}
