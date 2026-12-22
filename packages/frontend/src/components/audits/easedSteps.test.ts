import { expect } from 'earl'
import { getEasedStepPath, getEventMarkerY } from './easedSteps'

describe(getEasedStepPath.name, () => {
  it('returns nothing without points', () => {
    expect(getEasedStepPath([], 100, 20)).toEqual(undefined)
  })

  it('draws a flat line for a single value', () => {
    expect(getEasedStepPath([{ x: 0, y: 10 }], 100, 20)).toEqual(
      'M0 10 L100 10',
    )
  })

  it('eases a change over the given width, centered on the event', () => {
    expect(
      getEasedStepPath(
        [
          { x: 0, y: 10 },
          { x: 50, y: 30 },
        ],
        100,
        20,
      ),
    ).toEqual('M0 10 L40 10 C50 10 50 30 60 30 L100 30')
  })

  it('stays flat through an event that changes nothing', () => {
    expect(
      getEasedStepPath(
        [
          { x: 0, y: 10 },
          { x: 50, y: 10 },
        ],
        100,
        20,
      ),
    ).toEqual('M0 10 L100 10')
  })

  it('gives neighbouring changes half the gap between them', () => {
    expect(
      getEasedStepPath(
        [
          { x: 0, y: 10 },
          { x: 50, y: 30 },
          { x: 54, y: 20 },
        ],
        100,
        20,
      ),
    ).toEqual(
      'M0 10 L40 10 C50 10 50 30 52 30 L52 30 C54 30 54 20 64 20 L100 20',
    )
  })
})

describe(getEventMarkerY.name, () => {
  it('sits halfway through a change', () => {
    expect(getEventMarkerY(30, 10)).toEqual(20)
  })

  it('sits on the line when there is no earlier value', () => {
    expect(getEventMarkerY(30, undefined)).toEqual(30)
  })
})
