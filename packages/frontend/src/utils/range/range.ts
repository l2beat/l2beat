import {
  assertUnreachable,
  UnixTime,
  type UnixTimePeriod,
} from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'

export type ChartResolution = Exclude<UnixTimePeriod, 'minute'>

export type ChartRange = v.infer<typeof ChartRange>
export const ChartRange = v.tuple([v.union([v.number(), v.null()]), v.number()])

/** `24h` is the last 24 hours exactly. The others start at midnight, so `1d` is longer. */
export type ChartRangePredefinedOption =
  | '24h'
  | '1d'
  | '3d'
  | '7d'
  | '30d'
  | '90d'
  | '180d'
  | '1y'
  | 'max'

export function rangeToResolution(range: ChartRange): ChartResolution {
  if (range[0] === null) return 'day'
  if (range[0] >= UnixTime.toStartOf(UnixTime.now(), 'day') - 7 * UnixTime.DAY)
    return 'hour'
  if (range[0] >= UnixTime.toStartOf(UnixTime.now(), 'day') - 90 * UnixTime.DAY)
    return 'six hours'
  return 'day'
}

// Default offset is 75 minutes, cuz this is more or less how much time we need to wait for the data to be fully synced.
const BACKEND_OFFSET = -1 * (UnixTime.HOUR + 15 * UnixTime.MINUTE)
export function optionToRange(option: ChartRangePredefinedOption): ChartRange {
  const days = optionToDays(option)

  const end = presetRangesEnd()
  if (option === '24h') return [end - UnixTime.DAY, end]

  return [
    days === null ? null : UnixTime.toStartOf(end, 'day') - days * UnixTime.DAY,
    end,
  ]
}

/** The day the preset ranges end in */
export function presetRangesEndDay(): UnixTime {
  return UnixTime.toStartOf(presetRangesEnd(), 'day')
}

function presetRangesEnd(): UnixTime {
  return UnixTime.toStartOf(UnixTime.now() + BACKEND_OFFSET, 'hour')
}

/**
 * Whether a range ends today, as the presets and calendar ranges up to today
 * do, save the presets in the hour and a quarter after midnight
 */
export function endsToday([, to]: ChartRange, now = UnixTime.now()): boolean {
  return UnixTime.toStartOf(to, 'day') === UnixTime.toStartOf(now, 'day')
}

export function optionToDays(option: 'max'): null
export function optionToDays(
  option: Exclude<ChartRangePredefinedOption, 'max'>,
): number
export function optionToDays(option: ChartRangePredefinedOption): number | null
export function optionToDays(
  option: ChartRangePredefinedOption,
): number | null {
  switch (option) {
    case '24h':
    case '1d':
      return 1
    case '3d':
      return 3
    case '7d':
      return 7
    case '30d':
      return 30
    case '90d':
      return 90
    case '180d':
      return 180
    case '1y':
      return 365
    case 'max':
      return null
    default:
      return assertUnreachable(option)
  }
}
