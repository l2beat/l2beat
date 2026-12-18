import { formatCurrency, pluralize, SLOT_SECONDS } from '@l2beat/shared-pure'
import { formatSignificant } from '~/utils/formatFee'

/** Every blob takes its full size, used or not */
export const BLOB_KIB = 128

// formatInteger shortens to "15.35 M"; slot and block numbers are read whole
const WHOLE = new Intl.NumberFormat('en-US')

/** Rounded, as a number counting toward its value passes through fractions */
export function formatWhole(value: number): string {
  return WHOLE.format(Math.round(value))
}

/** One decimal below 10, as 3.8 blobs per block, but 3 rather than 3.0; whole above */
export function formatAverage(value: number): string {
  if (value >= 10) return String(Math.round(value))
  const rounded = value.toFixed(1)
  return rounded.endsWith('.0') ? rounded.slice(0, -2) : rounded
}

export function formatBlobCount(blobs: number): string {
  return `${blobs} ${pluralize(blobs, 'blob')}`
}

/** 0.0028, 0.34, 2.0, 15.5, 152: two significant digits for small rates, whole for large */
export function formatRate(value: number): string {
  if (value === 0) return '0'
  if (value >= 100) return String(Math.round(value))
  if (value >= 10) return value.toFixed(1)
  return value.toPrecision(2)
}

export function describeWindow(slots: number) {
  const minutes = Math.floor((slots * SLOT_SECONDS) / 60)
  if (minutes < 60) return `Last ${Math.max(1, minutes)} min`
  return `Last ${Math.floor(minutes / 60)}h`
}

const SIZE_UNITS = ['KiB', 'MiB', 'GiB', 'TiB'] as const

/** 896 KiB, 151 MiB, 1.42 GiB: three significant digits */
export function formatKib(kib: number): string {
  let value = kib
  let unit = 0
  while (value >= 1024 && unit < SIZE_UNITS.length - 1) {
    value /= 1024
    unit++
  }
  const decimals = value >= 100 || unit === 0 ? 0 : value >= 10 ? 1 : 2
  return `${value.toFixed(decimals)} ${SIZE_UNITS[unit]}`
}

// UTC, 24-hour, as every other time on the site, whatever the device's zone and locale
const CLOCK = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  hourCycle: 'h23',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

/** With seconds: slots are 12 s, so minutes alone repeat */
export function formatClock(unixSeconds: number): string {
  return `${CLOCK.format(unixSeconds * 1000)} UTC`
}

/** In dollars: two significant digits below a dollar, cents from a dollar up, shortened from a thousand ("$1.23 K"). In ETH while no ETH price is stored */
export function formatEthValue(
  eth: number,
  ethPriceUsd: number | undefined,
): string {
  if (ethPriceUsd === undefined) return `${formatSignificant(eth, 2)} ETH`
  const usd = eth * ethPriceUsd
  if (usd >= 1) return formatCurrency(usd, 'usd')
  return `$${formatSignificant(usd, 2)}`
}
