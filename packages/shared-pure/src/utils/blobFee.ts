/** The blob gas one blob uses (EIP-4844) */
export const GAS_PER_BLOB = 131_072

/**
 * What blobs cost in ETH, the blob gas alone. Takes blobs times the blob
 * base fee of their block in wei per blob gas, summed over their blocks
 */
export function blobFeeEth(blobsTimesFeeWei: bigint): number {
  return Number(blobsTimesFeeWei * BigInt(GAS_PER_BLOB)) / 1e18
}
