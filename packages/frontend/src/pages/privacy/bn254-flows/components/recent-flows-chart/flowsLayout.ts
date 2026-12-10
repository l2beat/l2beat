import { clamp } from '@l2beat/shared-pure'
import { BN254_RECENT_MINUTES } from '../../bn254Advisory'

/** Below this a column a minute would be too thin to see what is in it */
const COMPACT_BELOW = 640

/**
 * In CSS pixels. The places from left to right each are a column's minutes, and
 * are numbered since the epoch. Every width shows the same minutes, so a narrow
 * one has more of them in each column.
 */
export interface FlowsLayout {
  width: number
  height: number
  compact: boolean
  /** In a column */
  minutes: number
  /** From one place to the next */
  pitch: number
  rackWidth: number
  rackTop: number
  rackBottom: number
  rackRadius: number
  /** Where tiles are in a rack */
  tileInset: number
  tileWidth: number
  iconSize: number
  /** The rack of the place the chart is at */
  bayLeft: number
  captionY: number
  countY: number
  timeY: number
  /** Where what slides out on the left is gone, a place before those in full */
  goneLeft: number
  fadeRight: number
  /** Shown in full left of the bay */
  before: number
  /** Those right of it, which are still to come while live */
  after: number
}

export function layoutFlows(width: number, height: number): FlowsLayout {
  const compact = width < COMPACT_BELOW
  const minutes = compact ? 2 : 1
  const places = BN254_RECENT_MINUTES / minutes
  // Before those minutes, for what slides out, with the figures of the scale over it
  const lead = compact ? 1.5 : 2
  const after = compact ? 1 : 5
  const pitch = width / (lead + places + after)
  const rackWidth = pitch - Math.min(6, pitch * 0.16)
  const tileInset = clamp(pitch * 0.1, 1, 3)
  const tileWidth = rackWidth - 2 * tileInset
  const rackBottom = height - 38
  return {
    width,
    height,
    compact,
    minutes,
    pitch,
    rackWidth,
    rackTop: 26,
    rackBottom,
    rackRadius: Math.min(4, rackWidth / 4),
    tileInset,
    tileWidth,
    iconSize: tileWidth - Math.min(4, tileWidth * 0.1),
    bayLeft: (lead + places - 1) * pitch + (pitch - rackWidth) / 2,
    captionY: 11,
    countY: rackBottom + 16,
    timeY: rackBottom + 33,
    goneLeft: (lead - 1) * pitch + (pitch - rackWidth) / 2 + tileInset,
    fadeRight: pitch,
    before: places - 1,
    after,
  }
}

/** Where a place's rack is, with the chart at `position`, which can be between two */
export function rackLeft(layout: FlowsLayout, position: number, place: number) {
  return layout.bayLeft + (place - position) * layout.pitch
}

/** The place whose rack, with half the gap on both sides, is at `x` */
export function placeAt(layout: FlowsLayout, position: number, x: number) {
  const middle = layout.bayLeft + layout.rackWidth / 2
  return Math.round(position + (x - middle) / layout.pitch)
}
