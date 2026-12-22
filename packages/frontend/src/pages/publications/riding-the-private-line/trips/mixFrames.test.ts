import { expect } from 'earl'
import { compareTrips } from './compareTrips'
import { layoutLineMap } from './layoutLineMap'
import { getLineMapRows } from './lineMapRows'
import { type MapFrame, mixFrames } from './mixFrames'
import { ADVISED_TRIP, DEFAULT_TRIP, getTrip } from './trips'

describe(mixFrames.name, () => {
  const from = getFrame(DEFAULT_TRIP)
  const to = getFrame(ADVISED_TRIP)

  // A jump at either end would show as a flicker when a trip changes.
  // Compares the ends of the glide with the frames it runs between.
  it('starts where the last map stood and ends on the next', () => {
    const start = mixFrames(from, to, 0)
    expect(start.layout.pool).toEqual(from.layout.pool)
    expect(start.layout.columns.get('asp1')).toEqual(
      from.layout.columns.get('asp1'),
    )
    expect(mixFrames(from, to, 1)).toEqual(to)
  })

  // Only the advised trip has the VPN, so it has nowhere to come from.
  it('puts a new stop in its place from the start', () => {
    expect(from.layout.columns.has('nym1')).toEqual(false)
    expect(mixFrames(from, to, 0).layout.columns.get('nym1')).toEqual(
      to.layout.columns.get('nym1'),
    )
  })
})

function getFrame(trip: number): MapFrame {
  const map = compareTrips(getTrip('privacyPools', trip))
  return {
    map,
    layout: layoutLineMap(map.columns, 900, 25),
    rows: getLineMapRows(map.lanes),
  }
}
