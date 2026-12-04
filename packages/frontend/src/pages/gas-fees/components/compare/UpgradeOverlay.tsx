import { cn } from '~/utils/cn'
import { placeFlags } from './placeFlags'
import type { UpgradeSelection } from './useUpgradeSelection'

export interface PlotRect {
  x: number
  y: number
  width: number
  height: number
}

const LANES = 3
const LANE_HEIGHT = 18
/** Between the plot and the lanes: the top price label sits there */
const LANES_ABOVE_PLOT = 20
/** The room the flags need above the plot */
export const FLAGS_HEIGHT = LANES_ABOVE_PLOT + LANES * LANE_HEIGHT + 4
/** Room for a flag's dot and each character, px */
const flagWidth = (title: string) => 16 + title.length * 6.5

/**
 * Over the plot: a line at every upgrade in the range and a flag per
 * upgrade above. A flag without room for its name is a dot, and the strip
 * names it
 */
export function UpgradeOverlay({
  selection,
  plot,
  domain,
}: {
  selection: UpgradeSelection
  plot: PlotRect
  domain: [number, number]
}) {
  const [from, to] = domain
  const xOf = (ts: number) => plot.x + ((ts - from) / (to - from)) * plot.width
  const inRange =
    to > from
      ? selection.past.filter((u) => u.timestamp >= from && u.timestamp <= to)
      : []
  const flags = placeFlags(
    inRange.map((upgrade) => ({
      upgrade,
      x: xOf(upgrade.timestamp),
      width: upgrade.kind === 'gasLimit' ? undefined : flagWidth(upgrade.title),
    })),
    LANES,
  )

  return (
    <div className="pointer-events-none absolute inset-0">
      {flags.map(({ upgrade, x, lane, named }) => {
        const active =
          selection.hoveredId === upgrade.id ||
          selection.selected?.id === upgrade.id
        // Without a lane, the dot sits on the plot's top edge
        const top =
          lane === undefined
            ? plot.y - LANE_HEIGHT / 2 - 4
            : plot.y - LANES_ABOVE_PLOT - (lane + 1) * LANE_HEIGHT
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
            <button
              type="button"
              aria-pressed={selection.selected?.id === upgrade.id}
              aria-label={named ? undefined : upgrade.title}
              className={cn(
                'pointer-events-auto absolute flex items-center gap-1 whitespace-nowrap font-medium text-2xs',
                active ? 'text-brand-deep' : 'text-primary',
              )}
              style={{ left: x - 4, top, height: LANE_HEIGHT }}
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
              <span
                className={cn(
                  'rounded-full',
                  named
                    ? 'size-[7px] bg-brand'
                    : 'size-[7px] border border-secondary bg-surface-primary',
                )}
              />
              {named && upgrade.title}
            </button>
          </div>
        )
      })}
    </div>
  )
}
