import { formatNumberWithCommas } from '@l2beat/shared-pure'

/** `$2^{30}$`: inline KaTeX math for pages and markdown. */
export function pow2(exponent: number) {
  return `$2^{${exponent}}$`
}

/** Plain text `2^30` for aria-labels. */
export function pow2Plain(exponent: number) {
  return `2^${exponent}`
}

/** Bits of security, to one decimal. */
export function formatBits(bits: number) {
  return `${bits.toFixed(1)} bits`
}

/** "29,397 years", "3.4 years", "124 days", "1.5 days", "9.4 hours". */
export function formatDuration(seconds: number) {
  const days = seconds / 86_400
  const years = days / 365.25
  if (years >= 10) return `${formatNumberWithCommas(Math.floor(years))} years`
  if (years >= 1) return `${(Math.floor(years * 10) / 10).toFixed(1)} years`
  if (days >= 10) return `${formatNumberWithCommas(Math.floor(days))} days`
  if (days >= 1) return `${(Math.floor(days * 10) / 10).toFixed(1)} days`
  const hours = seconds / 3_600
  if (hours >= 1) return `${(Math.floor(hours * 10) / 10).toFixed(1)} hours`
  const minutes = Math.max(1, Math.floor(seconds / 60))
  return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`
}

/** "1.07 billion", "978 million". */
export function formatLarge(value: number) {
  if (value >= 1e9)
    return `${(Math.round(value / 1e7) / 100).toFixed(2)} billion`
  if (value >= 1e6)
    return `${formatNumberWithCommas(Math.round(value / 1e6))} million`
  return formatNumberWithCommas(Math.round(value))
}
