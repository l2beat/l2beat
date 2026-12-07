import { formatCurrency, formatInteger } from '@l2beat/shared-pure'

// Module-level, as RollingNumber restarts its roll when `format` changes identity.

export function formatUsd(value: number) {
  return formatCurrency(value, 'usd')
}

/** Whole even while the number counts between two values. */
export function formatCount(value: number) {
  return formatInteger(Math.round(value))
}

/** "+$1.2M" or "−$3.4M", with a true minus like PercentChange. */
export function formatNetFlow(value: number) {
  return formatSigned(value, formatUsd)
}

/** "+120" or "−1.2K". */
export function formatNetCount(value: number) {
  return formatSigned(value, formatCount)
}

function formatSigned(value: number, format: (value: number) => string) {
  const amount = format(Math.abs(value))
  if (amount === format(0)) return amount
  return `${value < 0 ? '−' : '+'}${amount}`
}
