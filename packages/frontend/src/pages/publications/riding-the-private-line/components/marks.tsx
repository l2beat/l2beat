import type { PrivacyAdversarySentiment } from '@l2beat/config'
import type { Verdict, WatchMark } from '../trips/types'

/** Each mark has its own shape, so it does not rely on colour. */
export function WatchMarkShape({
  mark,
  x,
  y,
  scale = 1,
}: {
  mark: WatchMark
  x: number
  y: number
  scale?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {mark === 'sees' && (
        <circle
          r={4.4}
          className="fill-surface-primary stroke-secondary"
          strokeWidth={1.8}
        />
      )}
      {mark === 'caution' && (
        <rect
          x={-6}
          y={-6}
          width={12}
          height={12}
          rx={2.5}
          className="fill-surface-warning stroke-warning"
        />
      )}
      {mark === 'skipped' && (
        <circle
          r={5.6}
          className="fill-surface-primary stroke-warning"
          strokeWidth={2.2}
          strokeDasharray="2.6 2"
        />
      )}
      {mark === 'break' && (
        <rect
          x={-5.5}
          y={-5.5}
          width={11}
          height={11}
          transform="rotate(45)"
          className="fill-negative"
        />
      )}
    </g>
  )
}

export function WatchMarkIcon({ mark }: { mark: WatchMark }) {
  return (
    <svg
      viewBox="0 0 18 18"
      className="size-[18px] shrink-0"
      aria-hidden="true"
    >
      <WatchMarkShape mark={mark} x={9} y={9} />
    </svg>
  )
}

export const WATCH_MARK_LEGEND: Record<
  WatchMark,
  { label: string; text: string }
> = {
  sees: {
    label: 'Sees it',
    text: 'nothing here ties your withdrawal to your deposit.',
  },
  skipped: {
    label: 'Avoidable leak',
    text: 'our advice closes it.',
  },
  caution: { label: 'Risk', text: 'our review warns about it.' },
  break: { label: 'Break', text: 'this makes the verdict red.' },
}

export const VERDICT_FILL: Record<PrivacyAdversarySentiment, string> = {
  good: 'fill-positive',
  warning: 'fill-surface-warning',
  bad: 'fill-negative',
}

export const VERDICT_TEXT: Record<PrivacyAdversarySentiment, string> = {
  good: 'text-positive',
  warning: 'text-warning',
  bad: 'text-negative',
}

export function VerdictDot({ verdict }: { verdict: Verdict }) {
  return (
    <svg viewBox="0 0 12 12" className="size-3 shrink-0" aria-hidden="true">
      <circle cx={6} cy={6} r={6} className={VERDICT_FILL[verdict.sentiment]} />
    </svg>
  )
}

/** A padlock on a dot: the stop holds the data but cannot read it. */
export function SealedDot({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={7.5} className="fill-primary" />
      <rect
        x={-3.4}
        y={-1.4}
        width={6.8}
        height={5.4}
        rx={1}
        className="fill-surface-primary"
      />
      <path
        d="M-2.2 -1.4v-1.2a2.2 2.2 0 0 1 4.4 0v1.2"
        className="fill-none stroke-surface-primary"
        strokeWidth={1.3}
      />
    </g>
  )
}

/**
 * The pool seen from above: a rim, the water, a ladder at the top right
 * where there is room, and ripples at the given heights.
 */
export function PoolShape({
  x,
  width,
  top,
  bottom,
  ripples = [],
}: {
  x: number
  width: number
  top: number
  bottom: number
  ripples?: number[]
}) {
  const ladder = x + width - 27
  return (
    <g aria-hidden="true">
      <rect
        x={x}
        y={top}
        width={width}
        height={bottom - top}
        rx={15}
        className="fill-surface-primary stroke-link"
        strokeWidth={1.6}
      />
      <rect
        x={x + 5}
        y={top + 5}
        width={width - 10}
        height={bottom - top - 10}
        rx={10}
        className="fill-surface-info stroke-link"
        strokeWidth={1}
      />
      {width >= 40 && (
        <path
          d={`M${ladder} ${top + 21}V${top - 2}a3.5 3.5 0 0 0 -7 0M${ladder + 12} ${top + 21}V${top - 2}a3.5 3.5 0 0 0 -7 0M${ladder} ${top + 9}h12M${ladder} ${top + 14.5}h12M${ladder} ${top + 20}h12`}
          className="fill-none stroke-link"
          strokeWidth={1.7}
          strokeLinecap="round"
        />
      )}
      {ripples.map((y, i) => (
        <path
          key={y}
          d={`M${width >= 40 ? x + (i % 2 ? 12 : width - 30) : x + width / 2 - 9} ${y}q3 -3.2 6 0t6 0t6 0`}
          className="fill-none stroke-link opacity-50"
          strokeWidth={1.3}
          strokeLinecap="round"
        />
      ))}
    </g>
  )
}

/** Makes an SVG group work as a button. */
export function svgButtonProps(onPress: () => void) {
  return {
    role: 'button',
    tabIndex: 0,
    onClick: onPress,
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      onPress()
    },
  }
}

export function LaneLine({
  lane,
  x1,
  x2,
  y,
  width = lane.standIn ? 3.2 : 4,
  partial,
}: {
  lane: { color: string; standIn?: boolean }
  x1: number
  x2: number
  y: number
  width?: number
  partial?: boolean
}) {
  return (
    <line
      x1={x1}
      x2={x2}
      y1={y}
      y2={y}
      stroke={lane.color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={lane.standIn || partial ? '1 7' : undefined}
    />
  )
}

export function GhostDot({ x, y }: { x: number; y: number }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={5.2}
      className="fill-surface-primary stroke-secondary"
      strokeWidth={1.6}
      strokeDasharray="2.4 2.2"
    />
  )
}
