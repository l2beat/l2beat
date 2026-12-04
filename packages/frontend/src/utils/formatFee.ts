import { formatCurrency } from '@l2beat/shared-pure'
import { trimTrailingZeros } from './trimTrailingZeros'

/** "$20.3M" from ten dollars up, cents below: "$2.80", and two significant digits under a dollar: "$0.0027", "$0.10" */
export function formatUsd(value: number): string {
  if (value >= 10) return formatCurrency(value, 'usd', { decimals: 1 })
  if (value >= 1) return `$${value.toFixed(2)}`
  return `$${formatSignificant(value, 2)}`
}

/** "0.0000047", "0.03", "1.5", "2": two significant digits, no trailing zeros */
export function formatGwei(value: number): string {
  if (value >= 100) return Math.round(value).toLocaleString('en-US')
  // Not through Number: a slow tip of 0.00000001 gwei would come back as "1e-8"
  return trimTrailingZeros(formatSignificant(value, 2))
}

/** `digits` significant digits in fixed notation: "0.00000037", never "3.7e-7" */
export function formatSignificant(value: number, digits: number): string {
  if (value === 0) return '0'
  const decimals = Math.max(0, digits - 1 - Math.floor(Math.log10(value)))
  return value.toFixed(Math.min(decimals, 20))
}
