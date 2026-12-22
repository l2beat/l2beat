import type { TripMap } from './compareTrips'
import type { LineMapLayout } from './layoutLineMap'
import type { Segment } from './types'

type LineEnds = [x1: number, x2: number]

/** Where each line of the trip starts and ends, by its key. */
export function getLineEnds(map: TripMap, layout: LineMapLayout) {
  return new Map(
    map.trip.segments.map((segment) => [
      getSegmentKey(segment),
      getEnds(segment, map, layout),
    ]),
  )
}

/** A trip has one line for each lane and place it starts from. */
export function getSegmentKey({ lane, from }: Segment) {
  return `${lane}-${from}`
}

/** With `ghosts`, the ends of a line of the trip the map compares with. */
export function getEnds(
  { from, to }: Segment,
  map: TripMap,
  layout: LineMapLayout,
  ghosts?: boolean,
): LineEnds {
  const at = (ref: string) => {
    if (ref === 'pool') return layout.pool.x + layout.pool.width / 2 - 9
    const machine = map.trip.machines.findIndex(({ id }) => id === ref)
    if (machine >= 0)
      return getMachineBar(layout.machines[machine === 0 ? 0 : 1])
    const column =
      (ghosts && layout.columns.get(`ghost-${ref}`)) || layout.columns.get(ref)
    return column?.x ?? 0
  }
  return [at(from), to ? at(to) : at(from) + 6]
}

/** Where the lanes leave the machine. */
export function getMachineBar({ x, width }: { x: number; width: number }) {
  return x + width - 11
}
