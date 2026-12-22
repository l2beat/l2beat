import type { PrivacyAdversaryId } from '@l2beat/config'
import type { MapLane } from './compareTrips'
import { WATCHERS } from './trips'
export const LANE_HEIGHT = 27
const WATCHER_HEIGHT = 24
/** Room above the lanes for the slanted names. */
const NAMES_HEIGHT = 148
export const FIRST_LANE_Y = NAMES_HEIGHT + 22
export interface Rows {
  lanes: Map<string, number>
  lastLane: number
  phases: number
  rail: number
  watchers: Map<PrivacyAdversaryId, number>
  lastWatcher: number
  height: number
}

/** The height does not depend on the width, so it can be reserved up front. */
export function getLineMapRows(lanes: MapLane[]): Rows {
  // The steps sit right under the lanes they group, then the operator's
  // rail, then the watchers.
  const lastLane = FIRST_LANE_Y + (lanes.length - 1) * LANE_HEIGHT
  const phases = lastLane + 42
  const rail = phases + 54
  const firstWatcher = rail + 42
  const lastWatcher = firstWatcher + (WATCHERS.length - 1) * WATCHER_HEIGHT
  return {
    lanes: new Map(
      lanes.map((lane, i) => [lane.id, FIRST_LANE_Y + i * LANE_HEIGHT]),
    ),
    lastLane,
    phases,
    rail,
    watchers: new Map(
      WATCHERS.map(({ id }, i) => [id, firstWatcher + i * WATCHER_HEIGHT]),
    ),
    lastWatcher,
    height: lastWatcher + 22,
  }
}
