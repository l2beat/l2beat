import { SLOT_SECONDS, slotStart, UnixTime } from '@l2beat/shared-pure'
import { memo, useLayoutEffect, useRef } from 'react'
import {
  BRUSH_BAR_WIDTH,
  BRUSH_HEIGHT,
  DayBrush,
} from '~/components/day-brush/DayBrush'
import { usePrefersReducedMotion } from '~/hooks/usePrefersReducedMotion'
import type {
  LiveBlobs,
  Pulse,
} from '~/server/features/data-availability/live-blobs/LiveBlobsFeed'
import {
  PULSE_BUCKET_SLOTS,
  WINDOW_SLOTS,
} from '~/server/features/data-availability/live-blobs/liveBlobsSlots'
import { EASE_OUT_QUINT } from '~/utils/easing'
import { PulseSkeleton } from './blocks/BeltFrame'
import { formatClock } from './blocks/format'
import { earliestView } from './lookBack'
import type { BlockLimits } from './model'

/** What of the day the belt shows */
export interface PulseBrush {
  /** Undefined while live */
  view: number | undefined
  /** Racks the belt shows left of the bay, and right of it */
  before: number
  after: number
  /** Undefined goes back to live */
  onView: (slot: number | undefined) => void
}

export function LivePulse({
  live: data,
  limits,
  brush,
}: {
  live: LiveBlobs | undefined
  limits: BlockLimits
  brush: PulseBrush
}) {
  if (!data) return <PulseSkeleton />
  return (
    <BlobPulse
      pulse={data.window.pulse}
      slots={data.window.slots}
      head={data.head}
      limits={limits}
      brush={brush}
    />
  )
}

const BAR_MINUTES = (PULSE_BUCKET_SLOTS * SLOT_SECONDS) / 60

function BlobPulse({
  pulse,
  slots,
  head,
  limits,
  brush,
}: {
  pulse: Pulse
  slots: number
  head: number
  limits: BlockLimits
  brush: PulseBrush
}) {
  const reducedMotion = usePrefersReducedMotion()
  const scale = BRUSH_HEIGHT / limits.maxBlobsPerBlock
  const targetY = BRUSH_HEIGHT - limits.targetBlobsPerBlock * scale
  return (
    <DayBrush
      {...brush}
      first={pulse.firstBucket * PULSE_BUCKET_SLOTS}
      length={WINDOW_SLOTS}
      placesPerBar={PULSE_BUCKET_SLOTS}
      hour={UnixTime.HOUR / SLOT_SECONDS}
      head={head}
      // live while the day is too short to look back
      earliest={Math.min(earliestView({ head, slots }, brush.before), head)}
      // the belt's caption has the slot's number, so this says when it was
      viewTime={
        brush.view === undefined ? '' : formatClock(slotStart(brush.view))
      }
      label={`Average blobs per block in each ${BAR_MINUTES} minutes of the last 24 hours`}
      caption={`Average blobs per block every ${BAR_MINUTES} minutes, against the target (dashed). Drag to look back`}
      rule={
        <line
          x1={0}
          x2="100%"
          y1={targetY}
          y2={targetY}
          className="stroke-secondary"
          strokeDasharray="4 4"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      }
    >
      {(toX) =>
        pulse.buckets.map(({ blocks, blobs }, i) => {
          if (blocks === 0 || blobs === 0) return null
          const perBlock = blobs / blocks
          const bucket = pulse.firstBucket + i
          return (
            <PulseBar
              key={bucket}
              x={toX(bucket)}
              height={perBlock * scale}
              aboveTarget={perBlock > limits.targetBlobsPerBlock}
              grow={i === pulse.buckets.length - 1 && !reducedMotion}
            />
          )
        })
      }
    </DayBrush>
  )
}

/** Memoized, so a new block renders the one bar it changes, not all of them */
const PulseBar = memo(function PulseBar({
  x,
  height,
  aboveTarget,
  grow,
}: {
  x: number
  height: number
  aboveTarget: boolean
  grow: boolean
}) {
  const ref = useRef<SVGRectElement>(null)
  // straight to its height: past it, it would show more blobs than it had
  // biome-ignore lint/correctness/useExhaustiveDependencies: on mount only
  useLayoutEffect(() => {
    if (!grow || !ref.current) return
    ref.current.animate(
      [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }],
      { duration: 500, easing: EASE_OUT_QUINT },
    )
  }, [])
  return (
    <rect
      ref={ref}
      x={x}
      y={BRUSH_HEIGHT - height}
      width={BRUSH_BAR_WIDTH}
      height={height}
      className={aboveTarget ? 'fill-brand' : 'fill-brand/45'}
      style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }}
    />
  )
})
