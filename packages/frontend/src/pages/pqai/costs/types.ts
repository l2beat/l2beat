/** Written by scripts/pq-costs/costs.ts. */
export interface CostsSnapshot {
  /** UTC date of the measurement. */
  measuredAt: string
  /** The finalized mainnet block the measured figures come from. */
  block: number
  /** Glamsterdam's, for the transfers per block. */
  gasTarget: number
  /** The gas the block's plain ETH transfers used, the most common value. */
  plainTransfer: { gas: number; sampled: number }
  signatureBytes: { secp256k1: number; leanSphincs: number }
  /**
   * A plain ETH transfer from a minimal leanSPHINCS account. It pays its
   * calldata floor, given term by term, as that exceeds its standard gas.
   */
  pqTransfer: {
    total: number
    /** What it would pay without the floor, verification included. */
    standardGas: number
    verificationGas: number
    /** With the account's check at the public mempool's cap. */
    maxInMempool: number
    /** The part that pays for the proof frame's bytes. */
    signatureGas: number
    terms: { label: string; gas: number }[]
  }
  transfersPerBlock: {
    today: number
    postQuantum: number
    /** The bound EIP-7934's block size limit puts on signatures per block. */
  }
}
