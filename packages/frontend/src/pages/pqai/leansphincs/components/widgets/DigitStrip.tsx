import { cn } from '~/utils/cn'

const SHADES = ['bg-surface-tertiary', 'bg-brand/30', 'bg-brand/60', 'bg-brand']

/** The 64 digits of an encoding, darker for higher digits. */
export function DigitStrip({ digits }: { digits: number[] }) {
  return (
    <span className="flex flex-col gap-1">
      <span className="grid grid-cols-[repeat(32,minmax(0,1fr))] gap-px sm:grid-cols-[repeat(64,minmax(0,1fr))]">
        {digits.map((d, i) => (
          <span
            key={i}
            title={`Chain ${i}: digit ${d}`}
            className={cn(
              'flex h-5 items-center justify-center rounded-[2px] font-mono text-[10px] leading-none',
              SHADES[d],
              d === 3 && 'text-white',
            )}
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  )
}
