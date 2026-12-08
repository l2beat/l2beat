import { clamp } from '@l2beat/shared-pure'
import { BN254_RECENT_MINUTES } from '../../bn254Advisory'

/** Below this there is no room right of the newest minute, nor for a count under each */
const COMPACT_BELOW = 560

/** In CSS pixels. Every width shows the same minutes, so their racks scale with it */
export interface FlowsLayout {
  width: number
  height: number
  compact: boolean
  /** From one minute to the next */
  pitch: number
  rackWidth: number
  rackTop: number
  rackBottom: number
  rackRadius: number
  /** Where tiles are in a rack */
  tileInset: number
  tileWidth: number
  iconSize: number
  /** The rack of the minute the chart is at */
  bayLeft: number
  captionY: number
  countY: number
  timeY: number
  fadeLeft: number
  fadeRight: number
  /** Whole minutes shown left of the bay */
  before: number
  /** Those right of it, which are still to come while live */
  after: number
}

export function layoutFlows(width: number, height: number): FlowsLayout {
  const compact = width < COMPACT_BELOW
  // Beyond the minutes, fading out
  const lead = compact ? 1 : 2
  const after = compact ? 2 : 5
  const pitch = width / (lead + BN254_RECENT_MINUTES + after)
  const rackWidth = pitch - Math.min(6, pitch * 0.16)
  const tileInset = clamp(pitch * 0.1, 1, 3)
  const tileWidth = rackWidth - 2 * tileInset
  const rackBottom = height - (compact ? 20 : 38)
  return {
    width,
    height,
    compact,
    pitch,
    rackWidth,
    rackTop: 26,
    rackBottom,
    rackRadius: Math.min(4, rackWidth / 4),
    tileInset,
    tileWidth,
    iconSize: tileWidth - Math.min(4, tileWidth * 0.1),
    bayLeft:
      (lead + BN254_RECENT_MINUTES - 1) * pitch + (pitch - rackWidth) / 2,
    captionY: 11,
    countY: rackBottom + 16,
    timeY: rackBottom + (compact ? 15 : 33),
    fadeLeft: lead * pitch,
    fadeRight: pitch,
    before: BN254_RECENT_MINUTES - 1,
    after,
  }
}

/** Where a minute's rack is, with the chart at `position`, which can be between two */
export function rackLeft(
  layout: FlowsLayout,
  position: number,
  minute: number,
) {
  return layout.bayLeft + (minute - position) * layout.pitch
}

/** The minute whose rack, with half the gap on both sides, is at `x` */
export function minuteAt(layout: FlowsLayout, position: number, x: number) {
  const middle = layout.bayLeft + layout.rackWidth / 2
  return Math.round(position + (x - middle) / layout.pitch)
}
