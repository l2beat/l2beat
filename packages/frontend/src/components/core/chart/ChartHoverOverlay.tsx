import type { ChartScene } from '@tanstack/charts'
import {
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react'
import { cn } from '~/utils/cn'
import { placeBeside, useChartTooltip } from './useChartTooltip'
import { isNumber } from './utils/toNumber'

const ACTIVE_DOT_RADIUS = 4

export interface OverlayDot<T> {
  key: string
  value: (row: T, index: number) => number | null | undefined
  /** The scene scale the value maps through. */
  scale: string
}

/** The last rendered scene, and who to tell when the chart renders again. */
export class ChartSceneStore {
  current: ChartScene | null = null
  private listeners = new Set<() => void>()

  set(scene: ChartScene) {
    this.current = scene
    for (const listener of this.listeners) listener()
  }

  subscribe(listener: () => void) {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }
}

type SyncListener = (x: number | null, source: object) => void
/** Hover shared between charts with the same sync id, by x value. */
const syncListeners = new Map<string, Set<SyncListener>>()

/**
 * Crosshair, active dots and tooltip for a time series. React renders only
 * when the hovered row changes; moves within a row just translate the
 * tooltip. The tooltip sits below and right of the hovered row, at the
 * pointer's height (left past the middle of the plot), may leave the chart
 * but not the window. Arrow keys move it between rows, Home and End jump
 * to the ends, Escape closes it.
 */
export function ChartHoverOverlay<T>({
  rows,
  x: getX,
  dots,
  sceneRef,
  ariaLabel,
  syncId,
  dotRadius = ACTIVE_DOT_RADIUS,
  hover = 'nearest',
  cursor = 'line',
  renderTooltip,
}: {
  rows: T[]
  x: (row: T) => number
  dots: OverlayDot<T>[]
  sceneRef: ChartSceneStore
  ariaLabel: string
  syncId?: string
  dotRadius?: number
  /** `before`: the last row at or before the pointer, but never the last. */
  hover?: 'nearest' | 'before'
  /** `band` shades from the hovered row to the next, for `hover="before"`. */
  cursor?: 'line' | 'band'
  renderTooltip: (row: T) => ReactNode
}) {
  const [self] = useState(() => ({}))
  const scene = sceneRef.current

  function broadcast(index: number | null) {
    if (!syncId) return
    const row = index === null ? undefined : rows[index]
    const value = row === undefined ? null : getX(row)
    for (const listener of syncListeners.get(syncId) ?? []) {
      listener(value, self)
    }
  }

  const latest = useRef({ rows, getX, dots, cursor })
  latest.current = { rows, getX, dots, cursor }

  /** The pixels the cursor covers: the row's own, or up to the next row's. */
  function cursorSpan(scene: ChartScene, index: number) {
    const { rows, getX, cursor } = latest.current
    const row = rows[index]
    if (row === undefined) return { start: 0, end: 0 }
    const next = cursor === 'band' ? rows[index + 1] : undefined
    return {
      start: xWithin(scene, getX(row)),
      end: xWithin(scene, getX(next ?? row)),
    }
  }

  function cursorCenter(scene: ChartScene, index: number) {
    const { start, end } = cursorSpan(scene, index)
    return (start + end) / 2
  }

  /** Where a row's tooltip hangs from: its first dot, or mid-plot. */
  function anchorOf(index: number) {
    const current = sceneRef.current
    const { rows, dots } = latest.current
    const target = rows[index]
    if (!current || target === undefined) return { x: 0, y: 0 }
    const first = dots
      .map((d) => ({ d, value: d.value(target, index) }))
      .find(({ value }) => isNumber(value))
    return {
      x: cursorCenter(current, index),
      y:
        first && isNumber(first.value)
          ? (current.scales[first.d.scale]?.map(first.value) ?? 0)
          : current.chart.y + current.chart.height / 2,
    }
  }

  const tooltip = useChartTooltip({
    // Not gated on the scene: it is published after this first renders.
    count: hover === 'before' ? rows.length - 1 : rows.length,
    anchorOf,
    place: (anchor, size) =>
      sceneRef.current
        ? placeBeside(sceneRef.current.chart)(anchor, size)
        : anchor,
    onSelect: broadcast,
    syncId,
    fitHeight: true,
  })
  const { active, setActive } = tooltip
  const row = active ? rows[active.index] : undefined

  // A resize lays the chart out again; an open tooltip (left by a tap or
  // the keyboard) follows its row.
  const activeRef = useRef(active)
  activeRef.current = active
  // biome-ignore lint/correctness/useExhaustiveDependencies: anchorOf reads refs
  useEffect(
    () =>
      sceneRef.subscribe(() => {
        const current = activeRef.current
        if (current) {
          setActive({ index: current.index, ...anchorOf(current.index) })
        }
      }),
    [sceneRef],
  )

  // biome-ignore lint/correctness/useExhaustiveDependencies: anchorOf reads refs
  useEffect(() => {
    if (!syncId) return
    const listeners = syncListeners.get(syncId) ?? new Set()
    syncListeners.set(syncId, listeners)
    const listener: SyncListener = (value, source) => {
      if (source === self) return
      const scene = sceneRef.current
      const { rows, getX } = latest.current
      if (value === null || !scene || rows.length === 0) {
        setActive(null)
        return
      }
      // Only the same x: a nearest row would show another day's values.
      const index = nearestIndex(rows, getX, value)
      const row = rows[index]
      if (row === undefined || getX(row) !== value) {
        setActive(null)
        return
      }
      setActive({ index, ...anchorOf(index) })
    }
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }, [syncId, self, sceneRef, setActive])

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const xScale = sceneRef.current?.scales.x
    if (!xScale?.invert || rows.length === 0) return
    // Layout is clean between moves (only transforms change), so this
    // does not force one.
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Number(xScale.invert(event.clientX - rect.left))
    const index =
      hover === 'before'
        ? Math.min(
            Math.max(0, lastIndexAtOrBefore(rows, getX, x)),
            rows.length - 2,
          )
        : nearestIndex(rows, getX, x)
    const row = rows[index]
    if (row === undefined || !sceneRef.current) return
    // x snaps to the hovered row; only y follows the pointer.
    tooltip.select(index, {
      x: cursorCenter(sceneRef.current, index),
      y: event.clientY - rect.top,
    })
  }

  const plot = scene?.chart
  const span =
    active && scene ? cursorSpan(scene, active.index) : { start: 0, end: 0 }
  const cx = (span.start + span.end) / 2

  return (
    <div
      ref={tooltip.rootRef}
      {...tooltip.interactiveProps}
      // The chart's image already carries the bare name.
      aria-label={`${ariaLabel}: arrow keys show values`}
      className="absolute inset-0 outline-none"
      onPointerMove={onPointerMove}
      onPointerDown={onPointerMove}
    >
      {row !== undefined && active && plot && (
        <>
          <div
            data-chart-cursor
            className={cn(
              'pointer-events-none absolute bg-primary',
              cursor === 'band' && 'opacity-10',
            )}
            style={{
              top: plot.y,
              height: plot.height,
              width: cursor === 'band' ? span.end - span.start : 2,
              transform: `translateX(${cursor === 'band' ? span.start : cx - 1}px)`,
            }}
          />
          {dots.map((d) => {
            const value = d.value(row, active.index)
            const scale = scene?.scales[d.scale]
            if (!isNumber(value) || !scale) return null
            return (
              <div
                key={d.key}
                data-chart-cursor
                className="pointer-events-none absolute rounded-full bg-primary"
                style={{
                  width: dotRadius * 2,
                  height: dotRadius * 2,
                  transform: `translate(${cx - dotRadius}px, ${scale.map(value) - dotRadius}px)`,
                }}
              />
            )
          })}
        </>
      )}
      <div {...tooltip.tooltipProps}>
        {row !== undefined && renderTooltip(row)}
      </div>
    </div>
  )
}

/** A value's pixel on the x axis, kept in the plot: a clipped chart has rows outside. */
function xWithin(scene: ChartScene, value: number) {
  const { x, width } = scene.chart
  return Math.min(x + width, Math.max(x, scene.scales.x?.map(value) ?? 0))
}

/** Index of the last row at or before `x`, -1 without one; rows are sorted by x. */
export function lastIndexAtOrBefore<T>(
  rows: T[],
  getX: (row: T) => number,
  x: number,
) {
  let lo = 0
  let hi = rows.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (getX(rows[mid] as T) <= x) lo = mid + 1
    else hi = mid
  }
  return lo - 1
}

/** Index of the row closest to `x`; rows are sorted by x. */
function nearestIndex<T>(rows: T[], getX: (row: T) => number, x: number) {
  let lo = 0
  let hi = rows.length - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (getX(rows[mid] as T) < x) lo = mid + 1
    else hi = mid
  }
  const prev = rows[lo - 1]
  const at = rows[lo]
  if (prev !== undefined && at !== undefined && x - getX(prev) < getX(at) - x) {
    return lo - 1
  }
  return lo
}
