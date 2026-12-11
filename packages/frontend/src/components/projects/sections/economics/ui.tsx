import type { ReactNode } from 'react'
import { cn } from '~/utils/cn'

/**
 * The type scale, one class per role. Every tile draws from these and
 * nothing else, so a title, a figure or a unit reads the same everywhere.
 */
export const TYPE = {
  title: 'font-semibold text-heading-16 leading-5',
  meta: 'font-normal text-label-value-12 text-secondary',
  label: 'font-medium text-label-value-12 text-primary leading-4',
  hero: 'font-bold @xl:text-heading-48 text-heading-40 leading-none tracking-[-0.02em] tabular-nums',
  figure:
    'font-bold text-heading-28 leading-none tracking-[-0.02em] tabular-nums',
  unit: 'font-medium text-label-value-14 text-secondary',
  value: 'font-medium text-label-value-14 tabular-nums',
}

/** The bento's cells, placed by EconomicsSection. */
export type TileArea =
  | 'supply'
  | 'offset'
  | 'rate'
  | 'flows'
  | 'records'
  | 'price'
  | 'staking'

/**
 * A bento cell: the card surface over the grid's divider colour, placed by
 * the grid area it sits in, and a size container for its own contents.
 */
export function Tile({
  area,
  title,
  meta,
  ownHeading,
  className,
  children,
}: {
  area: TileArea
  title: string
  meta?: ReactNode
  /** For a tile that places its `TileTitle` itself */
  ownHeading?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <section
      aria-label={title}
      className={cn(
        '@container relative flex min-w-0 flex-col gap-4 bg-surface-primary px-4 py-6 md:px-6',
        className,
      )}
      style={{ gridArea: area }}
    >
      {!ownHeading && <TileTitle meta={meta}>{title}</TileTitle>}
      {children}
    </section>
  )
}

export function TileTitle({
  children,
  meta,
}: {
  children: ReactNode
  meta?: ReactNode
}) {
  return (
    <h3 className="flex min-h-5 flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className={cn(TYPE.title, 'whitespace-nowrap')}>{children}</span>
      {meta && (
        <span className={cn(TYPE.meta, 'whitespace-nowrap')}>{meta}</span>
      )}
    </h3>
  )
}

export function TileEmpty({ children }: { children: ReactNode }) {
  return (
    <div className="font-medium text-label-value-14 text-secondary">
      {children}
    </div>
  )
}

/** A tile's figure: an optional label above, the number, its unit. */
export function Figure({
  label,
  value,
  unit,
  after,
  sub,
  className,
}: {
  label?: ReactNode
  value: ReactNode
  unit?: ReactNode
  after?: ReactNode
  sub?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('min-w-0', className)}>
      {label && <div className={cn(TYPE.label, 'mb-2')}>{label}</div>}
      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
        <span className={cn(TYPE.figure, 'whitespace-nowrap')}>{value}</span>
        {unit && (
          <span className={cn(TYPE.unit, 'whitespace-nowrap')}>{unit}</span>
        )}
        {after}
      </div>
      {sub && <div className={cn(TYPE.label, 'mt-2')}>{sub}</div>}
    </div>
  )
}

/**
 * A chart that grows into the height its row gives the tile, from
 * `className`'s minimum.
 */
export function TileChart({
  className,
  children,
}: {
  className: string
  children: ReactNode
}) {
  return (
    <div className={cn('relative flex-1', className)}>
      <div className="absolute inset-0">{children}</div>
    </div>
  )
}
