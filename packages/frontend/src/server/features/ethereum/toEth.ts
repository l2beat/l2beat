/** Wei, or an 18-decimal rate, as a number of ETH. */
export function toEth(value: bigint): number {
  return Number(value / 10n ** 9n) / 1e9
}
