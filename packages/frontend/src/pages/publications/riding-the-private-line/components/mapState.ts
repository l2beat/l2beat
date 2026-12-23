import type { PrivacyAdversaryId } from '@l2beat/config'

export type Selection =
  | { type: 'stop'; id: string; ghost: boolean }
  | { type: 'place'; id: string }
  | { type: 'step'; id: string; number: number }
  | { type: 'watcher'; id: PrivacyAdversaryId }

export interface MapState {
  trip: number
  comparison?: number
  // Keep the filter while inspecting individual stops and switching trips.
  watcher?: PrivacyAdversaryId
  selected?: Selection
}

type Action =
  | { type: 'open'; trip: number; comparison?: number }
  | { type: 'trip'; index: number }
  | { type: 'compare'; index: number }
  | { type: 'select'; target: Selection }
  | { type: 'close' }

export function mapReducer(state: MapState, action: Action): MapState {
  const { selected, comparison } = state
  switch (action.type) {
    case 'open':
      return { trip: action.trip, comparison: action.comparison }
    case 'trip':
      // The watcher stays, to show how its view changes between trips. Its
      // detail comes along: without it, the next press on the watcher would
      // drop the filter where a reader expects to open it.
      return {
        trip: action.index,
        comparison: comparison === action.index ? undefined : comparison,
        watcher: state.watcher,
        selected: state.watcher && { type: 'watcher', id: state.watcher },
      }
    case 'compare':
      return {
        ...state,
        comparison: comparison === action.index ? undefined : action.index,
        selected:
          selected?.type === 'stop' && selected.ghost ? undefined : selected,
      }
    case 'select': {
      const { target } = action
      if (target.type === 'watcher') {
        if (state.watcher === target.id) {
          return {
            ...state,
            watcher: undefined,
            selected: selected?.type === 'watcher' ? undefined : selected,
          }
        }
        return { ...state, watcher: target.id, selected: target }
      }
      const same = selected?.type === target.type && selected.id === target.id
      return { ...state, selected: same ? undefined : target }
    }
    case 'close':
      return {
        ...state,
        selected: undefined,
        watcher: selected?.type === 'watcher' ? undefined : state.watcher,
      }
  }
}
