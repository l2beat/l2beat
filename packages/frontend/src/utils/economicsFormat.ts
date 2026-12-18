import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { formatSigned } from './formatSigned'
import { trimTrailingZeros } from './trimTrailingZeros'

/** ETH with as many decimals as the size needs: 122,242,182 · 47.3 · 0.031. */
export function formatEth(value: number): string {
  const abs = Math.abs(value)
  const decimals = abs >= 1000 ? 0 : abs >= 10 ? 1 : abs >= 1 ? 2 : 3
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

/** 122.24M · 44.4K · 812, with a minus below zero */
export function formatEthShort(value: number): string {
  return formatSigned(value, formatEthShortAbs, '')
}

function formatEthShortAbs(abs: number): string {
  if (abs >= 1e6) return `${trimTrailingZeros((abs / 1e6).toFixed(2))}M`
  if (abs >= 1e4) return `${trimTrailingZeros((abs / 1e3).toFixed(1))}K`
  return formatEth(abs)
}

export function formatSignedEth(value: number): string {
  return formatSigned(value, formatEth)
}

/** Signed, in full below a million: +812,400 · −122.24M */
export function formatSignedEthMillions(value: number): string {
  return formatSigned(value, (abs) =>
    abs < 1e6 ? formatEth(abs) : formatEthShortAbs(abs),
  )
}

export function formatUsdPrice(value: number): string {
  return `$${formatNumberWithCommas(value, { maximumFractionDigits: 0 })}`
}
