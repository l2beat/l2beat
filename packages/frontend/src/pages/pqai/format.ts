import { formatNumberWithCommas } from '@l2beat/shared-pure'

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

/** Exact counts: the census numbers are small enough to show in full. */
export function formatCount(value: number) {
  return formatNumberWithCommas(value)
}

/** One decimal, never rounded up to 100% or down to 0%. */
export function formatShare(part: number, total: number) {
  if (total <= 0 || part <= 0) return '0%'
  if (part >= total) return '100%'
  const share = Math.min(99.9, Math.max(0.1, (part / total) * 100))
  return `${share.toFixed(1)}%`
}

/** "1 caller", "2 callers". */
export function formatCountOf(value: number, noun: string) {
  return `${formatCount(value)} ${noun}${value === 1 ? '' : 's'}`
}

/** "2026-12-08" → "Dec 8, 2026", "2027-01" → "Jan 2027", "2027" stays. */
export function formatEventDate(date: string) {
  const [year, month, day] = date.split('-')
  if (!month) {
    return date
  }
  const name = MONTHS[Number(month) - 1]
  return day ? `${name} ${Number(day)}, ${year}` : `${name} ${year}`
}

/** "2026-12-08" → "Dec 8". */
export function formatDayMonth(date: string) {
  return formatEventDate(date).replace(/, \d{4}$/, '')
}

/** "Dec 5, 2026, 00:32 to 07:12 UTC", or two days when the window spans them. */
export function formatWindow(fromTimestamp: number, toTimestamp: number) {
  const from = new Date(fromTimestamp * 1000)
  const to = new Date(toTimestamp * 1000)
  if (formatDay(from) === formatDay(to)) {
    return `${formatDay(from)}, ${formatTime(from)} to ${formatTime(to)} UTC`
  }
  return `${formatDay(from)} to ${formatDay(to)}`
}

/** A span of seconds as hours below two days, else days. */
export function formatSpan(seconds: number) {
  const hours = seconds / 3600
  if (hours < 48) {
    return `${Math.max(1, Math.round(hours))} hours`
  }
  return `${Math.round(hours / 24)} days`
}

function formatDay(date: Date) {
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`
}

function formatTime(date: Date) {
  return date.toISOString().slice(11, 16)
}
