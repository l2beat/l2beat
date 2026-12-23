import { getPoolIndex, getReceived } from './trips'
import type { Lane, LaneUse, Stop, Trip } from './types'

export interface MapColumn {
  /** The stop's id, prefixed for a ghost so it cannot collide. */
  key: string
  stop: Stop
  /** Position of the stop on its own trip, from 1. */
  number: number
  afterPool: boolean
  /** Only on the compared trip. */
  ghost: boolean
}

export interface MapLane extends Lane {
  /** `new`: only on the shown trip. `gone`: only on the compared one. */
  change?: 'new' | 'gone'
}

export interface TripMap {
  trip: Trip
  other?: Trip
  columns: MapColumn[]
  lanes: MapLane[]
  /** The compared trip's version of each shared stop, by the shown stop's id. */
  shared: Map<string, Stop>
}

export function getGhostKey(stopId: string) {
  return `ghost-${stopId}`
}

/**
 * Everything the map draws: the trip's own stops and lanes and, with a trip
 * to compare, what only that one has. Stops match by side of the pool,
 * operator and id. Each ghost stands before the next stop both trips share.
 */
export function compareTrips(trip: Trip, other?: Trip): TripMap {
  const own = toColumns(trip, false)
  if (!other) {
    return {
      trip,
      columns: own,
      lanes: trip.lanes,
      shared: new Map(),
    }
  }

  const ownByKey = new Map(own.map((column) => [matchKey(column), column]))
  const shared = new Map<string, Stop>()
  const ghostsBefore = new Map<string, MapColumn[]>()
  const lastGhosts = new Map<boolean, MapColumn[]>()
  for (const afterPool of [false, true]) {
    let waiting: MapColumn[] = []
    for (const column of toColumns(other, true)) {
      if (column.afterPool !== afterPool) continue
      const match = ownByKey.get(matchKey(column))
      if (!match) {
        waiting.push(column)
        continue
      }
      shared.set(match.stop.id, column.stop)
      ghostsBefore.set(match.key, waiting)
      waiting = []
    }
    lastGhosts.set(afterPool, waiting)
  }

  const columns = [false, true].flatMap((afterPool) => [
    ...own
      .filter((column) => column.afterPool === afterPool)
      .flatMap((column) => [...(ghostsBefore.get(column.key) ?? []), column]),
    ...(lastGhosts.get(afterPool) ?? []),
  ])
  return { trip, other, columns, lanes: mergeLanes(trip, other), shared }
}

function toColumns(trip: Trip, ghost: boolean): MapColumn[] {
  const poolIndex = getPoolIndex(trip)
  return trip.stops.map((stop, i) => ({
    key: ghost ? getGhostKey(stop.id) : stop.id,
    stop,
    number: i + 1,
    afterPool: i >= poolIndex,
    ghost,
  }))
}

function matchKey({ afterPool, stop }: MapColumn) {
  return `${afterPool}:${stop.operator}:${stop.id}`
}

function mergeLanes(trip: Trip, other: Trip): MapLane[] {
  const lanes: MapLane[] = trip.lanes.map((lane) =>
    other.lanes.some((l) => l.id === lane.id)
      ? lane
      : { ...lane, change: 'new' },
  )
  other.lanes.forEach((lane, i) => {
    if (lanes.some((l) => l.id === lane.id)) return
    const previous = other.lanes[i - 1]
    const index = lanes.findIndex((l) => l.id === previous?.id) + 1
    lanes.splice(index, 0, { ...lane, change: 'gone' })
  })
  return lanes
}

export interface StopChange {
  /** Received on the compared trip only. */
  lost: LaneUse[]
  /** Received on the shown trip only. */
  gained: LaneUse[]
}

export function getStopChange(stop: Stop, before: Stop): StopChange {
  const missingFrom = (uses: LaneUse[]) => (use: LaneUse) =>
    !uses.some((other) => other.lane === use.lane)
  const now = getReceived(stop)
  const then = getReceived(before)
  return {
    lost: then.filter(missingFrom(now)),
    gained: now.filter(missingFrom(then)),
  }
}
