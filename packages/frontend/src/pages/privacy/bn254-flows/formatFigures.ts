import { formatCurrency, formatInteger, UnixTime } from '@l2beat/shared-pure'
import { formatTokenAmount } from '~/pages/interop/components/table/transfer-count-cell/formatTokenAmount'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'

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

/** "1.5 ETH". An amount too small for the usual digits gets more, so it never reads as 0. */
export function formatTokens({ amount, valueUsd, symbol }: RecentBn254Flow) {
  const formatted = formatTokenAmount(amount, valueUsd)
  const digits =
    formatted === '0'
      ? amount.toLocaleString('en-US', { maximumSignificantDigits: 2 })
      : formatted
  return `${digits} ${symbol}`
}

const COMPACT_USD = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
})

/** "$150K" or "$1.5M", for a place with no room for more digits. */
export function formatRoundUsd(value: number) {
  return COMPACT_USD.format(value)
}

/** "just now", "5 min ago", "3 h ago" or "2 d ago". */
export function formatAge(seconds: number) {
  if (seconds < UnixTime.MINUTE) return 'just now'
  if (seconds < UnixTime.HOUR) {
    return `${Math.floor(seconds / UnixTime.MINUTE)} min ago`
  }
  if (seconds < UnixTime.DAY) {
    return `${Math.floor(seconds / UnixTime.HOUR)} h ago`
  }
  return `${Math.floor(seconds / UnixTime.DAY)} d ago`
}

/** For a flow of the live data, which is all from Ethereum. */
export function getEtherscanUrl({ txHash }: RecentBn254Flow) {
  return `https://etherscan.io/tx/${txHash}`
}
