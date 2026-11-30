import { cn } from '~/utils/cn'
import { decadesOf, type LogScale, logPercent } from '../utils/logScale'

/** A label at each decade; where room is short, every other one from the first, and the last */
export function DecadeAxis({
  scale,
  format,
  sparse = 'max-md:hidden',
  className,
}: {
  scale: LogScale
  format: (decade: number) => string
  /** The class hiding every other label: on phones by default, or a container query on the axis's own width */
  sparse?: string
  className?: string
}) {
  const decades = decadesOf(scale)
  const lastIndex = decades.length - 1
  return (
    <div
      className={cn(
        '@container relative h-4 w-full text-2xs text-secondary',
        className,
      )}
    >
      {decades.map((decade, i) => (
        <span
          key={decade}
          className={cn(
            'absolute whitespace-nowrap',
            i === 0
              ? ''
              : i === lastIndex
                ? '-translate-x-full'
                : '-translate-x-1/2',
            i % 2 === 1 && i !== lastIndex && sparse,
          )}
          style={{ left: logPercent(scale, decade) }}
        >
          {format(decade)}
        </span>
      ))}
    </div>
  )
}

/** A line at each decade, behind whatever sits on the scale */
export function DecadeLines({
  scale,
  className,
}: {
  scale: LogScale
  className?: string
}) {
  return decadesOf(scale).map((decade) => (
    <div
      key={decade}
      className={cn('absolute inset-y-0 border-divider border-l', className)}
      style={{ left: logPercent(scale, decade) }}
    />
  ))
}

/** "0.000001", "10" */
export function formatDecade(decade: number) {
  return decade.toLocaleString('en-US', { maximumFractionDigits: 12 })
}

/** "$0.0001", "$1" */
export function formatUsdDecade(decade: number) {
  return `$${formatDecade(decade)}`
}

/** "0.01¢" below a dollar, then "$1" */
export function formatCentsDecade(decade: number) {
  return decade >= 1
    ? formatUsdDecade(decade)
    : `${formatDecade(decade * 100)}¢`
}
