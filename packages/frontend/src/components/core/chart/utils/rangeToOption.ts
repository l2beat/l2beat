import { UnixTime } from '@l2beat/shared-pure'
import { type ChartRange, endsToday, optionToDays } from '~/utils/range/range'
import { rangeToDays } from '~/utils/range/rangeToDays'

export type ChartRangeOptionValue =
  | '24h'
  | '1d'
  | '7d'
  | '30d'
  | '90d'
  | '180d'
  | '1y'
  | 'max'

/**
 * How far behind now a preset's end can be on a cached page: up to 2 h 15 min
 * when made, plus about an hour in the page caches.
 */
const CACHED_PRESET_MAX_AGE = 4 * UnixTime.HOUR

/**
 * Detects whether a resolved chart range matches one of the predefined
 * options. Shared with URL serializers so a serialized range always agrees
 * with the highlighted control. Lives outside `ChartRangeControls.tsx` so
 * server-side code can use it without pulling a component into the server
 * bundle.
 *
 * With `cached`, a preset from a page cached just after midnight still counts
 * though it ends yesterday.
 */
export function rangeToOption<T extends ChartRangeOptionValue>(
  [from, to]: ChartRange,
  values: readonly T[],
  { cached = false }: { cached?: boolean } = {},
): T | 'max' | 'custom' {
  const last24h = values.find((value) => value === '24h')
  if (last24h && from !== null && to - from === UnixTime.DAY) return last24h
  if (!endsToday([from, to]) && !(cached && isCachedPresetEnd(to))) {
    return 'custom'
  }
  if (from === null) return 'max'
  const days = rangeToDays([from, to])
  return (
    values.find((value) => value !== '24h' && optionToDays(value) === days) ??
    'custom'
  )
}

/** Presets end on a full hour, calendar ranges a second before midnight. */
function isCachedPresetEnd(to: number) {
  const age = UnixTime.now() - to
  return to % UnixTime.HOUR === 0 && age >= 0 && age <= CACHED_PRESET_MAX_AGE
}
