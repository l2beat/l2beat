import { expect } from 'earl'
import { renderToStaticMarkup } from 'react-dom/server'
import { compareTrips } from '../trips/compareTrips'
import { ADVISED_TRIP, DEFAULT_TRIP, getTrip } from '../trips/trips'
import { LineMap } from './LineMap'
import { mapReducer, type Selection } from './mapState'

describe('Line map selection', () => {
  // Switching trips is how a reader sees a watcher's verdict change.
  it('keeps the watcher and its detail when changing trips', () => {
    const target = { type: 'watcher', id: 'networkObserver' } as const
    const watching = mapReducer(
      { trip: DEFAULT_TRIP },
      { type: 'select', target },
    )
    expect(watching.watcher).toEqual(target.id)
    const switched = mapReducer(watching, { type: 'trip', index: ADVISED_TRIP })
    expect(switched.watcher).toEqual(target.id)
    expect(switched.selected).toEqual(target)
  })

  // The next trip may not have the stop. A filter left without its detail
  // would turn off on the next press instead of opening.
  it('swaps an open stop for the kept watcher when changing trips', () => {
    const switched = mapReducer(
      {
        trip: DEFAULT_TRIP,
        watcher: 'chainAnalyst',
        selected: { type: 'stop', id: 'lifi', ghost: false },
      },
      { type: 'trip', index: ADVISED_TRIP },
    )
    expect(switched.watcher).toEqual('chainAnalyst')
    expect(switched.selected).toEqual({ type: 'watcher', id: 'chainAnalyst' })
  })

  it('keeps the filter while inspecting stops and drops a ghost when comparison ends', () => {
    const state = mapReducer(
      { trip: ADVISED_TRIP, comparison: DEFAULT_TRIP, watcher: 'chainAnalyst' },
      {
        type: 'select',
        target: { type: 'stop', id: 'ghost-lifi', ghost: true },
      },
    )
    expect(state.watcher).toEqual('chainAnalyst')
    const single = mapReducer(state, { type: 'compare', index: DEFAULT_TRIP })
    expect(single.selected).toEqual(undefined)
    expect(single.watcher).toEqual('chainAnalyst')
  })

  it('moves the pressed state and notch to the second occurrence of step 1', () => {
    const map = compareTrips(
      getTrip('privacyPools', ADVISED_TRIP),
      getTrip('privacyPools', DEFAULT_TRIP),
    )
    const first: Selection = { type: 'step', id: 'setup', number: 1 }
    const second: Selection = { ...first, id: 'setup2' }
    const { selected } = mapReducer(
      { trip: ADVISED_TRIP, selected: first },
      { type: 'select', target: second },
    )
    expect(selected).toEqual(second)
    const html = renderToStaticMarkup(
      <LineMap
        map={map}
        width={900}
        selected={selected}
        watcher={undefined}
        onSelect={() => {}}
      />,
    )
    const steps = html.match(/<g [^>]*aria-label="Step 1 [^>]*>.*?<\/g>/g) ?? []
    expect(steps.map((step) => step.includes('aria-pressed="true"'))).toEqual([
      false,
      true,
    ])
    expect(steps.map((step) => step.includes('data-anchor="true"'))).toEqual([
      false,
      true,
    ])
    expect(html.match(/data-anchor="true"/g)).toEqual(['data-anchor="true"'])
  })
})
