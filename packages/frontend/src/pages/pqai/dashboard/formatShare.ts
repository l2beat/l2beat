/** One decimal, e.g. "12.3%", and "0%" when there is nothing to share. */
export function formatPercent(part: number, total: number) {
  return total === 0 ? '0%' : `${((part / total) * 100).toFixed(1)}%`
}

/** One decimal, never rounded up to 100% or down to 0%: a headline share
 *  that reads 0% would claim there is none. */
export function formatShare(part: number, total: number) {
  if (total <= 0 || part <= 0) return '0%'
  if (part >= total) return '100%'
  const share = Math.min(99.9, Math.max(0.1, (part / total) * 100))
  return `${share.toFixed(1)}%`
}

export function formatActivityPeriod(completeDays: number) {
  return `Share across ${completeDays} complete ${completeDays === 1 ? 'day' : 'days'}`
}
