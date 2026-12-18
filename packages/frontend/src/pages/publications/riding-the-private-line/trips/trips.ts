import type { PrivacyAdversaryId } from '@l2beat/config'
import rawTrips from './trips.json'
import type { Lane, LaneUse, Stop, Trip } from './types'

export type ProtocolId = 'privacyPools' | 'railgun'

/** Frozen on purpose: the article describes these rides, not the live reviews. */
export const TRIPS = rawTrips as unknown as Record<ProtocolId, Trip[]>

export const PROTOCOL_NAMES: Record<ProtocolId, string> = {
  privacyPools: 'Privacy Pools v2',
  railgun: 'Railgun',
}

/** The privacy review each map is drawn from. */
export const PROJECT_HREFS: Record<ProtocolId, string> = {
  privacyPools: '/privacy/projects/privacy-pools-v2',
  railgun: '/privacy/projects/railgun',
}

export const RIDDEN_ON = '10 December 2026'

/** Order of the trips in `TRIPS`. */
export const DEFAULT_TRIP = 0
export const ADVISED_TRIP = 1
export const IDEAL_TRIP = 2

/** Config's labels, repeated here because importing config values breaks hydration. */
export const WATCHERS: { id: PrivacyAdversaryId; name: string }[] = [
  { id: 'publicObserver', name: 'Public observer' },
  { id: 'chainAnalyst', name: 'Chain analyst' },
  { id: 'networkObserver', name: 'Network observer' },
  { id: 'privilegedInsider', name: 'Privileged insider' },
  { id: 'futureAdversary', name: 'Future adversary' },
]

export function getTrip(protocol: ProtocolId, index: number): Trip {
  const trip = TRIPS[protocol][index]
  if (!trip) throw new Error(`No trip ${index} for ${protocol}`)
  return trip
}

export function getLane(trip: Trip, id: string): Lane {
  const lane = trip.lanes.find((lane) => lane.id === id)
  if (!lane) throw new Error(`No lane ${id} on ${trip.id}`)
  return lane
}

/** Index of the first stop after the pool. */
export function getPoolIndex(trip: Trip): number {
  return trip.stops.findIndex((stop) => stop.id === trip.pool.before)
}

/** What a stop receives. A lane that only starts there is not received. */
export function getReceived(stop: Stop): LaneUse[] {
  return stop.gets.filter((use) => use.kind !== 'starts')
}

export function receives(stop: Stop, laneId: string): LaneUse | undefined {
  return getReceived(stop).find((use) => use.lane === laneId)
}

export function countReceivers(trip: Trip, laneId: string): number {
  return trip.stops.filter((stop) => receives(stop, laneId)).length
}
