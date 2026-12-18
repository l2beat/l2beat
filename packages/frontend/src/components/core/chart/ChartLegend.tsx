import { type ReactNode, type RefObject, useRef } from 'react'
import { cn } from '~/utils/cn'
import { OverflowWrapper } from '../OverflowWrapper'
import {
  type ChartInteractiveLegend,
  type ChartMeta,
  isSeriesSelected,
  useChart,
} from './ChartContext'
import { ChartDataIndicator } from './ChartDataIndicator'

/** The legend under a chart, in chart meta order. */
export function ChartLegend({
  leading,
  secondary,
  align = 'center',
  className,
}: {
  leading?: ReactNode
  secondary?: ReactNode
  align?: 'center' | 'start'
  className?: string
}) {
  const contentRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const { meta, interactiveLegend } = useChart()
  const items = Object.entries(meta).flatMap(([key, config]) =>
    config ? [{ key, config }] : [],
  )
  if (items.length === 0) return null

  return (
    <div className={cn('chart-legend relative', className)}>
      <div
        className={cn(
          'flex w-max max-w-full items-center',
          align === 'center' && 'mx-auto',
        )}
      >
        {leading}
        <OverflowWrapper
          ref={stripRef}
          childrenRef={contentRef}
          className="min-w-0"
        >
          {/* Static and interactive legends share a height to align adjacent plots. */}
          <div className="flex h-6 w-max items-center gap-px" ref={contentRef}>
            {items.map(({ key, config }) => {
              return interactiveLegend ? (
                <LegendButton
                  key={key}
                  legend={interactiveLegend}
                  dataKey={key}
                  stripRef={stripRef}
                >
                  <LegendLabel config={config} />
                </LegendButton>
              ) : (
                <div key={key} data-chart-legend-item className={itemClassName}>
                  <LegendLabel config={config} />
                </div>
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

function LegendLabel({ config }: { config: NonNullable<ChartMeta[string]> }) {
  return (
    <>
      <ChartDataIndicator
        type={config.indicatorType}
        backgroundColor={config.color}
      />
      <span className="flex items-center">
        {config.legendLabel ?? config.label}
      </span>
    </>
  )
}

const itemClassName =
  'flex items-center gap-[3px] text-nowrap px-[3px] font-medium text-2xs text-primary leading-none tracking-[-0.2px]'

export const legendButtonClassName = cn(
  itemClassName,
  'focus-visible:-outline-offset-2 h-6 select-none rounded-sm hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-brand active:bg-surface-tertiary',
  'underline decoration-primary/50 decoration-dashed underline-offset-[3px] hover:decoration-current hover:decoration-solid focus-visible:decoration-solid',
)

function LegendButton({
  legend,
  dataKey,
  stripRef,
  children,
}: {
  legend: ChartInteractiveLegend
  dataKey: string
  stripRef: RefObject<HTMLDivElement | null>
  children: ReactNode
}) {
  const focusHighlight = useRef(false)
  const shown = isSeriesSelected(legend, dataKey)
  return (
    <button
      type="button"
      data-chart-legend-item
      aria-pressed={shown}
      className={cn(
        legendButtonClassName,
        !shown &&
          'line-through decoration-current decoration-solid [&>:first-child]:opacity-40 [&_img]:opacity-40',
      )}
      onClick={() => legend.onItemClick(dataKey)}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') legend.onItemHover?.(dataKey)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') legend.onItemHover?.(undefined)
      }}
      onFocus={(event) => {
        // Moving a clipped button during a pointer press can lose the click.
        if (!event.currentTarget.matches(':focus-visible')) return
        revealInStrip(stripRef.current, event.currentTarget)
        focusHighlight.current = true
        legend.onItemHover?.(dataKey)
      }}
      onBlur={() => {
        if (focusHighlight.current) {
          focusHighlight.current = false
          legend.onItemHover?.(undefined)
        }
      }}
    >
      {children}
    </button>
  )
}

/** The width of the strip's edge fades, which a focused item must clear. */
const EDGE_FADE = 30

/** Scroll only the strip so returning focus to the window can't jump the page. */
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
