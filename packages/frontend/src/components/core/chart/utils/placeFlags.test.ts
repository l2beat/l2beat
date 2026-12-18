import { expect } from 'earl'
import { placeFlags } from './placeFlags'

const PLOT: [number, number] = [0, 1_000]

describe(placeFlags.name, () => {
  it('steps flags that would collide down to the right', () => {
    const placed = placeFlags(
      [
        { x: 100, width: 60 },
        { x: 110, width: 200 },
        { x: 150, width: 200 },
      ],
      3,
      PLOT,
    )
    expect(placed.map((f) => f.lane)).toEqual([2, 1, 0])
  })

  it('leaves a flag a dot when its line would cross a name', () => {
    const placed = placeFlags(
      [
        { x: 100, width: 60 },
        { x: 120, width: 200 },
        // Its name fits the top lane, but its line would run through the second name
        { x: 200, width: 60 },
      ],
      2,
      PLOT,
    )
    expect(placed.map((f) => f.name)).toEqual(['right', 'right', undefined])
  })

  it('keeps a dot off the names', () => {
    const placed = placeFlags(
      [
        { x: 100, width: 200 },
        { x: 150, width: undefined },
        { x: 400, width: undefined },
      ],
      1,
      PLOT,
    )
    expect(placed.map((f) => f.lane)).toEqual([0, undefined, 0])
  })

  it('names a flag left of its line when the name would pass the right edge', () => {
    const placed = placeFlags(
      [
        { x: 500, width: 90 },
        { x: 950, width: 90 },
      ],
      2,
      PLOT,
    )
    expect(placed.map((f) => f.name)).toEqual(['right', 'left'])
  })

  it('keeps a name run left off the line of a flag above it', () => {
    const placed = placeFlags(
      [
        { x: 900, width: 90 },
        { x: 950, width: 90 },
      ],
      2,
      PLOT,
    )
    expect(placed.map((f) => f.name)).toEqual(['right', undefined])
  })

  it('leaves a flag a dot when its name fits on neither side', () => {
    const placed = placeFlags([{ x: 500, width: 600 }], 1, PLOT)
    expect(placed.map((f) => f.name)).toEqual([undefined])
  })
})
