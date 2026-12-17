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
    label: 'Sees it, no link.',
    text: 'Nothing here ties your withdrawal to your deposit.',
  },
  skipped: {
    label: 'Avoidable leak.',
    text: 'You can close this one by following our advice.',
  },
  caution: { label: 'Risk.', text: 'Our review warns about this.' },
  break: { label: 'Break.', text: 'This is what makes the verdict red.' },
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

/** The pool's outline: straight ends, rippling sides. */
export function getRiverPath(
  left: number,
  right: number,
  top: number,
  bottom: number,
) {
  const ripple = (x: number, from: number, to: number) => {
    const count = Math.max(1, Math.round(Math.abs(to - from) / 24))
    const step = (to - from) / count
    return Array.from({ length: count }, (_, i) => {
      const bend = i % 2 === 0 ? 3.5 : -3.5
      return `Q${x + bend} ${from + step * (i + 0.5)} ${x} ${from + step * (i + 1)}`
    }).join('')
  }
  return `M${left} ${top}${ripple(left, top, bottom)}L${right} ${bottom}${ripple(right, bottom, top)}Z`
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
