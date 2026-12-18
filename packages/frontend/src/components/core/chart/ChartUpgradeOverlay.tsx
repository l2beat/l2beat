import { useCallback, useState } from 'react'
import { cn } from '~/utils/cn'
import type { ChartPlot } from './TimeSeriesChart'
import { placeFlags } from './utils/placeFlags'

export interface ChartUpgrade {
  id: string
  title: string
  timestamp: number
  /** Named in its flag where there is room; a dot otherwise */
  labelled: boolean
}

/** Hovering and clicking a flag, for a chart that shows the upgrade */
export interface ChartUpgradeSelection {
  hoveredId: string | undefined
  selected: { id: string } | undefined
  hover: (id: string | undefined) => void
  select: (id: string | undefined) => void
}

const LANES = 3
const LANE_HEIGHT = 18
/** Between the plot and the lanes: the top price label sits there */
const LANES_ABOVE_PLOT = 20
/** The room the flags need above the plot */
export function flagsHeight(lanes = LANES) {
  return LANES_ABOVE_PLOT + lanes * LANE_HEIGHT + 4
}
/** The plot for the overlay, from `TimeSeriesChart`'s `onPlotRect` */
export function usePlotRect() {
  const [plot, setPlot] = useState<ChartPlot>()
  // The chart draws on every render; only a moved plot is worth one here
  const onPlotRect = useCallback(
    (next: ChartPlot) =>
      setPlot((prev) =>
        prev &&
        prev.x === next.x &&
        prev.y === next.y &&
        prev.width === next.width &&
        prev.height === next.height &&
        prev.xDomain[0] === next.xDomain[0] &&
        prev.xDomain[1] === next.xDomain[1]
          ? prev
          : next,
      ),
    [],
  )
  return [plot, onPlotRect] as const
}

/** Room for a flag's dot and each character, px */
const flagWidth = (title: string) => 16 + title.length * 6.5

/**
 * Over the plot: a line at every upgrade in the range and a flag per
 * upgrade above. A flag without room for its name is a dot, which a
 * selection's strip names, or else its tooltip
 */
export function ChartUpgradeOverlay({
  upgrades,
  selection,
  plot,
  lanes = LANES,
}: {
  upgrades: ChartUpgrade[]
  /** Without one, the flags are labels only */
  selection?: ChartUpgradeSelection
  plot: ChartPlot
  lanes?: number
}) {
  const [from, to] = plot.xDomain
  const xOf = (ts: number) => plot.x + ((ts - from) / (to - from)) * plot.width
  const inRange =
    to > from
      ? upgrades.filter((u) => u.timestamp >= from && u.timestamp <= to)
      : []
  const flags = placeFlags(
    inRange.map((upgrade) => ({
      upgrade,
      x: xOf(upgrade.timestamp),
      width: upgrade.labelled ? flagWidth(upgrade.title) : undefined,
    })),
    lanes,
    [plot.x, plot.x + plot.width],
  )

  return (
    <div className="pointer-events-none absolute inset-0">
      {flags.map(({ upgrade, x, lane, name }) => {
        const active =
          selection?.hoveredId === upgrade.id ||
          selection?.selected?.id === upgrade.id
        const top =
          lane === undefined
            ? plot.y - LANE_HEIGHT / 2 - 4
            : plot.y - LANES_ABOVE_PLOT - (lane + 1) * LANE_HEIGHT
        const flagClassName = cn(
          'absolute flex items-center gap-1 whitespace-nowrap font-medium text-2xs',
          name === 'left' && '-translate-x-full flex-row-reverse',
          active ? 'text-brand-deep' : 'text-primary',
        )
        // Either way, the 7px dot spans x − 4 to x + 3
        const flagStyle = {
          left: name === 'left' ? x + 3 : x - 4,
          top,
          height: LANE_HEIGHT,
        }
        const flag = (
          <>
            <span
              className={cn(
                'rounded-full',
                name
                  ? 'size-[7px] bg-brand'
                  : 'size-[7px] border border-secondary bg-surface-primary',
              )}
            />
            {name && upgrade.title}
          </>
        )
        return (
          <div key={upgrade.id}>
            <div
              className={cn(
                'absolute w-px',
                active ? 'bg-brand' : 'bg-divider',
              )}
              style={{
                left: x,
                top: top + LANE_HEIGHT / 2,
                height: plot.y + plot.height - top - LANE_HEIGHT / 2,
              }}
            />
            {selection ? (
              <button
                type="button"
                aria-pressed={selection.selected?.id === upgrade.id}
                aria-label={name ? undefined : upgrade.title}
                className={cn('pointer-events-auto', flagClassName)}
                style={flagStyle}
                onPointerEnter={() => selection.hover(upgrade.id)}
                onPointerLeave={() => selection.hover(undefined)}
                onClick={() =>
                  selection.select(
                    selection.selected?.id === upgrade.id
                      ? undefined
                      : upgrade.id,
                  )
                }
              >
                {flag}
              </button>
            ) : (
              <span
                role={name ? undefined : 'img'}
                aria-label={name ? undefined : upgrade.title}
                title={name ? undefined : upgrade.title}
                className={cn(!name && 'pointer-events-auto', flagClassName)}
                style={flagStyle}
              >
                {flag}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
