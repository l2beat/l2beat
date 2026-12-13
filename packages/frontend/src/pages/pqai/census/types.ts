export interface CensusDay {
  /** UTC date, e.g. "2026-12-04". */
  date: string
  transactions: number
  withPreQuantum: number
}

export interface CensusSnapshot {
  /** UTC date the snapshot was built. */
  generatedAt: string
  coverage: {
    fromBlock: number
    toBlock: number
    fromTimestamp: number
    toTimestamp: number
    /** The window the scan is filling; `complete` once it is all scanned. */
    targetDays: number
    complete: boolean
  }
  transactions: {
    total: number
    /** Transactions with at least one recorded call that did not revert. */
    withPreQuantum: number
  }
  /** One row per UTC day the scan covers in full, oldest first. */
  daily: CensusDay[]
}
