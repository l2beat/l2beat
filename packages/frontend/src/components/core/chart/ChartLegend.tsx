import { type ReactNode, useRef } from 'react'
import { cn } from '~/utils/cn'
import { OverflowWrapper } from '../OverflowWrapper'
import { isSeriesSelected, useChart } from './ChartContext'
import { ChartDataIndicator } from './ChartDataIndicator'

/**
 * The legend under a chart; items come from the chart meta, in order. An
 * interactive legend sits on the same grey track as the range and unit
 * controls above the chart: a shown series is a raised pill, a hidden one
 * lies flat on the track. So it reads as a control before anyone tries it,
 * and a legend without a track is one that does not toggle.
 */
export function ChartLegend({
  leading,
  secondary,
  align = 'center',
  className,
}: {
  leading?: ReactNode
  /** Second legend row rendered directly beneath the main items. */
  secondary?: ReactNode
  align?: 'center' | 'start'
  className?: string
}) {
  const contentRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  // Whether keyboard focus set the highlight, so blur clears only that one
  // and leaves a mouse hover alone
  const focusHighlightRef = useRef(false)
  const { meta, interactiveLegend } = useChart()

  const items = Object.entries(meta).flatMap(([key, config]) =>
    config ? [{ key, config }] : [],
  )
  if (items.length === 0) return null

  return (
    <div className={cn('chart-legend relative pt-1', className)}>
      <div
        className={cn(
          'flex w-max max-w-full items-center',
          align === 'center' && 'mx-auto',
          // the range controls' track, a size down
          interactiveLegend &&
            'rounded-md bg-surface-tertiary primary-card:bg-surface-secondary p-0.5 dark:bg-surface-secondary',
        )}
      >
        {leading}
        {/* the padding fits the focus outline inside the scroll clip, and
            the negative margin hides that padding from the layout */}
        <OverflowWrapper
          ref={stripRef}
          childrenRef={contentRef}
          className="-m-[3px] min-w-0"
          childrenClassName="p-[3px]"
        >
          <div
            className={cn(
              'flex w-max items-center',
              interactiveLegend ? 'h-5' : 'h-3.5 gap-2',
            )}
            ref={contentRef}
          >
            {items.map(({ key, config }) => {
              const isHidden = !isSeriesSelected(interactiveLegend, key)
              const Item = interactiveLegend ? 'button' : 'div'
              return (
                <Item
                  key={key}
                  data-chart-legend-item
                  type={interactiveLegend ? 'button' : undefined}
                  aria-pressed={interactiveLegend ? !isHidden : undefined}
                  className={cn(
                    'group/legend-item flex items-center',
                    interactiveLegend
                      ? // Buttons touch and fill the track's height, so no
                        // click on the track lands between two pills
                        '-my-0.5 h-6 cursor-pointer select-none px-px outline-none'
                      : 'gap-[3px] [&>svg]:text-secondary',
                  )}
                  onClick={
                    interactiveLegend
                      ? () => interactiveLegend.onItemClick(key)
                      : undefined
                  }
                  onPointerEnter={
                    interactiveLegend?.onItemHover
                      ? (e) => {
                          if (e.pointerType === 'mouse') {
                            interactiveLegend.onItemHover?.(key)
                          }
                        }
                      : undefined
                  }
                  onPointerLeave={
                    interactiveLegend?.onItemHover
                      ? (e) => {
                          if (e.pointerType === 'mouse') {
                            interactiveLegend.onItemHover?.(undefined)
                          }
                        }
                      : undefined
                  }
                  onFocus={
                    interactiveLegend
                      ? (e) => {
                          // A tap or click focuses too. It would leave the item
                          // highlighted after the pointer has gone, and scrolling
                          // would move the item from under the pointer: the
                          // click is lost, or the next one lands on a neighbour
                          if (e.currentTarget.matches(':focus-visible')) {
                            // Chrome leaves a partly visible item where it is
                            revealInStrip(stripRef.current, e.currentTarget)
                            focusHighlightRef.current = true
                            interactiveLegend.onItemHover?.(key)
                          }
                        }
                      : undefined
                  }
                  onBlur={
                    interactiveLegend?.onItemHover
                      ? () => {
                          if (focusHighlightRef.current) {
                            focusHighlightRef.current = false
                            interactiveLegend.onItemHover?.(undefined)
                          }
                        }
                      : undefined
                  }
                >
                  {interactiveLegend ? (
                    <span
                      data-chart-legend-pill
                      className={cn(
                        // Tighter on phones: a project's three TVS items must
                        // fit a 375px screen without scrolling
                        'flex h-5 items-center gap-[3px] rounded px-0.5 md:gap-1 md:px-1.5',
                        'outline-brand outline-offset-1 group-focus-visible/legend-item:outline-2',
                        // The pill squeezes while pressed and the button does
                        // not, so a press at its edge still lands
                        'transition-[background-color,scale] duration-150 ease-out group-active/legend-item:scale-95 group-active/legend-item:duration-75 motion-reduce:transition-none',
                        // Hover previews the click: a hidden series' pill
                        // starts to rise, a shown one's to sink
                        isHidden
                          ? 'group-hover/legend-item:bg-pure-white/40 dark:group-hover/legend-item:bg-black/30'
                          : 'bg-pure-white group-hover/legend-item:bg-pure-white/70 dark:bg-black dark:group-hover/legend-item:bg-black/60',
                      )}
                    >
                      <span
                        className={cn(
                          'flex transition-[opacity,scale] duration-150 ease-out group-hover/legend-item:scale-110 motion-reduce:transition-none [&>svg]:text-secondary',
                          isHidden && 'opacity-50',
                        )}
                      >
                        <ChartDataIndicator
                          type={config.indicatorType}
                          backgroundColor={config.color}
                        />
                      </span>
                      <LegendLabel
                        className={cn(
                          'transition-opacity duration-150',
                          // dimmed, yet still 4.5:1 on either track
                          isHidden &&
                            'opacity-65 group-hover/legend-item:opacity-80',
                        )}
                      >
                        {config.legendLabel ?? config.label}
                      </LegendLabel>
                    </span>
                  ) : (
                    <>
                      <ChartDataIndicator
                        type={config.indicatorType}
                        backgroundColor={config.color}
                      />
                      <LegendLabel>
                        {config.legendLabel ?? config.label}
                      </LegendLabel>
                    </>
                  )}
                </Item>
              )
            })}
          </div>
        </OverflowWrapper>
      </div>
      {secondary && (
        <div className="chart-legend-secondary mt-1.5 flex flex-wrap items-center justify-center">
          {secondary}
        </div>
      )}
    </div>
  )
}

function LegendLabel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        // flex centres a label with an icon on the item's row, where an
        // inline box would sit on the text's baseline
        'flex items-center text-nowrap font-medium text-2xs text-primary leading-none tracking-[-0.2px]',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** The width of the strip's edge fades, which a focused item must clear. */
const EDGE_FADE = 30

/**
 * Scrolls the legend strip so `item` clears the edge fades. Not
 * `scrollIntoView`: that scrolls the page too, and browsers focus the
 * clicked item again when the window regains focus, so the page would jump
 * back to the chart.
 */
function revealInStrip(strip: HTMLElement | null, item: HTMLElement) {
  if (!strip) return
  const visible = strip.getBoundingClientRect()
  const { left, right } = item.getBoundingClientRect()
  if (left < visible.left + EDGE_FADE) {
    strip.scrollLeft -= visible.left + EDGE_FADE - left
  } else if (right > visible.right - EDGE_FADE) {
    strip.scrollLeft += right - (visible.right - EDGE_FADE)
  }
}
