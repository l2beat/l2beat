import { formatSigned } from './formatSigned'

/** A fraction as a percent to a fixed number of decimals: 0.4123 → "41.2%" */
export function formatShare(value: number, decimals = 1): string {
  return `${(value * 100).toFixed(decimals)}%`
}

export function formatSignedShare(value: number, decimals = 2): string {
  return formatSigned(value, (abs) => formatShare(abs, decimals))
}
