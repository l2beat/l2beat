import { expect } from 'earl'
import { placeFlags } from './placeFlags'

describe(placeFlags.name, () => {
  it('steps flags that would collide down to the right', () => {
    const placed = placeFlags(
      [
        { x: 100, width: 60 },
        { x: 110, width: 200 },
        { x: 150, width: 200 },
      ],
      3,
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
    )
    expect(placed.map((f) => f.named)).toEqual([true, true, false])
  })

  it('keeps a dot off the names', () => {
    const placed = placeFlags(
      [
        { x: 100, width: 200 },
        { x: 150, width: undefined },
        { x: 400, width: undefined },
      ],
      1,
    )
    expect(placed.map((f) => f.lane)).toEqual([0, undefined, 0])
  })
})
