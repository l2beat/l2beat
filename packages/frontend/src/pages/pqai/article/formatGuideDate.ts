import { formatTimestamp } from '~/utils/dates'

/**
 * A date the guide's text gives, in the site's format: "2026-12-17" reads
 * "17 Dec 2026". A month ("2027-01", "Jan 2027") or a year ("2027") is all a
 * source gives for some events, so it stays that precise.
 */
export function formatGuideDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  if (year === undefined || month === undefined) {
    return date
  }
  const formatted = formatTimestamp(
    Date.UTC(year, month - 1, day ?? 1) / 1000,
    { mode: 'date' },
  )
  return day === undefined ? formatted.replace(/^\d+ /, '') : formatted
}

/** "2026-12-17" → "17 Dec", for a figure whose year is plain. */
export function formatGuideDayMonth(date: string) {
  return formatGuideDate(date).replace(/ \d{4}$/, '')
}
