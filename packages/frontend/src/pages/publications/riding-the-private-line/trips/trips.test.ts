import { expect } from 'earl'
import { compareTrips } from './compareTrips'
import { layoutLineMap } from './layoutLineMap'
import {
  ADVISED_TRIP,
  countReceivers,
  DEFAULT_TRIP,
  getPoolIndex,
  getTrip,
  IDEAL_TRIP,
  TRIPS,
  WATCHERS,
} from './trips'
import { Trip } from './types'

const trips = Object.values(TRIPS).flat()

describe('private line trips', () => {
  it('rejects missing verdicts and unknown lane use kinds', () => {
    const trip = getTrip('railgun', DEFAULT_TRIP)
    const { futureAdversary: _, ...verdicts } = trip.verdicts
    expect(Trip.isValid({ ...trip, verdicts })).toEqual(false)
    const stops = trip.stops.map((stop) => ({
      ...stop,
      gets: [{ lane: 'ip', kind: 'typo' }],
    }))
    expect(Trip.isValid({ ...trip, stops })).toEqual(false)
  })

  // The article states these numbers, so the maps must show the same.
  it('match the counts in the article', () => {
    const ride = getTrip('privacyPools', DEFAULT_TRIP)
    const advised = getTrip('privacyPools', ADVISED_TRIP)
    const runBy = (trip: typeof ride, operator: string) =>
      trip.stops.filter((stop) => stop.operator === operator).length

    expect(ride.stops.length).toEqual(18)
    expect(runBy(ride, 'ox')).toEqual(7)
    expect(countReceivers(ride, 'ip')).toEqual(13)
    expect(ride.stops[12]?.name).toEqual('Alchemy')
    expect(runBy(advised, 'ox')).toEqual(5)
    expect(getTrip('railgun', DEFAULT_TRIP).stops.length).toEqual(20)
    expect(getTrip('railgun', ADVISED_TRIP).stops.length).toEqual(18)
    expect(runBy(getTrip('railgun', ADVISED_TRIP), 'fdi')).toEqual(3)
  })

  it('match the verdicts in the article', () => {
    const sentiments = (
      protocol: 'privacyPools' | 'railgun',
      index: number,
    ) => {
      const { verdicts } = getTrip(protocol, index)
      return WATCHERS.map(({ id }) => verdicts[id].sentiment)
    }
    expect(sentiments('privacyPools', DEFAULT_TRIP)).toEqual([
      'good',
      'warning',
      'bad',
      'bad',
      'bad',
    ])
    expect(sentiments('privacyPools', ADVISED_TRIP)).toEqual([
      'good',
      'warning',
      'good',
      'warning',
      'bad',
    ])
    expect(sentiments('railgun', DEFAULT_TRIP)).toEqual([
      'good',
      'good',
      'warning',
      'good',
      'bad',
    ])
    expect(sentiments('railgun', ADVISED_TRIP)).toEqual([
      'good',
      'good',
      'good',
      'good',
      'bad',
    ])
    for (const protocol of ['privacyPools', 'railgun'] as const) {
      expect(sentiments(protocol, IDEAL_TRIP)).toEqual([
        'good',
        'good',
        'good',
        'good',
        'good',
      ])
    }
  })

  // The schema checks shape. References also need to resolve within each trip.
  for (const trip of trips) {
    it(`${trip.id} refers only to what it defines`, () => {
      const lanes = new Set(trip.lanes.map(({ id }) => id))
      const stops = new Set(trip.stops.map(({ id }) => id))
      const places = new Set([
        'pool',
        ...trip.machines.map((machine) => machine.id),
      ])
      const usedLanes = [
        ...trip.stops.flatMap((stop) => stop.gets.map((use) => use.lane)),
        ...trip.segments.map((segment) => segment.lane),
        ...trip.machines.flatMap((machine) => machine.lanes),
      ]
      expect(usedLanes.filter((id) => !lanes.has(id))).toEqual([])
      expect(
        trip.segments
          .flatMap(({ from, to }) => (to ? [from, to] : [from]))
          .filter((id) => !stops.has(id) && !places.has(id)),
      ).toEqual([])
      expect(
        trip.stops.filter((stop) => !trip.phases[stop.phase]).map((s) => s.id),
      ).toEqual([])
      expect(Object.keys(trip.places).sort()).toEqual([...places].sort())
      expect(stops.size).toEqual(trip.stops.length)
      // Every numbered step on the map, and every step a verdict names, opens advice.
      const steps = [
        ...Object.values(trip.phases).map((phase) => phase.step),
        trip.pool.step,
        ...Object.values(trip.verdicts).flatMap((v) => v.steps ?? []),
      ].filter((step) => step !== undefined && step !== '')
      expect(steps.filter((step) => !trip.advice[Number(step) - 1])).toEqual([])
      expect(getPoolIndex(trip)).toBeGreaterThan(0)
    })
  }
})

describe(compareTrips.name, () => {
  it('shows only the trip itself when there is nothing to compare', () => {
    const trip = getTrip('railgun', DEFAULT_TRIP)
    const map = compareTrips(trip)
    expect(map.columns.map(({ stop }) => stop)).toEqual(trip.stops)
    expect(map.columns.some(({ ghost }) => ghost)).toEqual(false)
  })

  it('keeps every stop of both trips, each once and in order', () => {
    for (const all of Object.values(TRIPS)) {
      for (const trip of all) {
        for (const other of all) {
          if (trip === other) continue
          const { columns, shared } = compareTrips(trip, other)
          const own = columns.filter(({ ghost }) => !ghost)
          const ghosts = columns.filter(({ ghost }) => ghost)
          expect(own.map(({ stop }) => stop)).toEqual(trip.stops)
          expect(ghosts.length + shared.size).toEqual(other.stops.length)
          // All stops before the pool come first.
          const sides = columns.map(({ afterPool }) => afterPool)
          expect(sides).toEqual([...sides].sort())
        }
      }
    }
  })

  it('marks the stops and lines only one trip has', () => {
    const map = compareTrips(
      getTrip('privacyPools', ADVISED_TRIP),
      getTrip('privacyPools', DEFAULT_TRIP),
    )
    const ghosts = map.columns.filter(({ ghost }) => ghost)
    expect(ghosts.map(({ stop }) => stop.name)).toInclude('Alchemy')
    expect(ghosts.map(({ stop }) => stop.name)).toInclude('LI.FI')
    expect(map.lanes.find(({ id }) => id === 'xip')?.change).toEqual('new')
  })
})

describe(layoutLineMap.name, () => {
  const { columns } = compareTrips(
    getTrip('privacyPools', ADVISED_TRIP),
    getTrip('privacyPools', DEFAULT_TRIP),
  )

  it('places the columns from left to right around the pool', () => {
    const layout = layoutLineMap(columns, 900, 28)
    const xs = columns.map(({ key }) => layout.columns.get(key)?.x ?? 0)
    expect(xs).toEqual([...xs].sort((a, b) => a - b))
    const before = columns.filter(({ afterPool }) => !afterPool).length
    expect(layout.pool.x).toBeGreaterThan(xs[before - 1] ?? 0)
    expect(xs[before] ?? 0).toBeGreaterThan(layout.machines[1].x)
  })

  // The last name slants past its column, where nothing but this room holds it.
  // Compares Railgun, whose last name is long, with the same map given a longer one.
  it('makes room for a long last name', () => {
    const { columns } = compareTrips(getTrip('railgun', DEFAULT_TRIP))
    const last = columns[columns.length - 1]
    if (!last) throw new Error('No stops')
    const roomAfterLast = (what: string) => {
      const layout = layoutLineMap(
        [...columns.slice(0, -1), { ...last, stop: { ...last.stop, what } }],
        300,
        28,
      )
      return layout.width - (layout.columns.get(last.key)?.x ?? 0)
    }
    // The name measures 117px in the browser.
    const room = roomAfterLast(last.stop.what)
    expect(room).toBeGreaterThan(117)
    expect(roomAfterLast(last.stop.what.repeat(2))).toBeGreaterThan(room + 50)
  })

  it('fills a wide box and outgrows a narrow one', () => {
    expect(layoutLineMap(columns, 2400, 28).width).toEqual(2400)
    expect(layoutLineMap(columns, 300, 28).width).toBeGreaterThan(300)
  })
})
