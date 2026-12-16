import { cn } from '~/utils/cn'

function shade(d: number) {
  if (d === 0) return 'bg-surface-tertiary'
  if (d <= 4) return 'bg-brand/15'
  if (d <= 8) return 'bg-brand/35'
  if (d <= 11) return 'bg-brand/65 text-primary'
  return 'bg-brand text-white'
}

/** The 36 base-16 digits (0..15) of a WOTS+C encoding, darker for higher digits. */
export function DigitStrip({ digits }: { digits: number[] }) {
  return (
    <span className="flex flex-col gap-1">
      <span className="grid grid-cols-[repeat(12,minmax(0,1fr))] gap-0.5 sm:grid-cols-[repeat(18,minmax(0,1fr))] md:grid-cols-[repeat(36,minmax(0,1fr))]">
        {digits.map((d, i) => (
          <span
            key={i}
            title={`Chain ${i}: digit ${d}`}
            className={cn(
              'flex h-5 items-center justify-center rounded-[2px] font-mono text-[10px] tabular-nums leading-none',
              shade(d),
            )}
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  )
}
