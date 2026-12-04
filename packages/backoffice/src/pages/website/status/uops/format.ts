export function formatShare(share: number | undefined): string {
  if (share === undefined) {
    return '-'
  }
  const percentage = share * 100
  return percentage < 0.01 ? '< 0.01%' : `${percentage.toFixed(2)}%`
}
